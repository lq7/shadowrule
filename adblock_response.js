/*
 * Adblock response rewriting script (MITM)
 *
 * Returns a structurally valid empty-ad JSON so the client treats the
 * response as "no ad available" instead of "API error" (no wait, no fallback
 * to preloaded or cached ads).
 *
 * Referenced by adblock_mitm.module [Script] via remote URL.
 */

(function () {
  var scope = (typeof window !== 'undefined') ? window : this;
  var req = scope.$request || (typeof $request !== 'undefined' ? $request : null);
  var done = scope.$done || (typeof $done !== 'undefined' ? $done : null);
  var url = (req && req.url) || '';
  var body;

  if (/\/ting\/loading/.test(url)) {
    body = '{"bidSlotList":{},"rtbType":1,"responseId":0,"ret":0,"data":[]}';
  } else if (/\/adx\/ad\?/.test(url)) {
    body = '{"ret":0,"msg":null,"responseId":0,"timestamp":0,"clientIp":"","userShowReportExt":null,"slotAds":[]}';
  } else {
    body = '{"ret":0,"msg":null,"responseId":0,"data":[],"slotAds":[]}';
  }

  // Return only body: let the runtime keep/generate valid headers.
  // Returning {} would be interpreted as an empty response body.
  if (done) {
    done({ body: body });
  }
})();
