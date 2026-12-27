// Ulasan Keseluruhan: statistik per mapel + rekomendasi latihan.
// GET /api/review?tingkat=sd4  (wajib login)
const progress = require('./progress.js');
// progress.js menangani GET review bila pathname mengandung 'review'
// (atau bila ada ?review=1). File ini menjadi endpoint Vercel langsung.
module.exports = progress;
