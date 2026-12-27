# Safe key rotation — submit path

> **Trust:** `educational-reference`. Builders do not broadcast and never accept private keys.

Rotating `owner` or `active` with a **single** `updateauth` that *only* contains the new key is how people lock themselves out when the new key was mistyped or never imported into the wallet.

## Two-step plan (`buildTwoStepPlan`)

| Step | Authority content | Before next step |
| --- | --- | --- |
| **A** | Current keys **+** new public key(s) | Sign anything with the **new** key (or confirm `get_account` shows it) |
| **B** | New key(s) only | Offline / destroy old private material |

`buildUpdateAuthAction` maps one step’s key list to `eosio::updateauth`. `executed` stays **false** until the host wallet confirms.

## Hard refuses

| Input | Result |
| --- | --- |
| Empty **owner** key list | **Refused** |
| Private-key shaped string | **Refused** |
| New keys alone below threshold | **Refused** (would lock the permission) |
| Weight sum < threshold | **Refused** |

`activeCannotChangeOwner` is **true** — only **owner** (or its multi-sig) may change owner.

## Host sketch

```ts
import { buildTwoStepPlan, buildUpdateAuthAction } from "../lib/rotationActions";
import { demoSingleOwnerGraph } from "../lib/rotationEngine";

const graph = demoSingleOwnerGraph("alice.wam"); // replace with live get_account parse
const plan = buildTwoStepPlan({
  graph,
  targetPerm: "active",
  newKeys: [{ key: "PUB_K1_…", weight: 1 }],
});
if (!plan.ok) throw new Error(plan.reason);

for (const step of plan.steps) {
  const built = buildUpdateAuthAction({
    account: graph.account,
    permission: "active",
    parent: "owner",
    threshold: 1,
    keys: step.keys,
    authPermission: "owner", // preferred for active changes
  });
  if (!built.ok) throw new Error(built.reason);
  // Show step.verifyHint; user confirms; then:
  // await session.transact({ actions: built.actions });
  // Do not auto-run step B in the same batch as A.
}
```

Multi-sig owner (threshold > 1) needs coordinated approvers — use the msig lab rather than a single-key session.

Companions: [session keys](https://github.com/pixel-journey/wax-wharfkit-session-keys-and-linked-permissions) · [permission visualizer](https://github.com/pixel-journey/wax-permission-visualizer-and-editor) · [msig](https://github.com/pixel-journey/wax-multi-sig-proposal-builder-and-simulator).

## What this page will not claim

- Live chain verification of the new key.
- That demo `PUB_K1_…` strings are real keys.
- A broadcast from this repository.

Official: [WAX permissions](https://docs.wax.io/build/core-concepts/permissions) · [Security and recovery](https://docs.wax.io/learn/getting-started/security-and-recovery).
