/*
 * Adblock response rewriting script (MITM)
 *
 * Returns a structurally valid empty-ad JSON so the client skips ad display
 * without waiting or showing an error.
 *
 * Usage: optional standalone script, NOT referenced by adblock_mitm.module.
 *        Import this file under Config -> Script and append the [Script] entry below.
 *        Remove the corresponding REJECT-DICT rules from the module first,
 *        otherwise REJECT short-circuits the request before this script runs.
 *
 * [Script]
 * adblock_response = type=http-response,pattern=^https?://adse\.(wsa\.)?ximalaya\.com/,requires-body=1,max-size=0,script-path=adblock_response.js
 *
 * [MITM]
 * hostname = %APPEND% adse.ximalaya.com,adse.wsa.ximalaya.com
 */

(function () {
  var url = $request.url || '';
  var body;

  if (/\/ting\/loading/.test(url)) {
    body = '{"bidSlotList":{},"rtbType":1,"responseId":0,"ret":0,"data":[]}';
  } else if (/\/adx\/ad\?/.test(url)) {
    body = '{"ret":0,"msg":null,"responseId":0,"timestamp":0,"clientIp":"","userShowReportExt":null,"slotAds":[]}';
  } else {
    body = '{"ret":0,"msg":null,"responseId":0,"data":[],"slotAds":[]}';
  }

  // Override headers to drop Content-Encoding (gzip) from the original response
  $done({
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=UTF-8'
    },
    body: body
  });
})();
