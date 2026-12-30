/**
 * Educational gate between two-step rotation A and B.
 * Does not broadcast. Does not read get_account.
 *
 * Step B (drop the old key) is refused until the host marks that the
 * NEW public key has successfully authorized something.
 */

export type RotationPhase = "not-started" | "step-a-pending" | "new-key-verified" | "step-b-done";

export function planRotationAdvance(input: {
  phase: RotationPhase;
  /** Host observed a successful signature or get_account proof for the new key. */
  newKeySignedSuccessfully: boolean;
}):
  | { ok: false; reason: string }
  | {
      ok: true;
      next: "submit-step-a" | "wait-for-new-key" | "submit-step-b" | "done";
      sameTransactionAsA: false;
      executed: false;
    } {
  if (input.phase === "step-b-done") {
    return { ok: true, next: "done", sameTransactionAsA: false, executed: false };
  }
  if (input.phase === "not-started" || input.phase === "step-a-pending") {
    if (input.phase === "not-started") {
      return {
        ok: true,
        next: "submit-step-a",
        sameTransactionAsA: false,
        executed: false,
      };
    }
    if (!input.newKeySignedSuccessfully) {
      return {
        ok: true,
        next: "wait-for-new-key",
        sameTransactionAsA: false,
        executed: false,
      };
    }
    return {
      ok: true,
      next: "submit-step-b",
      sameTransactionAsA: false,
      executed: false,
    };
  }
  if (!input.newKeySignedSuccessfully) {
    return {
      ok: false,
      reason: "refuses step B until the new key has signed successfully",
    };
  }
  return {
    ok: true,
    next: "submit-step-b",
    sameTransactionAsA: false,
    executed: false,
  };
}

/** Never pack step A and step B in one transaction. */
export function neverBatchStepAWithStepB(): true {
  return true;
}
