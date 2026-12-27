const http = require('http');
const A = require('../api/_auth');
const server = http.createServer(async (req, res) => {
  const b = await A.readBody(req);
  res.setHeader('Content-Type','application/json');
  res.end(JSON.stringify({got:b}));
});
server.listen(0, '127.0.0.1', async () => {
  const port = server.address().port;
  const body = JSON.stringify({username:'aisyah12'});
  const opts = {hostname:'127.0.0.1', port, path:'/', method:'POST', headers:{'Content-Type':'application/json','Content-Length':Buffer.byteLength(body)}};
  const r = http.request(opts, (resp) => {
    let d=''; resp.on('data',c=>d+=c); resp.on('end',()=>{ console.log('RESP', d); server.close(); });
  });
  r.on('error', e=>{ console.log('ERR',e.message); server.close(); });
  r.write(body); r.end();
});
