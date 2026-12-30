# Verify the new key before dropping the old one

> **Trust:** `educational-reference`. `lib/rotationVerify.ts` does not broadcast.

Two-step rotation ([ROTATION-SUBMIT.md](ROTATION-SUBMIT.md)) is not safe if step B is in the **same transaction** as step A. The new key has not proven it can sign yet.

| Phase | `newKeySignedSuccessfully` | Next |
| --- | --- | --- |
| `not-started` | false | `submit-step-a` |
| `step-a-pending` | false | `wait-for-new-key` |
| `step-a-pending` | true | `submit-step-b` |
| marked verified but flag false | — | **refused** |

Proof the host accepts: a successful signature with the new key, or `get_account` showing that key **and** a wallet import you tested. This file does not call `get_account`.

`sameTransactionAsA` is always **false**.

## What this page will not claim

- That a UI checkbox equals an on-chain signature.
- A broadcast from this repository.
