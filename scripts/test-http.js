const http = require('http');
function post(path, obj) {
  return new Promise((resolve) => {
    const body = JSON.stringify(obj);
    const r = http.request({hostname:'127.0.0.1', port:5501, path, method:'POST',
      headers:{'Content-Type':'application/json','Content-Length':Buffer.byteLength(body)}},
      (resp) => { let d=''; resp.on('data',c=>d+=c); resp.on('end',()=>resolve({status:resp.statusCode, body:d})); });
    r.on('error', e=>resolve({status:0, body:String(e.message)}));
    r.write(body); r.end();
  });
}
(async () => {
  console.log('check valid:', await post('/api/auth?action=check', {username:'aisyah12'}));
  console.log('check invalid:', await post('/api/auth?action=check', {username:'ab'}));
  console.log('register (no DB):', await post('/api/auth?action=register', {username:'aisyah12', kata_sandi:'rahasia123', nama_tampilan:'Aisyah', tingkat:'sd4'}));
})();
