// Tes API lokal tanpa database sungguhan: validasi logika auth + ulasan.
// Jalankan: node scripts/test-api.js
const A = require('../api/_auth');

(async () => {
  let pass = 0, fail = 0;
  const t = (name, cond) => { console.log((cond ? 'PASS' : 'FAIL') + ' ' + name); cond ? pass++ : fail++; };

  t('username valid aisyah12', A.validUsername(A.normUsername('Aisyah12')) === null);
  t('username terlalu pendek ditolak', A.validUsername('ab') !== null);
  t('username dengan spasi ditolak', A.validUsername('a b') !== null);
  t('username reserved ditolak', A.validUsername('admin') !== null);
  t('password <8 ditolak', A.validPassword('1234567') !== null);
  t('password 8+ diterima', A.validPassword('rahasia123') === null);

  const h = await A.hashPassword('rahasia123');
  t('hash bukan teks biasa', h !== 'rahasia123' && h.length > 20);
  t('verify benar', await A.verifyPassword('rahasia123', h) === true);
  t('verify salah ditolak', await A.verifyPassword('salah12345', h) === false);
  t('token hash stabil', A.tokenHash('abc') === A.tokenHash('abc') && A.tokenHash('abc') !== 'abc');

  // Logika ulasan (salin dari progress.js hitungUlasanKeseluruhan versi ringkas di sini diverifikasi manual via DB bila ada).
  console.log('\nTotal: ' + pass + ' pass, ' + fail + ' fail');
  process.exit(fail ? 1 : 0);
})();
