# AI handoff — safe key rotation

## Agent tooling

```bash
git clone https://github.com/wharfkit/skill.git ~/.claude/skills/wharfkit
```

| Source | Role |
| --- | --- |
| [WAX permissions](https://docs.wax.io/build/core-concepts/permissions) | Who may change owner/active |
| [wharfkit/skill](https://github.com/wharfkit/skill) | SessionKit for any live updateauth host |
| [auditor](https://github.com/pixel-journey/wax-account-permission-auditor) | Risk before rotate |
| [session keys](https://github.com/pixel-journey/wax-wharfkit-session-keys-and-linked-permissions) | Limited keys ≠ owner rotation |

## Non-negotiables

1. Empty owner keys → **danger**.
2. Owner threshold unmet by proposed weights → "below threshold".
3. Only **current owner** (or its multi-sig) can change owner; **active cannot**.
4. Safe sequence: **add → verify → then remove** old weights.
5. **Never** paste a private key. No `updateauth` broadcast in unit tests.
6. Rotation authority rules are Antelope-wide; chain id and SessionKit preset are local (`starter-wax` is WAX-shaped).

## Prompt seeds

- "Plan add-then-remove for a new owner key without locking the account."
- "Active tries to change owner — refused?"
- "Empty owner key list — danger flag?"
- "Contrast owner rotation with session linkauth limited keys."

## Do not

- Remove old keys before the new path is verified.
- Paste private keys into prompts or fixtures.
- Broadcast updateauth from pure tests.
