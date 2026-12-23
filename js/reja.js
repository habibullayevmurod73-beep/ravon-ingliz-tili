/* 104 haftalik reja, hikoyalar, talaffuz, savol-javob, vaziyatlar, erkin gapirish tahlili */
'use strict';
const ik2 = n => String(n).padStart(2, '0');
const hId = n => 'h' + ik2(n), qId = n => 'q' + ik2(n), tId = n => 't' + ik2(n), zId = n => 'z' + ik2(n);

/* ---------- reja: 48 hafta dars + 30 hafta ravonlik + 26 hafta C1 va IELTS ---------- */
const HAFTA = 104, RAVON = 78, DARJ = ['A1', 'A2', 'B1', 'B2', 'C1'];
/** C1 bosqichidagi sinovlar tartibi: haftasiga bitta, 13 tasi ikki martadan */
const C1T = ['1L', '1R', '2L', '2R', '3L', '3R', '4L', '4R', '5L', '5R', '6L', '6R', 'GR'];
/** C1 bosqichida haftalik insho: ielts.json dagi topshiriq raqami. 6 dan katta va 7–9, 20–22 dan boshqasi – Task 2 */
const C1Y = [10, 1, 11, 2, 12, 3, 13, 4, 23, 20, 24, 21, 25, 22, 26, 5, 27, 6, 14, 15, 16, 7, 17, 18, 8, 19];
/** IELTS bo'limidagi to'plamlar soni: reja data/ielts.json ochilmasdan tuziladi (sinov6.js moslikni tekshiradi) */
const IESON = { dars: 28, soz: 10, gap: 12 }, ieTask2 = n => n > 9 && (n < 20 || n > 22);
function rejaHolat() {
  if (!S.reja) S.reja = { k: S.tanishdi ? ((keyingiDars()?.n || 48) - 1) * 7 : 0, b: {} };
  const r = S.reja; if (r.tugadi && r.tugadi < kunRaqam()) { r.k = Math.min(r.k + 1, HAFTA * 7 - 1); r.b = {}; delete r.tugadi; saqla(); }
  return r;
}
const oxirgiDars = n => n === 48 || KURS.darslar[n].dar !== KURS.darslar[n - 1].dar;
/** Mavzu so'zlarini teng bo'laklarga ajratadi, har kunga bittasi: A1–A2 da 9 tagacha, keyin 10 tagacha */
const bolak = m => { const n = Math.ceil(m.w.length / (m.dar < 'B' ? 9 : 10)); return Array.from({ length: n }, (_, i) => m.w.slice(Math.round(i * m.w.length / n), Math.round((i + 1) * m.w.length / n))); };
/** k-kunning bo'lagi. Dars so'zlari o'tiladigan kunda (haftaning 1-kuni, 48-haftagacha) mavzu so'zi yo'q */
const kunBolak = k => { const w = Math.min(Math.floor(k / 7) + 1, 49), B = bolakR(), jami = HAFTA * 7 - 48, i = k - Math.min(w, 48); return k % 7 === 0 && w <= 48 ? null : B[Math.floor(i * B.length / jami)]; };
/** Hamma bo'laklar daraja tartibida: [mavzu, bo'lak raqami] */
let _bol; const bolakR = () => _bol ||= DARJ.flatMap(D => KURS.mavzular.filter(m => m.dar === D)).flatMap(m => bolak(m).map((_, i) => [m, i + 1]));
const matnR = w => w < 17 ? [] : KURS.matnlar.filter(m => m.dar === 'A2' || w >= 29 && m.dar === 'B1' || w >= 41 && m.dar === 'B2' || w >= 62);
function rejaKun(k) {
  const w = Math.floor(k / 7) + 1, d = k % 7, T = [];
  const q = (id, nom, izoh, i, daq, href, b, bn) => T.push({ id, nom, izoh, i, daq, href, b, bn });
  const matn = m => q('matn', 'Oʻqish va tinglash', m.uz, 'matn', 8, `#/matn/${m.id}`);
  if (k) q('takror', 'Soʻzlarni takrorlash', 'Bugun esga olinadigan soʻzlar', 'mashq', 6, '', 'takror');
  const kb = kunBolak(k); if (kb) { const [bm, bi] = kb; q('mavzu', `${bolak(bm)[bi - 1].length} ta yangi soʻz`, `${bm.nom}${bolak(bm).length > 1 ? ` · ${bi}-qism` : ''}`, 'soz', 6, `#/mavzu/${bm.id}/${bi}`); }
  if (w <= 48) {
    const D = KURS.darslar[w - 1], dq = (kk, daq) => { const x = bosqichlar(D).find(y => y[0] === kk); if (x) q(`d:${w}:${kk}`, x[1], `${w}-dars · ${D.uz}`, x[2], daq, `#/dars/${w}/${kk}`); };
    const tal = (w - 1) % KURS.talaffuz.length + 1;
    if (d === 0) { dq('v', 5); dq('w', 9); }
    if (d === 1) { dq('g', 6); dq('m', 10); }
    if (d === 2) { dq('s', 6); q('tal', 'Talaffuz', KURS.talaffuz[tal - 1].nom, 'mik', 7, `#/tal/${tal}`); }
    if (d === 3) { q('film', 'Hikoya filmi', `${w}-qism · ${KURS.hikoyalar[w - 1].uz}`, 'video', 5, `#/hik/${w}`); q('hsoya', 'Diktor bilan birga ayting', 'Hikoya gaplarini takrorlash', 'mik', 6, '', 'hsoya', w); }
    if (d === 4) { dq('r', 6); q('tezkor', 'Tezkor tarjima', 'Oʻylamasdan ovoz chiqarib ayting', 'mik', 5, '', 'tezkor'); }
    if (d === 5) { q('sj', 'Savol-javob', `${w}-dars savollariga oʻzingizdan javob bering`, 'suhbat', 7, `#/sj/${w}`); q('hayta', 'Hikoyani aytib berish', 'Oʻz soʻzlaringiz bilan', 'yozuv', 5, `#/hik/${w}`); }
    if (d === 6) { dq('t', 8); const g = D.dar, gi = w % GAPLAR[g].length; if (w > 3) q('gap', 'Erkin gapirish', GAPLAR[g][gi][1], 'yozuv', 8, `#/gap/${g}/${gi}`); else q('tinglash', 'Tinglab yozish', '10 ta gap', 'ovoz', 6, '', 'tinglash'); if (oxirgiDars(w)) q('imt:' + g, `${g} imtihoni`, 'Daraja yakuni, 30 savol', 'test', 15, `#/imtihon/${g}`); }
  } else if (w <= RAVON) {
    const i = w - 48, V = KURS.vaziyatlar[(i - 1) % 30], h2 = 18 + i, D = ['B1', 'B2'][i % 2], gi = (i >> 1) % 6, G = KURS.plus[(i - 1) % KURS.plus.length], O = KURS.matnlar.filter(m => m.dar !== 'C1'), A = O[(i - 1) % O.length];
    if (d === 0) { q('vm', 'Vaziyat iboralari', V.nom, 'soz', 7, `#/vaz/${V.id}`); }
    if (d === 1) { q('plus', 'Grammatika plus', G.uz, 'gram', 10, `#/gp/${G.id}`); q('hsoya', 'Diktor bilan birga ayting', KURS.hikoyalar[h2 - 1].uz, 'mik', 7, '', 'hsoya', h2); }
    if (d === 2) { q('vai', 'Jonli suhbat', `AI yoki odam bilan: ${V.nom}`, 'suhbat', 15, `#/vaz/${V.id}`); q('tal', 'Talaffuz', KURS.talaffuz[i % 20].nom, 'mik', 7, `#/tal/${i % 20 + 1}`); }
    if (d === 3) { matn(A); q('mhayta', 'Matnni aytib berish', A.uz, 'yozuv', 5, `#/matn/${A.id}`); q('tezkor', 'Tezkor tarjima', 'Oʻylamasdan ovoz chiqarib ayting', 'mik', 5, '', 'tezkor'); }
    if (d === 4) { q('gap', 'Erkin gapirish: 3 – 2 – 1', GAPLAR[D][gi][1], 'yozuv', 12, `#/gap/${D}/${gi}`); q('tinglash', 'Tinglab yozish', '10 ta gap', 'ovoz', 6, '', 'tinglash'); }
    if (d === 5) { q('aralash', 'Aralash mashq', '15 ta savol', 'mashq', 8, '', 'aralash'); q('sj', 'Savol-javob', KURS.darslar[(i * 5) % 48].uz, 'suhbat', 7, `#/sj/${(i * 5) % 48 + 1}`); }
    if (d === 6) { q('vai', 'Jonli suhbat, tayyorgarliksiz', V.nom, 'suhbat', 20, `#/vaz/${V.id}`); if (i % 10 === 0) q('imt:B2', 'B2 imtihoni', 'Bilimni tekshirish', 'test', 15, '#/imtihon/B2'); }
  } else { // C1 · IELTS 7+
    const i = w - RAVON - 1, C = KURS.matnlar.filter(m => m.dar === 'C1'), A = C[i % C.length], T1 = C1T[i % C1T.length], V = KURS.vaziyatlar[(i * 7 + 3) % 30], G = KURS.plus[(i + 15) % KURS.plus.length], L = T1[1] === 'L', y = C1Y[i % C1Y.length], t2 = ieTask2(y), gi = i % GAPLAR.C1.length, gn = i % IESON.gap + 1, dn = i % IESON.dars + 1, sn = i % IESON.soz + 1;
    if (d === 0) { matn(A); q('mhayta', 'Matnni aytib berish', A.uz, 'yozuv', 5, `#/matn/${A.id}`); q('hsoya', 'Diktor bilan birga ayting', KURS.hikoyalar[22 + i].uz, 'mik', 6, '', 'hsoya', 23 + i); }
    if (d === 1) { q('ied', 'IELTS strategiyasi', `${dn}-dars`, 'test', 8, `#/ielts/dars/${dn}`); q('plus', 'Grammatika plus', G.uz, 'gram', 10, `#/gp/${G.id}`); }
    if (d === 2) { q('ies', 'IELTS iboralari', `${sn}-mavzu`, 'soz', 7, `#/ielts/soz/${sn}`); q('gap', 'Erkin gapirish: 3 – 2 – 1', GAPLAR.C1[gi][1], 'yozuv', 12, `#/gap/C1/${gi}`); }
    if (d === 3) q('iet', L ? 'Listening sinovi' : 'Reading sinovi', `${T1[0] === 'G' ? 'General Training' : `${T1[0]}-test`}${i >= C1T.length ? ' · qayta, balingizni solishtiring' : ''}`, L ? 'ovoz' : 'matn', L ? 30 : 60, `#/ielts/test/${T1}`);
    if (d === 4) { q('vai', 'Jonli suhbat', `AI yoki odam bilan: ${V.nom}`, 'suhbat', 15, `#/vaz/${V.id}`); q('tal', 'Talaffuz', KURS.talaffuz[i % 20].nom, 'mik', 7, `#/tal/${i % 20 + 1}`); }
    if (d === 5) q('iey', 'IELTS Writing', t2 ? 'Task 2: insho, kamida 250 soʻz' : 'Task 1: kamida 150 soʻz', 'yozuv', t2 ? 40 : 20, `#/ielts/yozish/${y}`);
    if (d === 6) { q('ieg', 'IELTS Speaking simulyatsiyasi', `${gn}-toʻplam, bali bilan`, 'mik', 14, `#/ielts/gap/${gn}`); q('aralash', 'Aralash mashq', '15 ta savol', 'mashq', 8, '', 'aralash'); }
  }
  if (S.soz.jadal) { // jadal reja: yana 5 ta vazifa, faqat o'tilgan darajadan
    const n = Math.min(w, 48), g = w > RAVON ? 'C1' : KURS.darslar[n - 1].dar, R = matnR(w), sj = (k * 7) % n + 1, hn = (k * 3) % n + 1, gi = k % GAPLAR[g].length;
    const X = [['tezkor', () => q('tezkor', 'Tezkor tarjima', 'Oʻylamasdan ovoz chiqarib ayting', 'mik', 5, '', 'tezkor')], ['matn', () => R.length && matn(R[k % R.length])], ['hsoya', () => q('hsoya', 'Diktor bilan birga ayting', `Takror: ${KURS.hikoyalar[hn - 1].uz}`, 'mik', 6, '', 'hsoya', hn)], ['sj', () => q('sj', 'Savol-javob', `Takror: ${KURS.darslar[sj - 1].uz}`, 'suhbat', 7, `#/sj/${sj}`)], ['tinglash', () => q('tinglash', 'Tinglab yozish', '10 ta gap', 'ovoz', 6, '', 'tinglash')], ['gap', () => w > 3 && q('gap', 'Erkin gapirish', GAPLAR[g][gi][1], 'yozuv', 8, `#/gap/${g}/${gi}`)], ['aralash', () => q('aralash', 'Aralash mashq', 'Oʻtilgan darslardan 15 savol', 'mashq', 8, '', 'aralash')], ['soya', () => q('soya', 'Eshit va takrorla', '10 ta gap, bahosi bilan', 'mik', 6, '', 'soya')]];
    for (let i = 0, bor = T.length; i < X.length && T.length < bor + 5; i++) { const x = X[(k * 4 + i) % X.length]; if (!T.some(t => t.id === x[0])) x[1](); }
  }
  return T;
}
const rejaSoat = j => { const e = S.soz.jadal; S.soz.jadal = j; let s = 0; for (let k = 0; k < HAFTA * 7; k++) s += rejaKun(k).reduce((a, t) => a + t.daq, 0); S.soz.jadal = e; return [Math.round(s / 60), Math.round(s / HAFTA / 7)]; };
function vazBajarildi(t) {
  const [a, n, k] = t.id.split(':');
  if (a === 'd') return k === 't' ? tugagan(+n) : !!S.dars[n]?.[k];
  if (a === 'imt') return !!S.reja.b[t.id] || S.imt[n] >= 80;
  if (a === 'takror' && !kartalar().length) return true;
  return !!S.reja.b[t.id];
}
/** Mashq tugaganda chaqiriladi */
function bajar(id) { const r = rejaHolat(); r.b[id] = 1; saqla(); rejaTekshir(); }
function rejaTekshir() { const r = rejaHolat(); if (!r.tugadi && rejaKun(r.k).every(vazBajarildi) && Object.keys(S.dars).length) { r.tugadi = kunRaqam(); saqla(); setTimeout(() => xabar('Bugungi reja toʻliq bajarildi. Barakalla!'), 900); } }
const vazQator = t => { const ok = vazBajarildi(t), ich = `<span class="bi">${ik(ok ? 'ok' : t.i)}</span><div><b>${h(t.nom)}</b><small>${h(t.izoh)}</small></div><i>${t.daq} daq</i>`; return `<li class="${ok ? 'tug' : ''}">${t.href ? `<a href="${t.href}">${ich}</a>` : `<button data-b="${t.b}" data-n="${t.bn || ''}">${ich}</button>`}</li>`; };
function bugunKarta() {
  rejaTekshir(); const r = rejaHolat(), T = rejaKun(r.k), n = T.filter(vazBajarildi).length, w = Math.floor(r.k / 7) + 1;
  return `<section class="reja"><div class="rb"><div><h2>Bugungi reja</h2><p>${w}-hafta, ${r.k % 7 + 1}-kun · ${T.reduce((a, t) => a + t.daq, 0)} daqiqa</p></div>${halqa(n / T.length, `${n}/${T.length}`)}</div><ol class="vz">${T.map(vazQator).join('')}</ol>
    ${r.tugadi ? '<div class="tt"><p>Bugun yetarli. Kuchingiz boʻlsa, ertangi kunni hozir boshlang.</p><button class="tug2" data-b="ertangi">Ertangi kunni boshlash</button></div>' : ''}<a class="rl" href="#/reja">Butun yoʻl: ${HAFTA} hafta ${ik('ong')}</a></section>`;
}
const chek = D => { const q = darslarQ(D); return [q[0].n, q[q.length - 1].n]; };
const BOSQ = () => [['A1', ...chek('A1'), 'Oddiy savollarga javob berasiz, oʻzingiz haqingizda gapirasiz'], ['A2', ...chek('A2'), 'Oʻtmish va rejalar haqida gapirasiz, safarda qiynalmaysiz'], ['B1', ...chek('B1'), 'Fikringizni asoslaysiz, hikoya aytasiz, ishda gaplashasiz'], ['B2', ...chek('B2'), 'Bahslashasiz, tabiiy iboralarni ishlatasiz'], ['Ravonlik', 49, RAVON, 'Har kuni jonli suhbat: 30 ta hayotiy vaziyat'], ['C1', RAVON + 1, HAFTA, 'IELTS 7+ bosqichi: C1 soʻz va matnlari, har hafta bitta toʻliq sinov, Writing va Speaking']];

