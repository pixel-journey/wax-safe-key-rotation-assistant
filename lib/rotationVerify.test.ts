import { describe, expect, it } from "vitest";
import {
  neverBatchStepAWithStepB,
  planRotationAdvance,
} from "./rotationVerify";

describe("rotationVerify", () => {
  it("waits after step A and refuses B without a new-key proof", () => {
    const start = planRotationAdvance({
      phase: "not-started",
      newKeySignedSuccessfully: false,
    });
    expect(start.ok && start.next).toBe("submit-step-a");

    const wait = planRotationAdvance({
      phase: "step-a-pending",
      newKeySignedSuccessfully: false,
    });
    expect(wait.ok && wait.next).toBe("wait-for-new-key");

    const blocked = planRotationAdvance({
      phase: "new-key-verified",
      newKeySignedSuccessfully: false,
    });
    expect(blocked.ok).toBe(false);

    const b = planRotationAdvance({
      phase: "step-a-pending",
      newKeySignedSuccessfully: true,
    });
    expect(b.ok && b.next).toBe("submit-step-b");
    if (b.ok) expect(b.sameTransactionAsA).toBe(false);

    expect(neverBatchStepAWithStepB()).toBe(true);
  });
});
