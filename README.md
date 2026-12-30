# wax-safe-key-rotation-assistant

> **Trust label:** `educational-reference`  
> **Status:** Passes 1–10 · two-step rotation + verified step B 2026-12-30

Guided **key rotation** safety wizard for WAX/Antelope — owner/active asymmetry, multi-sig surface, WharfKit-oriented sketches.

- Soft-fail multi-RPC · demos · myths · share `?a=` · MD/JSON export  
- **Two-step plan:** add new key beside old → verify → drop old — [docs/ROTATION-SUBMIT.md](docs/ROTATION-SUBMIT.md)  
- **Step B refused** until the new key has signed — [docs/ROTATION-VERIFY.md](docs/ROTATION-VERIFY.md). Never batch A and B.  
- **No** auto `updateauth` broadcast · empty owner **refused** · private keys **refused**  

```bash
npm install && npm test && npm run dev
```

[EDUCATION.md](./EDUCATION.md) · [POLICY.md](./POLICY.md) · [WHARFKIT.md](./WHARFKIT.md)

Companions: [visualizer](https://github.com/pixel-journey/wax-permission-visualizer-and-editor) · [auditor](https://github.com/pixel-journey/wax-account-permission-auditor) · [session keys](https://github.com/pixel-journey/wax-wharfkit-session-keys-and-linked-permissions) · [social recovery](https://github.com/pixel-journey/wax-social-recovery-and-key-backup-tools) · [eosio.msig](https://github.com/pixel-journey/wax-multi-sig-proposal-builder-and-simulator) · [hardware](https://github.com/pixel-journey/wax-hardware-wallet-integration-patterns)

Official: [WAX permissions](https://docs.wax.io/build/core-concepts/permissions) · [Security and recovery](https://docs.wax.io/learn/getting-started/security-and-recovery). Never paste a private key.

MIT — Pixel Journey
