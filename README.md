# shadowrule

Shadowrocket rules and modules.

## Files

| File | Description |
| --- | --- |
| `adblock_mitm.module` | MITM module with `[MITM]`, `[Script]` and `[Rule]` sections |
| `adblock_response.js` | Response rewriting script referenced by the module via remote URL |
| `feed_adblock.module` | Rule-only module blocking in-feed ad creatives, component assets and telemetry |

## Setup

1. Shadowrocket -> **Config -> Module -> +**, add `adblock_mitm.module` or `feed_adblock.module` (local file or remote URL).
2. Set **Global Routing** to `Config` and keep MITM enabled. The module appends its required hostnames via `[MITM] hostname = %APPEND% ...`.
3. The `[Script]` entry loads `adblock_response.js` from the remote URL automatically; verify it shows a green checkmark under **Config -> Script URL**. If remote script loading is unavailable, import `adblock_response.js` locally under **Config -> Script** and change `script-path` to `adblock_response.js`.

The module contains no `FINAL` and does not override your existing routing.

## How it works

- Ad API endpoints are routed `DIRECT` so the `http-response` script can replace their bodies with a structurally valid empty-ad JSON (`{"ret":0,"data":[]}` / `{"ret":0,"slotAds":[]}`). This avoids the 1–2s wait and fallback to cached ads that a bare `REJECT-DICT` (`{}`) can cause.
- Reporting, bidding and creative CDN endpoints are blocked with `REJECT-200` / `REJECT-DICT` / `REJECT-IMG`.

## Feed module

`feed_adblock.module` is rule-only (no `[Script]` dependency). Creative CDN and ad-network domains are blocked at the domain level (`REJECT-IMG` / `REJECT-200`) and work without MITM. Template, component UI and telemetry paths are matched with `URL-REGEX` and therefore require MITM; the module appends only the two hosts needed by those rules via `[MITM] hostname = %APPEND%`. It contains no `FINAL` and does not override your existing routing.
