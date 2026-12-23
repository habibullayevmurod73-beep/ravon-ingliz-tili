// Brauzer konsolida ishlatiladi: hamma sahifani ochib, sig'ish va bo'sh qiymatlarni tekshiradi
(async () => {
  const yomon = [], err = []; addEventListener('error', e => err.push(e.message)); addEventListener('unhandledrejection', e => err.push(String(e.reason)));
  const R = ['', 'reja', 'mashq', 'gapirish', 'lugat', 'men', 'hikoyalar', 'matnlar', 'plus', 'mening', 'sozi/run', 'talaffuz', 'savollar', 'vaziyatlar', 'grammatika', 'fellar', 'xatolar'];
  for (let i = 1; i <= 48; i++) R.push(`hik/${i}`, `sj/${i}`, `dars/${i}`, `dars/${i}/g`); for (let i = 1; i <= 20; i++) R.push(`tal/${i}`); for (let i = 1; i <= 30; i++) R.push(`vaz/${i}`); for (const m of KURS.mavzular) { R.push(`mavzu/${m.id}`); bolak(m).forEach((_, i) => R.push(`mavzu/${m.id}/${i + 1}`)); }
  for (let i = 1; i <= 30; i++) R.push(`matn/${i}`); for (let i = 1; i <= 15; i++) R.push(`gp/${i}`); for (const D of ['A1','A2','B1','B2']) R.push(`imtihon/${D}`); for (const D in GAPLAR) for (let i = 0; i < 6; i++) R.push(`gap/${D}/${i}`);
  await IE.yukla(); R.push('ielts', 'ielts/reja', 'ielts/ball', 'ielts/yozish', 'ielts/gap', 'ielts/soz', ...Object.keys(IE.BOL).map(x => 'ielts/bolim/' + x), ...['1L', '1R', '2L', '2R', '3R'].map(x => 'ielts/test/' + x), ...IELTS.darslar.map(d => 'ielts/dars/' + d.id), ...IELTS.yozish.map(d => 'ielts/yozish/' + d.id), ...IELTS.gapirish.map(d => 'ielts/gap/' + d.id), ...IELTS.soz.map(d => 'ielts/soz/' + d.id));
  for (const r of R) { history.replaceState(null, '', '#/' + r); chizSahifa(); await kut(8); const t = $('#app').textContent; if (/undefined|NaN|\[object|topilmadi/.test(t)) yomon.push([r, t.match(/.{20}(undefined|NaN|\[object|topilmadi).{10}/)?.[0]]); if (document.documentElement.scrollWidth > innerWidth) yomon.push([r, 'keng ' + document.documentElement.scrollWidth]); }
  const rj = []; for (let k = 0; k < 546; k++) for (const t of rejaKun(k)) { if (!t.nom || !t.izoh || /undefined/.test(t.izoh + t.href) || (t.b && !BOS[t.b])) rj.push([k, t.id]); if (t.href) { const q = t.href.slice(2).split('/'); if (!(q[0] in SAHIFA)) rj.push([k, t.href]); } }
  const daq = Array.from({ length: 546 }, (_, k) => rejaKun(k).reduce((a, t) => a + t.daq, 0));
  return { sahifa: R.length, yomon, err, rj, daqMin: Math.min(...daq), daqMax: Math.max(...daq), jamiSoat: Math.round(daq.reduce((a, b) => a + b) / 60) };
})()
