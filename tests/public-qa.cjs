const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const vm = require("node:vm");
const ts = require("typescript");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

test("both public Q&A admissions sections link to the current application page", async () => {
  const exports = {};
  const { outputText } = ts.transpileModule(readFileSync("app/qa/page.tsx", "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX },
  });
  const dependencies = {
    "next/link": { default: ({ prefetch, ...props }) => createElement("a", props) },
    "next/headers": {},
    "next/navigation": {},
    "@/lib/supabase/server": {},
    "@/lib/supabase/config": { hasSupabaseConfig: () => false },
    "@/lib/supabase/session-cookie": {},
  };

  vm.runInNewContext(outputText, { exports, require: name => dependencies[name] ?? require(name) });
  const html = renderToStaticMarkup(await exports.default());
  assert.equal([...html.matchAll(/href="\/apply"[^>]*>Go to the Apply page<\/a>/g)].length, 2);
  assert.match(html, /Interested in GEA\?/);
  assert.match(html, /Questions about joining GEA\?/);
  assert.doesNotMatch(html, /applications open in late November/i);
});