Object.assign(SAHIFA, {
  reja: () => {
    const r = rejaHolat(), hw = Math.floor(r.k / 7) + 1, [o2, o1] = rejaSoat(false), [j2, j1] = rejaSoat(true);
    return `${orqa('#/', 'Darslar')}<h1 class="sar">Toʻliq yoʻl: ${HAFTA} hafta</h1><p class="izoh">Ikki yil: bir yarim yil B2 gacha, oxirgi yarim yil C1 va IELTS 7+ uchun. Kun qoldirsangiz, reja sizni kutib turadi.</p><div class="tnl" role="group" aria-label="Kunlik vaqt"><button data-b="hajm" data-n="0" aria-pressed="${!S.soz.jadal}"><b>Oddiy</b><small>kuniga ~${o1} daqiqa</small></button><button data-b="hajm" data-n="1" aria-pressed="${!!S.soz.jadal}"><b>Jadal</b><small>kuniga ~${j1} daqiqa</small></button></div><p class="izoh">Oxirigacha jami: Oddiy ~${o2} soat, Jadal ~${j2} soat. Noldan B2 darajaga odatda 500–600 soat, C1 (IELTS 7+) ga 700–800 soat kerak boʻladi. Shuning uchun maqsadingiz ravon gapirish yoki IELTS 7 boʻlsa, «Jadal»ni tanlang va ilovadan tashqari ham film koʻring, kitob oʻqing, gaplashing.</p>
      ${BOSQ().map(([D, a, b, t]) => `<section class="bq2 ${D}"><div class="db ${hw > b ? 'otdi' : ''}"><b>${D}</b><div><h2>${a}–${b}-haftalar</h2><p>${t}</p></div></div><div class="hft">${Array.from({ length: b - a + 1 }, (_, i) => a + i).map(w => `<button data-b="haftaga" data-n="${w}" class="${w < hw ? 'ot' : w === hw ? 'hz' : ''}" aria-label="${w}-hafta">${w}</button>`).join('')}</div></section>`).join('')}
      <p class="izoh">Boshqa haftadan davom etish uchun raqamini bosing.</p>
      <section><h3>Haftangiz shunday oʻtadi</h3><p class="izoh">Deyarli har kuni 7–10 ta yangi soʻz va oldingilarini takrorlash bor. Bundan tashqari:</p><ol class="masl"><li>Video va dars soʻzlari</li><li>Grammatika va mashqlar</li><li>Rolli suhbat va talaffuz</li><li>Hikoya filmi, diktorga ergashish</li><li>Oʻqish va tezkor tarjima</li><li>Savol-javob, hikoyani aytib berish</li><li>Dars testi va erkin gapirish</li></ol><p class="izoh">${RAVON + 1}-haftadan hafta boshqacha: C1 matni, IELTS strategiyasi, iboralar va fikr bildirish, toʻliq Listening yoki Reading sinovi, jonli suhbat, insho, Speaking simulyatsiyasi.</p></section>`;
  },
  hikoyalar: () => `${orqa('#/gapirish', 'Gapirish')}<h1 class="sar">Temurning yoʻli</h1><p class="izoh">48 qismli hikoya. Samarqandlik elektrik ingliz tilini noldan oʻrganadi. Har qism oʻsha darsning grammatikasida yozilgan.</p><div class="roy">${KURS.hikoyalar.map(x => `<a href="#/hik/${x.n}">${halqa(S.hik?.[x.n] ? 1 : 0, S.hik?.[x.n] ? ik('ok') : x.n)}<div><b>${h(x.uz)}</b><span>${h(x.en)}</span></div></a>`).join('')}</div>`,
  hik: n => {
    const x = KURS.hikoyalar[n - 1]; if (!x) return bosh404();
    setTimeout(() => { const j = $('#vid'); if (j) Video.och({ ...x, id: 'f' + ik2(x.n), maqsad: 'Tinglang, takrorlang, aytib bering', dar: 'Hikoya', film: 1 }, j, f => { if (f > .5) { (S.hik = S.hik || {})[x.n] = 1; xp(15); bajar('film'); } }); });
    return `${orqa('#/hikoyalar', 'Temurning yoʻli')}<h1 class="sar">${h(x.uz)}</h1><div id="vid" class="vid"></div>
      <button class="tug1 mt" data-b="hsavol" data-n="${n}">Tushundimmi? Savollar</button><button class="tug2 mt" data-b="hsoya" data-n="${n}">${ik('mik')} Diktor bilan birga ayting</button>
      <section><h3>Matn</h3><p class="izoh">Gapni bossangiz, ovozi eshitiladi.</p><label class="tgl"><input type="checkbox" id="tarj" checked> Tarjimasini koʻrsatish</label><div class="hmat">${x.g.map(g => `<div data-ayt="${h(g[0])}" data-id="${hId(n)}"><i>${g[2]}</i><div><b lang="en">${h(g[0])}</b><small>${h(g[1])}</small></div></div>`).join('')}</div></section>
      <section><h3>Oʻzingiz aytib bering</h3><p class="izoh">Matnga qaramay, shu belgilar boʻyicha hikoyani inglizcha gapirib bering. 5–6 ta oddiy gap ham yetadi.</p><div class="bel">${x.g.map(g => `<span>${g[2]}</span>`).join('')}</div>${gapirKutisi('hayta')}</section>
      <div class="nav2">${n > 1 ? `<a href="#/hik/${n - 1}">${ik('orqa')} ${n - 1}-qism</a>` : '<i></i>'}${n < 48 ? `<a href="#/hik/${n + 1}">${n + 1}-qism ${ik('ong')}</a>` : ''}</div>`;
  },
  talaffuz: () => `${orqa('#/gapirish', 'Gapirish')}<h1 class="sar">Talaffuz</h1><p class="izoh">Oʻzbek tilida yoʻq yoki farq qiladigan 20 ta nuqta. Avval farqini eshitishni, keyin aytishni oʻrganasiz.</p>${KURS.talaffuz.map(t => `<a class="qator" href="#/tal/${t.id}"><div><b>${h(t.nom)}</b><small>${t.j.length ? h(t.j.slice(0, 2).map(j => j.join(' – ')).join(', ')) : h(t.g[0][0])}</small></div>${S.tal?.[t.id] ? `<em class="foiz">${S.tal[t.id]}%</em>` : ''}${ik('ong')}</a>`).join('')}`,
  tal: n => {
    const t = KURS.talaffuz[n - 1]; if (!t) return bosh404();
    return `${orqa('#/talaffuz', 'Talaffuz')}<h1 class="sar">${h(t.nom)}</h1><div class="qoi"><p>${boyoq(t.t)}</p></div>
      ${t.j.length ? `<h3>Juft soʻzlar</h3><div class="jft">${t.j.map(j => `<div>${j.map(w => `<button data-ayt="${h(w)}" data-id="${tId(n)}">${h(w)}</button>`).join('')}</div>`).join('')}</div><button class="tug1 mt" data-b="taltest" data-n="${n}">1. Farqini eshitasizmi? Tekshirish</button>` : ''}
      <h3>Gaplar</h3><div class="sozr">${t.g.map(g => `<div data-ayt="${h(g[0])}" data-id="${tId(n)}"><div><b>${h(g[0])}</b><span>${h(g[1])}</span></div>${ik('ovoz')}</div>`).join('')}</div>
      <button class="${t.j.length ? 'tug2' : 'tug1'} mt" data-b="talayt" data-n="${n}">${ik('mik')} ${t.j.length ? '2. ' : ''}Aytib koʻrish</button>
      <section><h3>Diktor bilan solishtirish</h3><p class="izoh">Ovozingizni yozib, diktorniki bilan ketma-ket eshiting.</p>${solishtir(t.g[0][0], tId(n))}</section>`;
  },
  savollar: () => `${orqa('#/gapirish', 'Gapirish')}<h1 class="sar">Savol-javob</h1><p class="izoh">Savolni eshitasiz va oʻzingizdan javob berasiz. Dastur gapingizdagi xatolarni topadi.</p><div class="suhr">${KURS.darslar.map(d => `<a href="#/sj/${d.n}" class="${S.sj?.[d.n] ? 'tug' : ''}"><i>${d.n}</i>${h(d.uz)}</a>`).join('')}</div>`,
  sj: n => { const x = KURS.savollar[n - 1]; if (!x) return bosh404(); setTimeout(() => savolJavob(x)); return `${orqa('#/savollar', 'Savol-javob')}<h1 class="sar">${h(KURS.darslar[n - 1].uz)}</h1><div id="sj"></div>`; },
  vaziyatlar: () => `${orqa('#/gapirish', 'Gapirish')}<h1 class="sar">Hayotiy vaziyatlar</h1><p class="izoh">Avval iboralarni yodlang, keyin AI yoki tanishingiz bilan shu vaziyatni oʻynang.</p>${KURS.vaziyatlar.map(v => `<a class="qator" href="#/vaz/${v.id}"><span class="ra">${v.id}</span><div><b>${h(v.nom)}</b><small>${h(v.g[0][0])}</small></div>${S.vaz?.[v.id] ? ik('ok') : ik('ong')}</a>`).join('')}`,
  vaz: n => {
    const v = KURS.vaziyatlar[n - 1]; if (!v) return bosh404();
    return `${orqa('#/vaziyatlar', 'Vaziyatlar')}<h1 class="sar">${h(v.nom)}</h1><h3>1. Kerakli iboralar</h3><div class="sozr">${v.g.map(g => `<div data-ayt="${h(g[0])}" data-id="${zId(n)}"><div><b>${h(g[0])}</b><span>${h(g[1])}</span></div>${ik('ovoz')}</div>`).join('')}</div><button class="tug1 mt" data-b="vazm" data-n="${n}">Iboralarni mashq qilish</button>
      <h3>2. Jonli suhbat</h3>${aiQadam('vazai', n)}
      <h3>3. Yakka mashq</h3><p class="izoh">Suhbatdosh topilmasa, vaziyatni ikkala tomon uchun oʻzingiz gapiring.</p>${gapirKutisi('vai')}`;
  }
});
const aiQadam = (b, n) => `<div class="qoi ai"><ol class="masl"><li>Tugmani bosib, topshiriqni nusxalang.</li><li>Telefoningizdagi AI ilovani (Claude, ChatGPT, Gemini) oching va joylang.</li><li>Ilovaning <b>ovozli suhbat</b> tugmasini yoqib, gaplashing.</li></ol><button class="tug2" data-b="${b}" data-n="${n}">Topshiriqni nusxalash</button><p class="izoh">AI ilovalar bepul rejimda ham ishlaydi, lekin cheklovi bor. Ular bu dasturdan alohida.</p></div>`;
const aiMatn = (dar, vazifa, sozlar) => `You are my friendly English speaking partner. My level is ${dar} and my native language is Uzbek. We are having a spoken conversation, so keep your turns short (1-3 sentences) and use simple words for my level.
Situation: ${vazifa}
${sozlar ? `Help me use these phrases: ${sozlar}\n` : ''}Rules: 1) Ask one question at a time and wait. 2) If I make a mistake, first answer naturally, then say "Better:" with the corrected sentence and explain the reason in Uzbek in one short sentence. 3) If I am stuck, give me two possible answers to choose from. 4) After 10 turns, stop and give me: my three most frequent mistakes, five useful words from our talk, and a mark from 1 to 10 for fluency. Start now.`;
async function nusxa(m) { try { await navigator.clipboard.writeText(m); xabar('Nusxalandi. Endi AI ilovaga joylang.'); } catch { prompt('Matnni nusxalang:', m); } }

