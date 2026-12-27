// Server lokal pengembangan: sajikan frontend statis + API (di port 5501).
// Produksi di Vercel memakai api/*.js sebagai Functions — file ini hanya untuk tes lokal.
// Butuh DATABASE_URL ter-set. Tanpa database, API akan error tapi frontend tetap tampil.
const http = require('http');
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;
const PORT = parseInt(process.env.PORT || '5501', 10);
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8',
};

function loadEnv() {
  const envPath = path.join(ROOT, '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}
loadEnv();

const server = http.createServer(async (req, res) => {
  try {
    const u = new URL(req.url, 'http://localhost');
    if (u.pathname.startsWith('/api/')) {
      const name = u.pathname.replace('/api/', '').replace(/^\//, '');
      const file = name === 'review' ? 'progress.js' : name.endsWith('.js') ? name : name + '.js';
      const fp = path.join(ROOT, 'api', file);
      if (!fs.existsSync(fp)) { res.writeHead(404); return res.end('API tidak ditemukan'); }
      delete require.cache[fp];
      const handler = require(fp);
      // sesuaikan url review (query dibangun sebagai parameter sungguhan,
      // bukan digabung dengan '?' mentah yang merusak parameter lain)
      if (name === 'review') {
        const target = new URL('/api/progress', 'http://localhost');
        u.searchParams.forEach((v, k) => target.searchParams.set(k, v));
        target.searchParams.set('review', '1');
        req.url = target.pathname + target.search;
      }
      return handler(req, res);
    }
    let p = decodeURIComponent(u.pathname);
    if (p === '/' || p === '') p = '/index.html';
    const fp = path.join(ROOT, p);
    // Tolak path traversal dan file sensitif (.env berisi kata sandi database)
    if (!fp.startsWith(ROOT + path.sep) && fp !== ROOT) { res.writeHead(403); return res.end('Forbidden'); }
    if (path.basename(fp).startsWith('.')) { res.writeHead(403); return res.end('Forbidden'); }
    fs.stat(fp, (err, st) => {
      if (err || !st.isFile()) { res.writeHead(404); return res.end('404'); }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream' });
      fs.createReadStream(fp).pipe(res);
    });
  } catch (e) {
    console.error(e);
    res.writeHead(500); res.end(String(e));
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log('Edu Ceria (API lokal) http://127.0.0.1:' + PORT + '/');
  console.log('DATABASE_URL ' + (process.env.DATABASE_URL ? 'ter-set' : 'BELUM di-set (lihat .env.example)'));
});
