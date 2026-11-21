# Security — safe key rotation planner

## Closed in tests

| Issue | Behavior |
| --- | --- |
| Empty owner rotation | **danger** |
| Weight sum below threshold | warned |
| Private key input | never collected |
| Broadcast | not in tests |

## Safe sequence

```text
1. Visualize current structure
2. ADD new keys/weights (keep old)
3. Verify with a low-stakes action
4. Only then REMOVE compromised weights
5. Coordinate msig helpers if threshold > 1
```

`active` **cannot** authorize an `owner` change.

## Not closed (production)

| Concern | Guidance |
| --- | --- |
| Live `updateauth` | WharfKit + explicit confirm only |
| Multi-sig coordination | helpers must sign before old weights drop |
| Compromised key still weighted | keep until new path verified |

## Attack angles

1. Remove-first rotation that locks the account.  
2. Letting `active` attempt an owner change.  
3. Auto-broadcasting from a "wizard."  
4. Collecting private keys in educational UI.  
5. Treating "revoke infinite approvals" as the Antelope rotation step (that is EVM folklore).

## Honesty limits

Planning only. No private keys. No broadcast.

| Sibling | Distinction |
| --- | --- |
| [permission visualizer](https://github.com/pixel-journey/wax-permission-visualizer-and-editor) | Tree + self-active critical |
| [permission auditor](https://github.com/pixel-journey/wax-account-permission-auditor) | Score snapshot |
| [social recovery](https://github.com/pixel-journey/wax-social-recovery-and-key-backup-tools) | Helper weights |
| [multi-sig builder](https://github.com/pixel-journey/wax-multi-sig-proposal-builder-and-simulator) | eosio.msig proposals |

[WAX permissions](https://docs.wax.io/build/core-concepts/permissions) · [Security and recovery](https://docs.wax.io/learn/getting-started/security-and-recovery) · [WharfKit](https://wharfkit.com/).
