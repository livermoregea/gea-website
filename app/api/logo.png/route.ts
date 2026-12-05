import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-dynamic";

const pacificMonth = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles",
  month: "numeric",
});
const regularLogo = join(process.cwd(), "public/images/gea-logo-regular.png");
const holidayLogo = join(process.cwd(), "public/images/gea-logo-holiday.png");
const cacheControl = "public, max-age=3600, s-maxage=3600, must-revalidate";

export async function GET() {
  const month = Number(pacificMonth.format(new Date()));
  const image = await readFile(month === 12 ? holidayLogo : regularLogo);

  return new Response(new Uint8Array(image), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": cacheControl,
      // Keep Vercel from consuming s-maxage in the public Cache-Control header.
      "Vercel-CDN-Cache-Control": cacheControl,
    },
  });
}