/* ---------- gapirish qutisi: yozish yoki matnga aylantirish ---------- */
const gapirKutisi = id => `<div class="gq" data-gq="${id}"><div class="taymer">0:00</div>${Nutq.bor ? `<button class="mikb" data-g="matn">${ik('mik')}<span>Gapiring, xatoni topaman</span></button>` : ''}<button class="tug2" data-g="yoz">${ik('yozuv')}<span>Ovozimni yozib, eshitish</span></button><div class="gn"></div></div>`;
const solishtir = (m, id) => `<div class="gq" data-gq="sol" data-m="${h(m)}" data-id="${id}"><p class="sm"><b>${h(m)}</b></p><button class="tug2" data-g="yoz">${ik('yozuv')}<span>Yozish</span></button><div class="gn"></div></div>`;
const vaqtS = s => `${s / 60 | 0}:${ik2(s % 60 | 0)}`;
function gapSaqla(sek, soz) { const g = S.gap = S.gap || { sek: 0, r: [] }; g.sek += Math.round(sek); if (soz > 7 && sek > 9) { g.r.push([kunRaqam(), Math.round(soz / sek * 60)]); if (g.r.length > 60) g.r.shift(); } xp(sek > 45 ? 15 : 8); }
function tahlilHtml(t) {
  t.xatolar.forEach(x => { S.tur[x.tur] = (S.tur[x.tur] || 0) + 1; });
  return `${t.xatolar.length ? `<h3>${t.xatolar.length} ta xato topildi</h3><div class="xr">${t.xatolar.map(x => `<div><s>${h(x.a)}</s><b>${h(x.b)}</b><small>${boyoq(x.izoh)}</small></div>`).join('')}</div><div class="qoi mt"><small>Toʻgʻrilangan matn</small><p><b>${h(t.tuzatilgan)}</b></p>${ovozT(t.tuzatilgan)}</div>` : '<p class="yx">Koʻp uchraydigan xatolar topilmadi. Zoʻr!</p>'}<p class="izoh">Dastur eng koʻp uchraydigan xatolarni taniydi, hammasini emas.</p>`;
}
let gqT = 0;
async function gqBos(b) {
  const K = b.closest('.gq'), T = $('.taymer', K), N = $('.gn', K), id = K.dataset.gq, sp = $('span', b), t0 = Date.now(), sek = () => (Date.now() - +K.dataset.t0) / 1000;
  const boshla = () => { K.dataset.t0 = t0; clearInterval(gqT); gqT = setInterval(() => { if (!K.isConnected) return clearInterval(gqT); if (T) T.textContent = vaqtS(sek()); }, 300); b.classList.add('yoz'); };
  const tamom = () => { clearInterval(gqT); b.classList.remove('yoz'); };
  if (b.dataset.g === 'yoz') {
    if (Yozgich.m) { const s = sek(); tamom(); const u = await Yozgich.tugat(); sp.textContent = 'Qayta yozish'; N.innerHTML = `<audio controls src="${u}"></audio>${id === 'sol' ? `<button class="tug1 mt" data-g="juft">Diktor, keyin men</button>` : '<p class="izoh">Qayerda toʻxtab qoldingiz? Oʻsha soʻzni topib, yana gapiring.</p>'}`; if (id !== 'sol') { gapSaqla(s, 0); if (s > 15) bajar(id); } return; }
    if (Nutq.r) return; Ovoz.toxta(); try { await Yozgich.boshla(); } catch { return xabar('Mikrofonga ruxsat kerak'); } boshla(); sp.textContent = 'Toʻxtatish'; return;
  }
  if (b.dataset.g === 'juft') { const a = $('audio', K); if (await Ovoz.ayt(K.dataset.m, K.dataset.id)) { a.currentTime = 0; a.play(); } return; }
  if (Nutq.r) { K.dataset.tugat = 1; return Nutq.toxta(); }
  if (Yozgich.m) return; boshla(); sp.textContent = 'Tugatdim'; N.innerHTML = '<p class="jonli chap"></p>'; K.dataset.tugat = '';
  // telefonda tanish jimlikda o'zi to'xtaydi: foydalanuvchi «Tugatdim» demaguncha davom ettiramiz
  let matn = '', x = '', urin = 0;
  while (K.isConnected && !K.dataset.tugat && urin < 40) {
    const r = await Nutq.tingla(t => { const j = $('.jonli', N); if (j) j.textContent = (matn + ' ' + t).trim(); }, true); urin++;
    if (r.xato) { x = r.xato; if (r.xato !== 'no-speech' || !matn && urin > 2) break; } else matn = (matn + ' ' + r.matnlar[0]).replace(/\s+/g, ' ').trim();
  }
  if (!K.isConnected) return; const s = sek(); tamom(); sp.textContent = 'Yana gapirish';
  if (!matn) { N.innerHTML = `<p class="jonli">${Nutq.sabab(x || 'no-speech')}</p>`; return; }
  const t = ERKIN.tahlil(matn, s, FELLAR); gapSaqla(s, t.soz); if (t.soz >= 15) bajar(id);
  N.innerHTML = `<div class="stat uch3"><div><b>${t.soz}</b><span>soʻz</span></div><div><b>${t.tezlik || '—'}</b><span>soʻz/daqiqa</span></div><div><b>${t.xil}</b><span>xil soʻz</span></div></div><p class="jonli chap">${h(matn)}</p>${tahlilHtml(t)}`; saqla();
}

