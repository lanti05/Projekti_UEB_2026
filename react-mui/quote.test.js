import test from "node:test";
import assert from "node:assert/strict";
import { calculateQuote, initialQuote } from "./src/quote.js";

test("calculates the estimate and itemized costs", () => {
  const result = calculateQuote({ ...initialQuote, rooms: "2", distance: "10", floors: "1" });
  assert.equal(result.total, 132);
  assert.equal(result.costs.length, 5);
});

test("includes packing and removes floor cost when an elevator is available", () => {
  const result = calculateQuote({
    ...initialQuote, service: "apartment", rooms: "2", distance: "10", floors: "3",
    elevator: true, packing: true
  });
  assert.equal(result.total, 131);
  assert.equal(result.costs.find((cost) => cost.label === "Floors").amount, 0);
});

test("rejects incomplete or out-of-range input", () => {
  assert.equal(calculateQuote(initialQuote), null);
  assert.equal(calculateQuote({ ...initialQuote, distance: "10", rooms: "21" }), null);
  assert.equal(calculateQuote({ ...initialQuote, distance: "1.5" }), null);
});
