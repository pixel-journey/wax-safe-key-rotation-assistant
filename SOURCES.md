# Sources

## Official WAX

| Source | Use |
| --- | --- |
| [WAX permissions](https://docs.wax.io/build/core-concepts/permissions) | Who may change owner/active |
| [Security and recovery](https://docs.wax.io/learn/getting-started/security-and-recovery) | Habits |
| [docs.wax.io](https://docs.wax.io/) | Core concepts |

## WharfKit

| Source | Use |
| --- | --- |
| [WharfKit](https://wharfkit.com/) | Prefer SessionKit for any live `updateauth` host |
| [wharfkit/skill](https://github.com/wharfkit/skill) | Agent skill — Session, permissions patterns |
| [@wharfkit/session](https://www.npmjs.com/package/@wharfkit/session) | Signed path when a product is ready |
| [@wharfkit/starter-wax](https://www.npmjs.com/package/@wharfkit/starter-wax) | WAX defaults |

```bash
git clone https://github.com/wharfkit/skill.git ~/.claude/skills/wharfkit
```

## Product facts

- Empty owner keys → **danger**.
- Owner threshold unmet by proposed weights → "below threshold".
- Only **current owner** (or its multi-sig) can change owner; **active cannot**.
- Safe sequence: **add → verify → then remove** old weights.
- **Never** paste a private key. No `updateauth` broadcast in unit tests.

## Related labs

| Lab | Role |
| --- | --- |
| [auditor](https://github.com/pixel-journey/wax-account-permission-auditor) | Batch risk |
| [visualizer](https://github.com/pixel-journey/wax-permission-visualizer-and-editor) | Tree before rotate |
| [session keys](https://github.com/pixel-journey/wax-wharfkit-session-keys-and-linked-permissions) | Limited linkauth keys |
| [social recovery](https://github.com/pixel-journey/wax-social-recovery-and-key-backup-tools) | Owner backup |
| [multi-sig simulator](https://github.com/pixel-journey/wax-multi-sig-proposal-builder-and-simulator) | Proposal weights |