/* ---------- savol-javob ---------- */
function savolJavob(x) {
  const J = $('#sj'); if (!J) return; const id = qId(x.n); let i = 0, gapirdi = 0;
  const chiz = () => {
    const s = x.s[i]; J.innerHTML = `<div class="nuq2">${x.s.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('')}</div><div class="sjq"><div class="katov">${ovozT(s[0], id, 1)}</div><h2 lang="en">${h(s[0])}</h2><button class="kich" data-j="uz">Tarjimasi</button><p hidden>${h(s[1])}</p></div>
      ${Nutq.bor ? `<button class="mikb" data-j="mik">${ik('mik')}<span>Javob bering</span></button>` : ''}<div class="jn"></div><button class="tug2 mt" data-j="nam">Namuna javob</button><div class="jnam"></div><button class="tug1 mt" data-j="key">${i < x.s.length - 1 ? 'Keyingi savol' : 'Tugatish'}</button>`; Ovoz.ayt(s[0], id);
  };
  J.onclick = async e => {
    const b = e.target.closest('[data-j]'); if (!b) return; const s = x.s[i], a = b.dataset.j;
    if (a === 'uz') { b.hidden = true; b.nextElementSibling.hidden = false; }
    if (a === 'nam') { if (!Nutq.bor) gapirdi++; $('.jnam', J).innerHTML = `<div class="puf B"><b>${h(s[2])}</b><small>${h(s[3])}</small></div>`; Ovoz.ayt(s[2], id); }
    if (a === 'key') { Nutq.bekor(); if (++i < x.s.length) return chiz(); if (gapirdi) { (S.sj = S.sj || {})[x.n] = 1; xp(gapirdi * 4); bajar('sj'); } J.innerHTML = `<div class="yakun"><div class="yul katta">${gapirdi}/${x.s.length}</div><h2>${gapirdi ? 'Savollarga javob berdingiz' : 'Hali gapirmadingiz'}</h2><p>${gapirdi ? 'Ertaga shu savollarga boshqacha javob berib koʻring.' : 'Kamida bitta savolga ovoz chiqarib javob bering.'}</p><button class="tug1" data-j="bosh">Yana bir marta</button><a class="tug2" href="#/">Bugungi reja</a></div>`; }
    if (a === 'bosh') { i = 0; gapirdi = 0; chiz(); }
    if (a === 'mik') {
      if (Nutq.r) return Nutq.toxta(); b.classList.add('yoz'); $('span', b).textContent = 'Tinglayapman…'; const N = $('.jn', J), joy = i;
      const r = await Nutq.tingla(t => { N.innerHTML = `<p class="jonli chap">${h(t)}</p>`; }, true); if (!b.isConnected || joy !== i) return; b.classList.remove('yoz'); $('span', b).textContent = 'Yana javob berish';
      if (r.xato) { N.innerHTML = `<p class="jonli">${Nutq.sabab(r.xato)}</p>`; return; }
      gapirdi = Math.min(gapirdi + 1, i + 1); const t = ERKIN.tahlil(r.matnlar[0], 0, FELLAR); N.innerHTML = `<div class="puf B men"><b>${h(r.matnlar[0])}</b></div>${tahlilHtml(t)}${t.soz < 4 ? '<p class="izoh">Bir-ikki soʻz emas, toʻliq gap bilan javob bering.</p>' : ''}`; signal(!t.xatolar.length); saqla();
    }
  };
  chiz();
}

