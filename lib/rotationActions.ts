/**
 * Educational rotation action builders.
 * Prefer two steps: (1) add the new key alongside the old, (2) remove the old after verify.
 * Does not broadcast. Never accepts private-key shaped input.
 */

import type { KeyInput, PermissionGraph } from "./types";
import { validateRotation } from "./rotationEngine";

export type Auth = { actor: string; permission: string };

export type ChainAction = {
  account: string;
  name: string;
  authorization: Auth[];
  data: Record<string, unknown>;
};

const NAME = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;
const PUB = /^(PUB_K1_|PUB_R1_|EOS)[A-Za-z0-9]+$/;
const PRIV =
  /PVT_|BEGIN (EC |RSA )?PRIVATE KEY|^5[HJK][1-9A-HJ-NP-Za-km-z]{49}$/i;

function fail(reason: string): { ok: false; reason: string } {
  return { ok: false, reason };
}

export function looksLikePrivateKey(s: string): boolean {
  return PRIV.test(s.trim());
}

export type RotationStep = {
  label: string;
  keys: KeyInput[];
  /** Human instruction before the next step */
  verifyHint: string;
};

/**
 * Two-step plan so the account is never left with only an untested key.
 * Step A: old keys + new key(s). Step B: new key(s) only.
 */
export function buildTwoStepPlan(input: {
  graph: PermissionGraph;
  targetPerm: "owner" | "active";
  newKeys: KeyInput[];
}): { ok: false; reason: string } | { ok: true; steps: RotationStep[]; executed: false } {
  if (!NAME.test(input.graph.account)) return fail("bad account name");
  if (input.newKeys.length === 0) {
    return fail("two-step rotation requires at least one new public key");
  }
  for (const k of input.newKeys) {
    if (looksLikePrivateKey(k.key)) {
      return fail("never paste a private key into a rotation plan");
    }
    if (!PUB.test(k.key.trim())) {
      return fail(`public key format rejected: ${k.key.slice(0, 16)}…`);
    }
    if (!Number.isInteger(k.weight) || k.weight < 1) {
      return fail("each new key weight must be a positive integer");
    }
  }

  const current = input.graph.permissions[input.targetPerm];
  if (!current) return fail(`${input.targetPerm} missing from graph`);

  const oldKeys: KeyInput[] = current.keys.map((k) => ({
    key: k.key,
    weight: k.weight,
  }));

  // Refuse if the only outcome is empty owner
  if (input.targetPerm === "owner" && input.newKeys.length === 0) {
    return fail("refuses empty owner");
  }

  const combined: KeyInput[] = [...oldKeys];
  for (const nk of input.newKeys) {
    if (!combined.some((c) => c.key === nk.key)) combined.push(nk);
  }

  const warningsA = validateRotation(input.graph, input.targetPerm, combined);
  if (warningsA.some((w) => w.level === "danger" && w.message.includes("below threshold"))) {
    return fail("combined keys still below threshold — fix weights before step A");
  }

  const warningsB = validateRotation(input.graph, input.targetPerm, input.newKeys);
  if (warningsB.some((w) => w.level === "danger" && w.message.includes("below threshold"))) {
    return fail("new keys alone are below threshold — rotation would lock the permission");
  }

  return {
    ok: true,
    executed: false,
    steps: [
      {
        label: "A — add new key(s) beside current",
        keys: combined,
        verifyHint:
          "Sign a harmless action (or get_account) with the NEW key before step B. Keep the old key until that works.",
      },
      {
        label: "B — drop old key(s)",
        keys: input.newKeys,
        verifyHint:
          "Only after the new key signed successfully. Destroy or offline the old private material.",
      },
    ],
  };
}

/** Single updateauth from a key list — after the plan is confirmed. */
export function buildUpdateAuthAction(input: {
  account: string;
  permission: "owner" | "active" | string;
  parent: string;
  threshold: number;
  keys: KeyInput[];
  /** Who signs this updateauth — owner for owner changes */
  authPermission?: string;
}): { ok: false; reason: string } | { ok: true; actions: ChainAction[]; executed: false } {
  if (!NAME.test(input.account)) return fail("bad account");
  if (input.permission === "owner" && input.keys.length === 0) {
    return fail("refuses updateauth that empties owner");
  }
  if (!Number.isInteger(input.threshold) || input.threshold < 1) {
    return fail("threshold must be a positive integer");
  }
  const weightSum = input.keys.reduce((s, k) => s + k.weight, 0);
  if (input.keys.length > 0 && weightSum < input.threshold) {
    return fail("keys total weight below threshold");
  }
  for (const k of input.keys) {
    if (looksLikePrivateKey(k.key)) return fail("private key material refused");
    if (!PUB.test(k.key.trim())) return fail("public key format rejected");
  }

  const parent =
    input.permission === "owner" ? "" : input.parent || "owner";
  const signerPerm =
    input.authPermission ??
    (input.permission === "owner" ? "owner" : "owner");

  return {
    ok: true,
    executed: false,
    actions: [
      {
        account: "eosio",
        name: "updateauth",
        authorization: [{ actor: input.account, permission: signerPerm }],
        data: {
          account: input.account,
          permission: input.permission,
          parent,
          auth: {
            threshold: input.threshold,
            keys: input.keys.map((k) => ({ key: k.key.trim(), weight: k.weight })),
            accounts: [],
            waits: [],
          },
        },
      },
    ],
  };
}

/** Active cannot change owner — educational lock. */
export function activeCannotChangeOwner(): true {
  return true;
}
