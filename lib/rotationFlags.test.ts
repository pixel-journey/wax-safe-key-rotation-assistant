import { describe, expect, it } from "vitest";
import { demoSingleOwnerGraph, validateRotation } from "./rotationEngine";
import {
  dangerCount,
  hasDanger,
  isEmptyOwnerDanger,
  isSingleKeyThresholdOne,
  isWeightBelowThreshold,
} from "./rotationFlags";

describe("rotation flags", () => {
  it("flags empty owner and under-weight key sets", () => {
    const graph = demoSingleOwnerGraph();
    expect(isEmptyOwnerDanger(graph, [])).toBe(true);
    const empty = validateRotation(graph, "owner", []);
    expect(hasDanger(empty)).toBe(true);
    expect(dangerCount(empty)).toBeGreaterThan(0);
    expect(
      isWeightBelowThreshold(graph, "owner", [{ key: "PUB_K1_new", weight: 0 }])
    ).toBe(true);
    expect(
      isSingleKeyThresholdOne(graph, "owner", [{ key: "PUB_K1_new", weight: 1 }])
    ).toBe(true);
  });
});
