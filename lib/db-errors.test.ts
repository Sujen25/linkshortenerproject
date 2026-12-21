import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { isUniqueViolation } from "./db-errors";

describe("isUniqueViolation", () => {
  it("detects SQLSTATE 23505 on the error itself", () => {
    assert.equal(isUniqueViolation({ code: "23505" }), true);
  });

  it("detects SQLSTATE 23505 on a wrapped cause", () => {
    assert.equal(isUniqueViolation(new Error("query failed", { cause: { code: "23505" } })), true);
  });

  it("ignores other errors and non-errors", () => {
    assert.equal(isUniqueViolation({ code: "23503" }), false);
    assert.equal(isUniqueViolation(new Error("boom")), false);
    assert.equal(isUniqueViolation(null), false);
    assert.equal(isUniqueViolation("23505"), false);
  });
});
