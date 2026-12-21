import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { linkInputSchema } from "./link-validation";

const valid = { slug: "my-link", targetUrl: "https://example.com/x" };

describe("linkInputSchema", () => {
  it("accepts a valid link and trims surrounding whitespace", () => {
    const result = linkInputSchema.safeParse({
      slug: " my-link ",
      targetUrl: " https://example.com/x ",
    });
    assert.equal(result.success, true);
    assert.deepEqual(result.data, valid);
  });

  it("accepts a 64-character slug and rejects a 65-character slug", () => {
    assert.equal(
      linkInputSchema.safeParse({ ...valid, slug: "a".repeat(64) }).success,
      true,
    );
    assert.equal(
      linkInputSchema.safeParse({ ...valid, slug: "a".repeat(65) }).success,
      false,
    );
  });

  for (const slug of ["", "   ", "a b", "a/b", "ünï"]) {
    it(`rejects malformed slug ${JSON.stringify(slug)}`, () => {
      assert.equal(linkInputSchema.safeParse({ ...valid, slug }).success, false);
    });
  }

  for (const slug of ["dashboard", "Dashboard", "API", "sign-in", "sign-up", "_next"]) {
    it(`rejects reserved slug ${slug}`, () => {
      const result = linkInputSchema.safeParse({ ...valid, slug });
      assert.equal(result.success, false);
    });
  }

  for (const targetUrl of ["", "   ", "javascript:alert(1)", "ftp://x.com", "not a url", "example.com"]) {
    it(`rejects target URL ${JSON.stringify(targetUrl)}`, () => {
      assert.equal(linkInputSchema.safeParse({ ...valid, targetUrl }).success, false);
    });
  }

  it("accepts http URLs", () => {
    assert.equal(
      linkInputSchema.safeParse({ ...valid, targetUrl: "http://example.com" }).success,
      true,
    );
  });
});
