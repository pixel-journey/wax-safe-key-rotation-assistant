import { describe, expect, it } from "vitest";
import {
  activeCannotChangeOwner,
  buildTwoStepPlan,
  buildUpdateAuthAction,
  looksLikePrivateKey,
} from "./rotationActions";
import { demoSingleOwnerGraph } from "./rotationEngine";

describe("rotationActions", () => {
  it("builds two-step plan and refuses private keys / empty owner", () => {
    const graph = demoSingleOwnerGraph("alice.wam");
    const plan = buildTwoStepPlan({
      graph,
      targetPerm: "active",
      newKeys: [{ key: "PUB_K1_newactivekeyexample0001", weight: 1 }],
    });
    expect(plan.ok).toBe(true);
    if (plan.ok) {
      expect(plan.executed).toBe(false);
      expect(plan.steps).toHaveLength(2);
      expect(plan.steps[0]!.keys.length).toBeGreaterThan(1);
      expect(plan.steps[1]!.keys).toHaveLength(1);
    }

    expect(
      buildTwoStepPlan({
        graph,
        targetPerm: "active",
        newKeys: [{ key: "PVT_K1_SECRET", weight: 1 }],
      }).ok
    ).toBe(false);

    expect(
      buildUpdateAuthAction({
        account: "alice.wam",
        permission: "owner",
        parent: "",
        threshold: 1,
        keys: [],
      }).ok
    ).toBe(false);

    const ua = buildUpdateAuthAction({
      account: "alice.wam",
      permission: "active",
      parent: "owner",
      threshold: 1,
      keys: [{ key: "PUB_K1_newactivekeyexample0001", weight: 1 }],
    });
    expect(ua.ok).toBe(true);
    if (ua.ok) {
      expect(ua.actions[0]!.name).toBe("updateauth");
      expect(ua.executed).toBe(false);
    }

    expect(looksLikePrivateKey("5KQwrPbwdL6PhXujxW37FSSQZ1JiwsST4cqQzDeyXtP79zkvFD3")).toBe(
      true
    );
    expect(activeCannotChangeOwner()).toBe(true);
  });
});
