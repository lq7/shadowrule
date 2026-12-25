# shadowrule

Shadowrocket rules and modules.

## Files

| File | Description |
| --- | --- |
| `adblock_mitm.module` | MITM module with `[MITM]`, `[Script]` and `[Rule]` sections |
| `adblock_response.js` | Response rewriting script referenced by the module |

## Setup

1. Shadowrocket -> **Config -> Script**, import `adblock_response.js` (keep the filename).
2. Shadowrocket -> **Config -> Module -> +**, add `adblock_mitm.module`.
3. Set **Global Routing** to `Config` and keep MITM enabled. The module appends its required hostnames via `[MITM] hostname = %APPEND% ...`.
4. When importing the module from a remote URL, change `script-path` to `https://raw.githubusercontent.com/lq7/shadowrule/main/adblock_response.js` so the script is fetched automatically.

The module contains no `FINAL` and does not override your existing routing.
