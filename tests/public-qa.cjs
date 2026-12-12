const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const vm = require("node:vm");
const ts = require("typescript");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

test("public Q&A links to the current application page and expands answers without signing in", async () => {
  const exports = {};
  const { outputText } = ts.transpileModule(readFileSync("app/qa/page.tsx", "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX },
  });
  const dependencies = {
    "next/link": { default: ({ prefetch, ...props }) => createElement("a", props) },
    "next/image": { default: ({ fill, priority, ...props }) => createElement("img", props) },
  };

  vm.runInNewContext(outputText, { exports, require: name => dependencies[name] ?? require(name) });
  const html = renderToStaticMarkup(await exports.default());
  assert.match(html, /href="\/apply"[^>]*>How to apply<\/a>/);
  assert.match(html, /href="\/contact"[^>]*>Contact GEA<\/a>/);
  assert.match(html, /<details\b/);
  assert.match(html, /Frequently asked questions/);
  assert.doesNotMatch(html, /dashboard|community forum|applications open in late November/i);
});
