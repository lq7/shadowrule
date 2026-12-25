# shadowrule

Shadowrocket 规则与模块集合。

## 喜马拉雅去广告

基于 iOS ProxyPin 实抓流量整理的去广告规则，覆盖开屏广告 `adse.ximalaya.com/ting/loading`、首页广告位 `adse.ximalaya.com/adx/ad?slotId=...`，以及广点通、穿山甲、京东广告 SDK。

| 文件 | 说明 |
| --- | --- |
| `ximalaya_adblock.module` | 通用版，22 条域名级 REJECT 规则，无需 MITM 即可生效 |
| `ximalaya_adblock_mitm.module` | MITM 增强版，27 条规则，按接口语义返回 `REJECT-DICT` / `REJECT-ARRAY` / `REJECT-200` / `REJECT-IMG`，并附带 `[MITM]` 主机名 |
| `ximalaya_adblock_response.js` | 可选，精确响应改写脚本，返回字段完整的空广告 JSON，使开屏 0 等待跳过 |

### 导入

1. Shadowrocket → **配置 → 模块 → 右上角 +**，添加 `ximalaya_adblock_mitm.module`（或通用版 `ximalaya_adblock.module`）。
2. 首页 **Global Routing** 设为 `Config`。
3. MITM 增强版需开启 MITM；模块内含 `[MITM] hostname = %APPEND% ...`，会自动追加所需解密域名。
4. 若开屏仍有短暂停顿，可在 **配置 → 脚本** 导入 `ximalaya_adblock_response.js`，按脚本头部注释添加 `[Script]` 规则，并停用模块中的前三条 `URL-REGEX`。

所有模块均不含 `FINAL`，模块规则优先级高于配置文件，不影响原有分流。