/* ---------- tugmalar ---------- */
const QT = { tez: (en, uz, id, v) => ({ k: 'tez', id, uz, togri: en, v }), ayt: (en, uz, id) => ({ k: 'gapir', id, uz, togri: en }) };
Object.assign(BOS, {
  ertangi() { const r = rejaHolat(); r.k = Math.min(r.k + 1, HAFTA * 7 - 1); r.b = {}; delete r.tugadi; saqla(); chizSahifa(); scrollTo(0, 0); },
  hajm(b) { S.soz.jadal = +b.dataset.n; if (S.reja) delete S.reja.tugadi; saqla(); chizSahifa(); },
  haftaga(b) { const w = +b.dataset.n; if (!confirm(`Reja ${w}-haftadan davom etsinmi? Natijalaringiz oʻchmaydi.`)) return; S.reja = { k: (w - 1) * 7, b: {} }; saqla(); location.hash = '#/'; },
  hsavol(b) { const x = KURS.hikoyalar[b.dataset.n - 1]; Seans.och({ nom: 'Hikoya', savollar: [...x.c.map(q => ({ ...Q.test(q), id: hId(x.n) })), ...aral(x.g.filter(g => { const n = g[0].split(' ').length; return n > 3 && n < 12; })).slice(0, 3).map((g, i) => i < 2 ? { k: 'eshit', id: hId(x.n), uz: g[1], togri: g[0] } : { k: 'tuz', id: hId(x.n), uz: g[1], togri: g[0].replace(/["“”]/g, '') })], tugadi: () => { (S.hik = S.hik || {})[x.n] = 1; } }); },
  hsoya(b) { const n = +b.dataset.n || 1, x = KURS.hikoyalar[n - 1]; if (!Nutq.bor) { location.hash = '#/hik/' + n; return xabar('Filmning «Ortidan takrorlang» qismidan foydalaning'); } Seans.och({ nom: 'Soya', savollar: x.g.map(g => QT.ayt(g[0], g[1], hId(n))), tugadi: () => bajar('hsoya') }); },
  taltest(b) { const t = KURS.talaffuz[b.dataset.n - 1]; Seans.och({ nom: 'Talaffuz', savollar: aral([...t.j, ...t.j]).slice(0, 12).map(j => { const i = Math.random() * 2 | 0; return { k: 'tanla', soz: j[i], id: tId(t.id), savol: null, sar: 'Qaysi soʻzni eshitdingiz?', em: '', v: j, t: i, izoh: `Eshitilgani: *${j[i]}*. Endi ikkalasini ketma-ket ayting.`, aytsin: 1, tur: 'soz' }; }), tugadi: f => { (S.tal = S.tal || {})[t.id] = Math.max(S.tal[t.id] || 0, f); bajar('tal'); } }); },
  talayt(b) { const t = KURS.talaffuz[b.dataset.n - 1]; if (!Nutq.bor) return xabar('Bu brauzer nutqni tanimaydi. Pastdagi yozib solishtirishdan foydalaning.'); Seans.och({ nom: 'Talaffuz', savollar: [...aral(t.j).slice(0, 4).flat().map(w => QT.ayt(w, 'Diktorga oʻxshatib ayting', tId(t.id))), ...t.g.map(g => QT.ayt(g[0], g[1], tId(t.id)))], tugadi: f => { (S.tal = S.tal || {})[t.id] = Math.max(S.tal[t.id] || 0, f); bajar('tal'); } }); },
  tezkor() { const o = otilgan(); Seans.och({ nom: 'Tezkor', savollar: aral(o.flatMap(d => [...d.s.map(s => QT.tez(s.en, s.uz, dId(d.n), s.v)), ...KURS.savollar[d.n - 1].s.map(s => QT.tez(s[2], s[3], qId(d.n)))])).filter(q => q.togri.split(' ').length < 10).slice(0, 10), tugadi: () => bajar('tezkor') }); },
  vazm(b) { const v = KURS.vaziyatlar[b.dataset.n - 1], g = v.g.filter(x => !/…/.test(x[0])); Seans.och({ nom: v.nom, savollar: [...g.map(x => ({ k: 'tuz', id: zId(v.id), uz: x[1], togri: x[0] })), ...g.map(x => QT.tez(x[0], x[1], zId(v.id)))], tugadi: () => bajar('vm') }); },
  vazai(b) { const v = KURS.vaziyatlar[b.dataset.n - 1]; (S.vaz = S.vaz || {})[v.id] = 1; bajar('vai'); nusxa(aiMatn(S.imt.B1 >= 80 ? 'B2' : KURS.darslar[(keyingiDars()?.n || 48) - 1].dar, v.ai, v.g.map(x => x[0]).join(' / '))); },
  ai(b) { const d = KURS.darslar[b.dataset.n - 1]; nusxa(aiMatn(d.dar, `Let's practise the topic "${d.en}" and this grammar: ${d.g.replace(/ʻ/g, "'")}.`, d.w.map(w => w[0]).join(', '))); }
});
$('#app').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) gqBos(b); });
$('#app').addEventListener('change', e => { if (e.target.id === 'tarj') $('.hmat').classList.toggle('tarjsiz', !e.target.checked); });

/* ---------- vaqt chizmalari (zamonlar) ---------- */
const CHIZ = { // n: nuqtalar, t: davomli to'lqin [dan, gacha], y: yoy [dan, gacha], m: yozuvlar [x, matn]
  8: { n: [40, 80, 120, 160, 200, 240], m: [[140, 'har kuni takrorlanadi']] }, 13: { t: [[130, 200]], m: [[165, 'aynan hozir davom etyapti']] }, 16: { n: [70], m: [[76, 'oʻtgan paytdagi holat']] }, 17: { n: [70], m: [[76, 'boʻldi va tugadi']] }, 18: { n: [50, 80, 110], m: [[84, 'went, saw, came']] }, 19: { n: [70], m: [[76, 'Did…? didnʼt']] },
  20: { y: [[165, 260]], n: [260], m: [[230, 'reja bor']] }, 21: { n: [260], m: [[245, 'vaʼda, bashorat']] }, 26: { t: [[40, 130]], n: [90], m: [[88, 'davom etayotganda voqea boʻldi']] }, 27: { n: [40, 85, 120], y: [[40, 165]], m: [[100, 'hayot davomida, vaqti aytilmaydi']] }, 28: { n: [60], y: [[60, 165]], m: [[110, 'natijasi hozirgacha bor']] },
  29: { n: [50], y: [[95, 165]], m: [[50, 'tugagan'], [170, 'hozirgacha']] }, 30: { t: [[60, 165]], m: [[112, 'beri davom etyapti']] }, 37: { n: [35, 60, 85, 110], m: [[78, 'avval doim, endi yoʻq']] }, 41: { n: [50, 115], m: [[50, 'had + V3'], [128, 'keyin V2']] }, 45: { t: [[215, 270]], n: [290], m: [[232, 'ichida boʻlaman'], [296, 'tugagan']] }
};
function chizma(n) {
  const c = CHIZ[n]; if (!c) return '';
  const tol = ([a, b]) => { let p = `M${a} 46`; for (let x = a, i = 0; x < b; x += 10, i++) p += ` q5 ${i % 2 ? 11 : -11} 10 0`; return `<path class="to" d="${p}"/>`; };
  return `<svg class="chizma" viewBox="0 0 320 88" role="img" aria-label="Vaqt chizigʻi"><path class="oq" d="M12 46H306m-8-6 8 6-8 6"/><path class="hz" d="M165 28v36"/><text x="165" y="20" class="hzt">hozir</text><text x="14" y="20" class="ch" style="text-anchor:start">oʻtmish</text><text x="306" y="20" class="ch" style="text-anchor:end">kelajak</text>${(c.y || []).map(([a, b]) => `<path class="yo" d="M${a} 46Q${(a + b) / 2} 14 ${b} 46"/>`).join('')}${(c.t || []).map(tol).join('')}${(c.n || []).map(x => `<circle cx="${x}" cy="46" r="7"/>`).join('')}${c.m.map(([x, m]) => `<text x="${Math.min(Math.max(x, m.length * 3.4 + 4), 316 - m.length * 3.4)}" y="80">${m}</text>`).join('')}</svg>`;
}

/* ---------- ishga tushirish ---------- */
tema();
fetch(`data/kurs.json?v=${VER}`).then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(k => { KURS = k; lugatTuz(); chizSahifa(); }).catch(e => { console.error(e); $('#app').innerHTML = '<div class="bosh0"><h1>Darslar yuklanmadi</h1><p>Internetni tekshirib, qayta urinib koʻring.</p><button class="tug1" onclick="location.reload()">Qayta yuklash</button></div>'; });
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.search.includes('sw'))) navigator.serviceWorker.register('sw.js').catch(() => { });
navigator.storage?.persist?.();
