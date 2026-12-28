import test from "node:test";
import assert from "node:assert/strict";
import { csvRow } from "../lib/leads/csv";

test("CSV preserves commas, quotes, newlines and empty values", () => {
  assert.equal(csvRow(['A, B', 'A "quote"', 'line\nnext', null, 0]),
    '"A, B","A ""quote""","line\nnext","","0"');
});
