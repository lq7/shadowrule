# shadowrule

Shadowrocket 规则与模块集合。

## 喜马拉雅去广告

基于 iOS ProxyPin 实抓流量整理的去广告规则，覆盖开屏广告 `adse.ximalaya.com/ting/loading`、首页广告位 `adse.ximalaya.com/adx/ad?slotId=...`，以及广点通、穿山甲、京东广告 SDK。

| 文件 | 说明 |
| --- | --- |
| `ximalaya_adblock.module` | 通用版，22 条域名级 REJECT 规则，无需 MITM 即可生效 |
| `ximalaya_adblock_mitm.module` | MITM 增强版，含 `[MITM]`、`[Script]` 与 24 条 `[Rule]`，通过响应脚本返回字段完整的空广告 JSON，其余广告域名按语义用 `REJECT-DICT` / `REJECT-ARRAY` / `REJECT-200` / `REJECT-IMG` 拦截 |
| `ximalaya_adblock_response.js` | MITM 增强版所引用的响应改写脚本，返回 `{"ret":0,"data":[]}` / `{"ret":0,"slotAds":[]}`，使开屏 0 等待跳过 |

### 导入

1. Shadowrocket → **配置 → 脚本** 中导入 `ximalaya_adblock_response.js`（文件名保持一致）。
2. Shadowrocket → **配置 → 模块 → 右上角 +**，添加 `ximalaya_adblock_mitm.module`（或无需 MITM 的通用版 `ximalaya_adblock.module`）。
3. 首页 **Global Routing** 设为 `Config`，并确认已开启 MITM；模块内含 `[MITM] hostname = %APPEND% ...`，会自动追加所需解密域名。
4. 若通过远程 URL 导入模块，可将模块中 `script-path` 改为 `https://raw.githubusercontent.com/lq7/shadowrule/main/ximalaya_adblock_response.js` 以自动拉取脚本。

所有模块均不含 `FINAL`，模块规则优先级高于配置文件，不影响原有分流。
