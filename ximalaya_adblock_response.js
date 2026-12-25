/*
 * 喜马拉雅去广告 - 精确响应改写脚本（MITM 增强，可选）
 *
 * 相比 REJECT-DICT 返回 {}，本脚本按真实响应结构返回字段完整的「无广告」JSON，
 * 使 App 直接判定本次无广告投放，开屏 0 等待跳过、首页不渲染任何广告位。
 *
 * 用法：已由 ximalaya_adblock_mitm.module 的 [Script] 段直接引用。
 *       只需在 Shadowrocket -> 配置 -> 脚本 中导入本文件（文件名保持一致），
 *       并启用该 MITM 模块即可，无需另外手写 [Script] 配置。
 *
 * 若单独使用（不导入模块），可在配置文件追加：
 *
 * [Script]
 * ximalaya_adblock = type=http-response,pattern=^https?://adse\.(wsa\.)?ximalaya\.com/,requires-body=1,max-size=0,script-path=ximalaya_adblock_response.js
 *
 * [MITM]
 * hostname = %APPEND% adse.ximalaya.com,adse.wsa.ximalaya.com
 */

(function () {
  var url = $request.url || '';
  var body;

  if (/\/ting\/loading/.test(url)) {
    // 开屏广告：真实结构 {"bidSlotList":...,"rtbType":1,"responseId":...,"ret":0,"data":[广告]}
    body = '{"bidSlotList":{},"rtbType":1,"responseId":0,"ret":0,"data":[]}';
  } else if (/\/adx\/ad\?/.test(url)) {
    // 首页 / 发现页广告位：真实结构 {"ret":0,"msg":null,...,"slotAds":[{...,"ads":[...]}]}
    body = '{"ret":0,"msg":null,"responseId":0,"timestamp":0,"clientIp":"","userShowReportExt":null,"slotAds":[]}';
  } else {
    // 初始化 / 预加载 / 并行竞价 / 标题栏广告位 / 福利弹窗
    body = '{"ret":0,"msg":null,"responseId":0,"data":[],"slotAds":[]}';
  }

  // 显式覆盖 headers，去掉原响应的 Content-Encoding (gzip)，避免客户端解压失败
  $done({
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=UTF-8'
    },
    body: body
  });
})();
