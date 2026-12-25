/*
 * Adblock response rewriting script (MITM)
 *
 * Returns a structurally valid empty-ad JSON so the client skips ad display
 * without waiting or showing an error.
 *
 * Usage: referenced by adblock_mitm.module [Script].
 *        Import this file under Config -> Script with the same filename.
 *
 * Standalone usage (without the module), append to config:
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
