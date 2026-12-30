if(typeof $request==="undefined")globalThis.$request={url:"",method:"GET",headers:{}};
if(typeof $response==="undefined")globalThis.$response={status:200,headers:{},body:""};
// X 网页链接跳转 X App（复现圈X x.snippet 逻辑）
(function () {
  var url = $request.url;
  var m = url.match(/^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com(\/[^?#]*)?(?:\?([^#]*))?/);
  if (!m) { $done({}); return; }
  var path = m[1] || "/";
  var query = m[2] || "";
  var target = null;
  var seg = path.split("/").filter(function (s) { return s.length > 0; });
  var system = ["home","explore","notifications","messages","search","compose","login","signup","settings","i","intent","hashtag","privacy","tos","about","download","jobs","help"];
  if (seg.length >= 3 && seg[1] === "status" && /^\d+$/.test(seg[2])) {
    target = "twitter://status?id=" + seg[2];
  } else if (seg[0] === "search") {
    var q = query.match(/(?:^|&)q=([^&#]+)/);
    if (q) target = "twitter://search?query=" + q[1];
  } else if (seg[0] === "hashtag" && seg[1]) {
    target = "twitter://search?query=%23" + seg[1];
  } else if (seg[0] === "messages") {
    target = "twitter://messages";
  } else if (seg.length === 0 || (seg.length === 1 && seg[0] === "home")) {
    target = "twitter://timeline";
  } else if (seg.length === 1 && system.indexOf(seg[0]) === -1 && /^[A-Za-z0-9_]{1,15}$/.test(seg[0])) {
    target = "twitter://user?screen_name=" + seg[0];
  }
  if (target) {
    $done({ response: { status: 302, headers: { Location: target } } });
  } else {
    $done({});
  }
})();
