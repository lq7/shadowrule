# shadowrule

Shadowrocket rules and modules.

## Files

| File | Description |
| --- | --- |
| `adblock_mitm.module` | MITM module with `[MITM]` and `[Rule]` sections; self-contained, no script required |
| `adblock_response.js` | Optional standalone `http-response` script for custom empty-ad JSON |

## Setup

1. Shadowrocket -> **Config -> Module -> +**, add `adblock_mitm.module` (local file or remote URL).
2. Set **Global Routing** to `Config` and keep MITM enabled. The module appends its required hostnames via `[MITM] hostname = %APPEND% ...`.

The module contains no `FINAL` and does not override your existing routing.

## Optional script

`adblock_response.js` is **not** referenced by the module. Rule-based `REJECT-DICT` returns `200 + {}`, which is sufficient for most clients. If a client needs a response with explicit fields (e.g. `{"ret":0,"data":[]}`), import the script under **Config -> Script** and add a matching `[Script]` entry to your config, then remove the corresponding `REJECT-DICT` rules from the module to avoid short-circuiting the script.
