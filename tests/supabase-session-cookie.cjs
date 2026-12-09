const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const vm = require("node:vm");
const ts = require("typescript");

function loadSessionCheck(url) {
  const exports = {};
  const { outputText } = ts.transpileModule(
    readFileSync("lib/supabase/session-cookie.ts", "utf8"),
    { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } },
  );
  vm.runInNewContext(outputText, { exports, URL, process: { env: { NEXT_PUBLIC_SUPABASE_URL: url } } });
  return exports.hasSupabaseSessionCookie;
}

test("matches unchunked and chunked sessions for the configured Supabase project", () => {
  const matches = loadSessionCheck("https://gea-test.supabase.co");
  assert.equal(matches(["sb-gea-test-auth-token"]), true);
  assert.equal(matches(["visitor", "sb-gea-test-auth-token.0", "sb-gea-test-auth-token.1"]), true);
});

test("ignores unrelated sessions, OAuth verifier cookies, and nonnumeric suffixes", () => {
  const matches = loadSessionCheck("https://gea-test.supabase.co");
  assert.equal(matches(["sb-other-auth-token", "sb-gea-test-auth-token-code-verifier", "sb-gea-test-auth-token.client"]), false);
  assert.equal(matches([]), false);
  assert.equal(loadSessionCheck(undefined)(["sb-gea-test-auth-token"]), false);
});
