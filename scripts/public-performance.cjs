// Run with Playwright installed or set PLAYWRIGHT_MODULE to its absolute path.
const fs = require("node:fs");
const { chromium, devices } = require(process.env.PLAYWRIGHT_MODULE || "playwright");

const origin = new URL(process.argv[2]);
const output = process.argv[3];
const profiles = {
  mobile: {
    context: devices["Pixel 7"],
    network: { latency: 150, downloadThroughput: 200000, uploadThroughput: 93750 },
    cpu: 4,
  },
  desktop: {
    context: { viewport: { width: 1440, height: 900 } },
    network: { latency: 30, downloadThroughput: 1250000, uploadThroughput: 625000 },
    cpu: 1,
  },
};
const routes = ["/", "/apply", "/curriculum", "/community", "/qa", "/contact", "/leadership", "/students/resources", "/acceptance2031"];
const windowMs = 8000;

async function instrument(page, profile) {
  await page.addInitScript(() => {
    window.lab = { lcp: null, lcpElement: null, cls: 0, interaction: null };
    let firstShift = -10000;
    let lastShift = -10000;
    let sessionScore = 0;
    new PerformanceObserver(list => {
      const entry = list.getEntries().at(-1);
      window.lab.lcp = entry.startTime;
      window.lab.lcpElement = entry.url || entry.element?.tagName || null;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) {
        if (entry.hadRecentInput) continue;
        if (entry.startTime - lastShift > 1000 || entry.startTime - firstShift > 5000) {
          firstShift = entry.startTime;
          sessionScore = 0;
        }
        lastShift = entry.startTime;
        sessionScore += entry.value;
        window.lab.cls = Math.max(window.lab.cls, sessionScore);
      }
    }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) {
        if (entry.interactionId) window.lab.interaction = Math.max(window.lab.interaction ?? 0, entry.duration);
      }
    }).observe({ type: "event", buffered: true, durationThreshold: 16 });
  });
  const client = await page.context().newCDPSession(page);
  await client.send("Network.enable");
  await client.send("Network.emulateNetworkConditions", { offline: false, ...profile.network });
  await client.send("Emulation.setCPUThrottlingRate", { rate: profile.cpu });
  let requests = [];
  const byId = new Map();
  client.on("Network.requestWillBeSent", ({ requestId, request, type, redirectResponse }) => {
    const previous = byId.get(requestId);
    if (previous && redirectResponse) previous.bytes = redirectResponse.encodedDataLength;
    const item = { url: request.url, type, bytes: 0 };
    requests.push(item);
    byId.set(requestId, item);
  });
  client.on("Network.responseReceived", ({ requestId, type, response }) => {
    const item = byId.get(requestId);
    if (item) Object.assign(item, { type, status: response.status, bytes: response.encodedDataLength, cached: response.fromDiskCache || response.fromServiceWorker });
  });
  client.on("Network.dataReceived", ({ requestId, encodedDataLength }) => {
    const item = byId.get(requestId);
    if (item) item.bytes += encodedDataLength;
  });
  client.on("Network.loadingFinished", ({ requestId, encodedDataLength }) => {
    const item = byId.get(requestId);
    if (item && !item.cached) item.bytes = encodedDataLength;
  });
  return {
    reset() {
      requests = [];
      byId.clear();
    },
    report() {
      const network = requests.filter(item => /^https?:/.test(item.url));
      const bytes = predicate => network.filter(predicate).reduce((sum, item) => sum + (item.cached ? 0 : item.bytes), 0);
      return {
        requests: network.length,
        js: bytes(item => item.type === "Script"),
        image: bytes(item => item.type === "Image"),
        video: bytes(item => item.type === "Media"),
        data: network.filter(item => item.type === "Fetch" || item.type === "XHR").map(item => {
          const url = new URL(item.url);
          return { path: url.host + url.pathname, status: item.status };
        }),
      };
    },
  };
}

async function measure(page, network, route, mobile, warm) {
  network.reset();
  const response = warm ? await page.reload({ waitUntil: "commit" }) : await page.goto(new URL(route, origin).href, { waitUntil: "commit" });
  const main = page.locator("#content h1, #content h2").first();
  await main.waitFor({ timeout: 25000 });
  const heading = await main.textContent();
  const elapsed = await page.evaluate(() => performance.now());
  await page.waitForTimeout(Math.max(0, windowMs - elapsed));
  const transfer = network.report();
  const paint = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    return {
      ...window.lab,
      ttfb: nav.responseStart,
      fcp: performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? null,
      load: nav.loadEventEnd || null,
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
    };
  });
  const close = page.getByRole("button", { name: "Close popup", exact: true });
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  const action = await close.isVisible() ? close : mobile && await menu.isVisible() ? menu : null;
  if (action) {
    await action.click({ timeout: 5000 });
    await page.waitForTimeout(150);
    paint.interaction = await page.evaluate(() => window.lab.interaction);
  }
  return { status: response.status(), heading, ...paint, ...transfer };

}

async function main() {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ["--disable-background-networking"] });
  const results = { origin: origin.origin, chrome: browser.version(), windowMs, runs: [] };
  try {
    for (const name of (process.env.PERF_PROFILES || "mobile,desktop").split(",")) {
      const profile = profiles[name];
      for (let sample = 1; sample <= Number(process.env.PERF_SAMPLES || 1); sample++) {
        for (const route of (process.env.PERF_ROUTES?.split(",") || routes)) {
          const context = await browser.newContext({ ...profile.context, storageState: process.env.PERF_STORAGE_STATE });
          try {
            const page = await context.newPage();
            const network = await instrument(page, profile);
            const cold = await measure(page, network, route, name === "mobile", false);
            const warm = await measure(page, network, route, name === "mobile", true);
            results.runs.push({ name, route, sample, cold, warm });
            fs.writeFileSync(output, JSON.stringify(results, null, 2));
            console.log(name, route, sample, cold.status, Math.round(cold.lcp || 0), cold.requests, cold.js, cold.image, cold.video);
          } finally {
            await context.close();
          }
        }
      }
    }
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
