import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { getInitialTheme } from "../components/theme";

test("uses the saved theme before system preference", () => {
  assert.equal(getInitialTheme("light", true), "light");
  assert.equal(getInitialTheme("dark", false), "dark");
});

test("falls back to the system preference without a saved theme", () => {
  assert.equal(getInitialTheme(null, true), "dark");
  assert.equal(getInitialTheme(null, false), "light");
});

test("public page avoids fixed light-only surfaces", async () => {
  const page = await readFile("app/page.tsx", "utf8");
  assert.doesNotMatch(page, /bg-\[#fbfcf9\]|bg-\[#eeefe6\]|text-\[#34413a\]/);
});
