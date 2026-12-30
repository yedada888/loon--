(function(){
  try{
    var url=(typeof $request!=="undefined"&&$request&&$request.url)||"";
    var body=(typeof $response!=="undefined"&&$response&&typeof $response.body==="string")?$response.body:"";
    if(!body){$done({});return;}
    var css='<style>.post-card-ads,.ad-item,.cgw-fs-panel,.download-box,[class*="popup"],[class*="float-ad"],[id*="popup"]{display:none!important}</style>';
    if(body.indexOf('</head>')>=0) body=body.replace('</head>',css+'</head>');
    body=body.replace(/<div[^>]*class="[^"]*post-card-ads[^"]*"[^>]*>[\s\S]*?<\/div>/g,'');
    $done({body:body});
  }catch(e){$done({});}
})();
