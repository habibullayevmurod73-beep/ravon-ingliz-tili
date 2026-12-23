/* IELTS bo'limi: qo'llanma, strategiya darslari, sinov testlari, Writing, Speaking, iboralar, ball hisoblash */
'use strict';
let IELTS = null;
const IE = {
  p: null,
  yukla() { return this.p = this.p || fetch(`data/ielts.json?v=${VER}`).then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(j => { IELTS = j; return j; }).catch(e => { this.p = null; throw e; }); },
  hol() {
    const s = S.ielts = S.ielts || {}; for (const k of ['d', 't', 'y', 'g', 'r']) s[k] = s[k] || {}; for (const k of ['yb', 'gb']) s[k] = s[k] || [];
    if (s.v !== 2) { s.v = 2; if (s.t['3R']) { s.t.GR = s.t['3R']; delete s.t['3R']; } if (s.q?.k === '3R') s.q.k = 'GR'; } // General Training avval «3R» edi
    return s;
  },
  /** Bo'lim bo'yicha eng yaxshi sinov bali: hamma testlardan */
  eng(x) { return Math.max(0, ...Object.entries(this.hol().t).filter(([k]) => k[1] === x).map(([, t]) => t.b || 0)); },
  BOL: { umumiy: ['Imtihon haqida', 'test'], listening: ['Listening', 'ovoz'], reading: ['Reading', 'matn'], writing: ['Writing', 'yozuv'], speaking: ['Speaking', 'mik'] },
  TUR: { fill: ['Boʻsh joyni toʻldirish', { L: 7, R: 15 }], short: ['Qisqa javob', { L: 7, R: 15 }], box: ['Roʻyxatdan toʻldirish', { R: 15 }], mc: ['Variantli savollar', { L: 8, R: 16 }], two: ['Ikki javob tanlash', { L: 8, R: 16 }], map: ['Xarita', { L: 9 }], match: ['Moslashtirish', { L: 10, R: 14 }], info: ['Xatboshini topish', { R: 14 }], head: ['Sarlavha topish', { R: 13 }], tf: ['TRUE / FALSE / NOT GIVEN', { R: 12 }], yn: ['YES / NO / NOT GIVEN', { R: 12 }] },
  // 40 tadan to'g'ri javob → ball (oʻrtacha, variantga qarab 1–2 savolga siljiydi)
  JAD: { L: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [7, 3.5], [4, 3]], R: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [7, 3.5], [4, 3]], G: [[40, 9], [39, 8.5], [38, 8], [36, 7.5], [34, 7], [32, 6.5], [30, 6], [27, 5.5], [23, 5], [19, 4.5], [15, 4], [12, 3.5], [9, 3]] },
  ball(t, n) { return (this.JAD[t].find(x => n >= x[0]) || [0, n ? 2.5 : 0])[1]; },
  umumiy(b) { return Math.floor(b.reduce((a, x) => a + x, 0) / b.length * 2 + .5) / 2; },
  b(x) { return Number.isInteger(x) ? x + '.0' : String(x); }
};
const izR = s => boyoq(s).replace(/~~(.+?)~~/g, '<s>$1</s>');
const ieSah = f => (...a) => { if (IELTS) return f(...a); IE.yukla().then(() => /^#\/ielts/.test(location.hash) && chizSahifa()).catch(() => { const e = $('.yukl'); if (e) e.innerHTML = '<p>IELTS maʼlumotini ochib boʻlmadi. Internetni tekshirib, qayta oching.</p><a class="tug1" href="#/ielts" data-b="qaytay">Qayta urinish</a>'; }); return `${orqa('#/', 'Darslar')}<div class="bosh0 yukl"><p>IELTS boʻlimi ochilmoqda…</p></div>`; };

/* ---------- chizmalar ---------- */
const RANG6 = i => `var(--g${i % 6 + 1})`;
/* Listening xaritalari uchun: H – harfli belgi, T – yozuv, b – bino, d – daraxt */
const XB = (() => { const H = (x, y, t) => `<circle cx="${x}" cy="${y}" r="11" class="hd"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" class="ht">${t}</text>`, T = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" class="xt">${t}</text>`, b = (x, y, w, q) => `<rect x="${x}" y="${y}" width="${w}" height="${q}" class="bino" rx="2"/>`, d = (x, y) => `<g class="dar"><circle cx="${x}" cy="${y}" r="7"/><path d="M${x} ${y + 7}v5"/></g>`; return { H, T, b, d, sh: (x, y) => `<path d="M${x} ${y + 16}V${y}M${x - 5} ${y + 7}L${x} ${y}L${x + 5} ${y + 7}" class="shm"/>${T(x, y + 28, 'N')}` }; })();
const GRAF = {
  chiziq(d) {
    const W = 340, H = 220, L = 30, T = 12, B = 24, R = 82, n = d.x.length, X = i => L + i * (W - L - R) / (n - 1), Y = v => T + (1 - v / d.max) * (H - T - B);
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${h(d.y)}">${[0, 25, 50, 75, 100].map(v => `<path class="tor" d="M${L} ${Y(v)}H${W - R}"/><text class="oq" x="${L - 5}" y="${Y(v) + 3.5}" text-anchor="end">${v}</text>`).join('')}${d.x.map((x, i) => `<text class="oq" x="${X(i)}" y="${H - 8}" text-anchor="middle">${x}</text>`).join('')}
      ${d.q.map(([nom, v], k) => `<path d="M${v.map((a, i) => `${X(i).toFixed(1)} ${Y(a).toFixed(1)}`).join('L')}" fill="none" style="stroke:${RANG6(k)}" stroke-width="2.5" stroke-linejoin="round"/>${v.map((a, i) => `<circle cx="${X(i)}" cy="${Y(a)}" r="4" style="fill:${RANG6(k)}" class="nuq"><title>${nom}, ${d.x[i]}: ${a}${d.birlik}</title></circle>`).join('')}<text x="${W - R + 8}" y="${Y(v.at(-1)) + 4}" class="nomi">${nom}</text>`).join('')}</svg>`;
  },
  ustun(d) {
    const W = 340, H = 220, L = 28, T = 16, B = 24, n = d.x.length, g = (W - L) / n, e = 20, Y = v => T + (1 - v / d.max) * (H - T - B), y0 = Y(0);
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${h(d.y)}">${[0, 10, 20, 30, 40, 50].map(v => `<path class="tor" d="M${L} ${Y(v)}H${W}"/><text class="oq" x="${L - 5}" y="${Y(v) + 3.5}" text-anchor="end">${v}</text>`).join('')}
      ${d.x.map((x, i) => `<text class="oq" x="${L + g * (i + .5)}" y="${H - 8}" text-anchor="middle">${x}</text>${d.q.map(([nom, v], k) => { const a = L + g * (i + .5) + (k ? 1 : -e - 1), y = Y(v[i]); return `<path d="M${a} ${y0}V${y + 4}q0-4 4-4h${e - 8}q4 0 4 4V${y0}Z" style="fill:${RANG6(k)}"><title>${x}, ${nom}: ${v[i]}${d.birlik}</title></path><text class="qiy" x="${a + e / 2}" y="${y - 4}" text-anchor="middle">${v[i]}</text>`; }).join('')}`).join('')}</svg>${this.afsona(d.q.map(q => q[0]))}`;
  },
  doira(d) {
    const chiz = ([nom, q]) => { let a = -Math.PI / 2; const P = (r, t) => `${(80 + r * Math.cos(t)).toFixed(1)} ${(80 + r * Math.sin(t)).toFixed(1)}`; return `<figure><svg viewBox="0 0 160 160" role="img" aria-label="${nom}">${q.map(([n, v], k) => { const b = a + v / 100 * 2 * Math.PI, m = (a + b) / 2, s = `<path d="M80 80L${P(74, a)}A74 74 0 ${v > 50 ? 1 : 0} 1 ${P(74, b)}Z" class="tilim" style="fill:${RANG6(k)}"><title>${n}: ${v}%</title></path><text class="tb" x="${(80 + 52 * Math.cos(m)).toFixed(1)}" y="${(80 + 52 * Math.sin(m) + 4).toFixed(1)}" text-anchor="middle">${v}</text>`; a = b; return s; }).join('')}</svg><figcaption>${nom}, %</figcaption></figure>`; };
    return `<div class="doiralar">${d.q.map(chiz).join('')}</div>${this.afsona(d.q[0][1].map(x => x[0]))}`;
  },
  afsona(N) { return `<div class="afs">${N.map((n, i) => `<span><i style="background:${RANG6(i)}"></i>${n}</span>`).join('')}</div>`; },
  jadval(d) { return `<div class="jad"><table><thead><tr>${d.bosh.map(x => `<th>${h(x)}</th>`).join('')}</tr></thead><tbody>${d.q.map(r => `<tr>${r.map((x, i) => i ? `<td>${h(x)}</td>` : `<th>${h(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`; },
  jarayon(d) { return `<ol class="jara">${d.q.map(x => `<li>${h(x)}</li>`).join('')}</ol>`; },
  xarita() {
    const dar = (x, y) => `<g class="dar"><circle cx="${x}" cy="${y}" r="7"/><path d="M${x} ${y + 7}v5"/></g>`, uy = (x, y) => `<path class="uy" d="M${x} ${y}h14v12h-14zM${x - 2} ${y}l9-7 9 7z"/>`, T = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" class="xt">${t}</text>`;
    const asos = `<rect width="320" height="200" class="yer"/><path d="M0 158Q80 150 160 158T320 156V200H0Z" class="suv"/><path d="M0 82H320" class="yol2"/>${T(284, 78, 'Main road')}${T(284, 190, 'Sea')}<path d="M190 157Q250 146 318 154" class="qum"/>${T(296, 144, 'Beach')}${[130, 152, 174].map(x => uy(x, 58)).join('')}${T(160, 45, 'Houses')}`;
    const k = (x, y, w, b, t) => `<rect x="${x}" y="${y}" width="${w}" height="${b}" class="bino" rx="2"/>${T(x + w / 2, y + b / 2 + 3.5, t)}`;
    const s = (nom, ich) => `<figure><svg viewBox="0 0 320 200" role="img" aria-label="Westbay, ${nom}">${asos}${ich}<g class="kom"><path d="M304 30V12M304 12l-4 6M304 12l4 6"/><text x="304" y="42" text-anchor="middle">N</text></g></svg><figcaption>${nom}</figcaption></figure>`;
    return `<div class="xar2">${s('1995', `<path d="M14 18h84v46H14z" class="dala"/>${T(56, 45, 'Farmland')}${T(230, 58, 'Field')}${k(40, 138, 66, 18, 'Fishing port')}${k(40, 104, 66, 18, 'Fish market')}${[210, 232, 254, 276].map(x => dar(x, 108)).join('')}${T(243, 132, 'Wood')}`)}${s('Today', `<path d="M14 18h84v46H14z" class="golf"/>${T(56, 45, 'Golf course')}${k(206, 48, 52, 18, 'Car park')}${k(40, 138, 66, 18, 'Marina')}${k(40, 104, 66, 18, 'Restaurants')}${k(214, 104, 60, 20, 'Hotel')}`)}</div>`;
  },
  muzey() {
    const { H, T, b, d } = XB;
    return `<svg viewBox="0 0 340 330" class="muz" role="img" aria-label="Muzey xaritasi"><rect width="340" height="330" class="yer"/>
      <rect x="10" y="150" width="320" height="28" class="plat"/>${T(108, 168, 'Platform')}<path d="M0 118H340M0 130H340" class="rels"/>${T(300, 112, 'Tracks')}<rect x="160" y="96" width="20" height="58" class="kop"/>${T(204, 146, 'Bridge')}
      <circle cx="32" cy="164" r="20" class="bino"/>${H(32, 164, 'C')}${b(196, 182, 52, 40)}${H(222, 202, 'D')}${b(276, 182, 54, 40)}${H(303, 202, 'E')}
      ${b(120, 182, 72, 118)}${T(156, 200, 'Entrance')}${T(156, 212, 'hall')}${b(82, 262, 38, 38)}${H(101, 281, 'A')}${b(192, 262, 38, 38)}${H(211, 281, 'B')}<path d="M156 322V304M156 304l-5 7M156 304l5 7" class="kir"/>${T(206, 320, 'Main entrance')}
      ${b(118, 40, 104, 46)}${H(170, 63, 'G')}${d(86, 66)}${d(100, 84)}${d(82, 90)}<path d="M12 42h52v46H12z" class="dala"/>${H(38, 65, 'F')}${b(268, 40, 58, 46)}${H(297, 63, 'H')}</svg>`;
  },
  bog() {
    const { H, T, b, d, sh } = XB;
    return `<svg viewBox="0 0 340 330" class="muz" role="img" aria-label="Bogʻ xaritasi"><rect width="340" height="330" class="yer"/>
      <path d="M8 8h112q6 40-22 62t-90 22z" class="golf"/>${[[22, 30], [40, 18], [100, 24], [24, 56], [100, 50], [42, 74], [76, 78]].map(p => d(...p)).join('')}${T(74, 26, 'Wood')}${H(70, 50, 'E')}
      <path d="M248 168Q292 177 340 158" class="daryo"/>${T(312, 188, 'River')}<ellipse cx="170" cy="165" rx="92" ry="66" class="yolk"/><ellipse cx="170" cy="165" rx="78" ry="52" class="suv"/>${T(170, 205, 'Lake')}<ellipse cx="170" cy="160" rx="24" ry="19" class="yer"/><rect x="88" y="156" width="59" height="8" class="kop"/>${H(170, 160, 'D')}
      ${H(66, 165, 'C')}${b(146, 66, 48, 30)}${H(170, 81, 'F')}${b(250, 148, 30, 34)}${H(265, 165, 'G')}${b(262, 32, 60, 44)}${H(292, 54, 'H')}
      ${b(126, 252, 88, 28)}${T(170, 270, 'Visitor centre')}<path d="M170 252V232" class="yolk"/><rect x="58" y="292" width="156" height="28" class="plat"/>${T(136, 310, 'Car park')}${b(56, 252, 40, 28)}${H(76, 266, 'A')}${b(246, 252, 44, 28)}${H(268, 266, 'B')}${sh(322, 272)}</svg>`;
  },
  kampus() {
    const { H, T, b, d, sh } = XB;
    return `<svg viewBox="0 0 340 330" class="muz" role="img" aria-label="Universitet xaritasi"><rect width="340" height="330" class="yer"/>
      <rect x="0" y="153" width="122" height="24" class="plat"/>${T(80, 169, 'Path')}<path d="M10 140v50" class="kir"/>${T(34, 146, 'Main gate')}<rect x="122" y="115" width="104" height="100" class="plat"/><circle cx="174" cy="160" r="13" class="suv"/><circle cx="174" cy="160" r="4" class="kop"/>${T(174, 186, 'Fountain')}${T(174, 206, 'Central square')}
      ${b(56, 92, 56, 42)}${H(84, 113, 'B')}${b(56, 196, 56, 42)}${H(84, 217, 'A')}${b(136, 56, 76, 48)}${H(174, 80, 'C')}${b(136, 226, 76, 46)}${H(174, 249, 'F')}${b(238, 112, 46, 106)}${H(261, 165, 'E')}
      <rect x="226" y="12" width="40" height="52" class="kort"/><path d="M226 38h40M246 12v52" class="kortc"/>${T(246, 78, 'Tennis courts')}${b(280, 14, 48, 48)}${H(304, 38, 'D')}
      <ellipse cx="34" cy="292" rx="30" ry="24" class="suv"/>${T(34, 296, 'Lake')}${b(68, 274, 40, 34)}${H(88, 291, 'H')}<rect x="226" y="276" width="46" height="38" class="plat"/>${T(249, 299, 'Car park')}${b(284, 274, 44, 40)}${H(306, 294, 'G')}${d(28, 90)}${d(28, 226)}${d(122, 300)}${d(304, 236)}${d(20, 40)}${sh(60, 16)}</svg>`;
  },
  och(d) {
    if (d.tur === 'xarita' || d.tur === 'jarayon' || d.tur === 'jadval') return this[d.tur](d);
    const r = d.tur === 'doira' ? { bosh: ['', ...d.q.map(q => q[0])], q: d.q[0][1].map((x, i) => [x[0], ...d.q.map(q => q[1][i][1] + '%')]) } : { bosh: ['', ...d.x], q: d.q.map(([n, v]) => [n, ...v.map(a => a + '%')]) };
    return `${d.y ? `<small class="oqn">${h(d.y)}</small>` : ''}${this[d.tur](d)}<details class="jdet"><summary>Jadval koʻrinishida</summary>${this.jadval(r)}</details>`;
  }
};

/* ---------- sahifalar ---------- */
const ieDars = n => IELTS.darslar[n - 1];
const REJA12 = [
  ['Imtihonni tanish', ['d', 1, 2, 3, 5], ['s', 1]], ['Listening asoslari', ['d', 6, 7], ['s', 2]], ['Reading asoslari', ['d', 11, 12], ['s', 3]], ['Birinchi sinov', ['t', '1L', '1R'], ['s', 4]],
  ['Writing Task 1', ['d', 17, 18, 19, 20], ['y', 1, 2]], ['Speaking asoslari', ['d', 24, 25, 28], ['g', 1, 2], ['t', '2L', '2R']], ['Listening: qiyin turlar', ['d', 8, 9, 10], ['s', 5]], ['Reading: qiyin turlar', ['d', 13, 14, 15, 16], ['s', 6], ['t', '3L', '3R']],
  ['Writing Task 2', ['d', 21, 22, 23], ['y', 10, 11, 23]], ['Speaking: 2- va 3-qism', ['d', 26, 27], ['g', 3, 4, 9], ['t', '4L', '4R']], ['Yozish va gapirish mashqi', ['y', 3, 12, 24, 25], ['g', 5, 6, 10], ['s', 7, 9], ['t', '5L', '5R']], ['Yakuniy sinov', ['t', '6L', '6R'], ['g', 7, 12], ['d', 4]]];
const iePunkt = (k, x) => { const s = IE.hol(); return k === 'd' ? [`#/ielts/dars/${x}`, ieDars(x).nom, s.d[x]] : k === 's' ? [`#/ielts/soz/${x}`, `Iboralar: ${IELTS.soz[x - 1].uz}`, s.r['s' + x]] : k === 't' ? [`#/ielts/test/${x}`, `${x[0]}-test · ${x[1] === 'L' ? 'Listening' : 'Reading'}`, s.t[x]] : k === 'y' ? [`#/ielts/yozish/${x}`, `Writing: ${IELTS.yozish[x - 1].nom}`, s.y[x]?.t] : [`#/ielts/gap/${x}`, `Speaking: ${IELTS.gapirish[x - 1].uz}`, s.g[x]]; };
const ieNat = k => { const t = IE.hol().t[k]; return t ? `<em class="foiz">${IE.b(t.b)}</em>` : ''; };
const ieQ = (href, i, b, sm, o = '') => `<a class="qator" href="${href}">${ik(i)}<div><b>${b}</b><small>${sm}</small></div>${o}${ik('ong')}</a>`;
const IES = {
  '': () => {
    const s = IE.hol(), o = Object.values(IE.BOL), nd = IELTS.darslar.filter(d => s.d[d.id]).length, L = IE.eng('L'), R = IE.eng('R'), W = IB.um('yb'), G = IB.um('gb');
    return `${orqa('#/', 'Darslar')}<h1 class="sar">IELTS tayyorgarlik</h1><p class="izoh">Imtihon tuzilishi, har bir savol turi uchun strategiya, vaqtli sinov testlari, Writing va Speaking uchun ball.</p>
      <div class="ibal"><div><small>Listening</small><b>${L ? IE.b(L) : '—'}</b></div><div><small>Reading</small><b>${R ? IE.b(R) : '—'}</b></div><div><small>Writing</small><b>${W ? IE.b(W) : '—'}</b></div><div><small>Speaking</small><b>${G ? IE.b(G) : '—'}</b></div></div>${L && R && W && G ? `<div class="ibum"><small>Umumiy taxminiy ball</small><b>${IE.b(IE.umumiy([L, R, W, G]))}</b></div>` : '<p class="izoh">Har boʻlimdan bittadan sinov topshirsangiz, umumiy ball chiqadi.</p>'}
      ${ieQ('#/ielts/reja', 'yol', '12 haftalik reja', 'Nimani qaysi tartibda qilish')}
      <section><h3>Qoʻllanma va strategiya · ${nd}/${IELTS.darslar.length}</h3>${Object.entries(IE.BOL).map(([k, v]) => { const d = IELTS.darslar.filter(x => x.bol === k); return ieQ(`#/ielts/bolim/${k}`, v[1], v[0], `${d.length} dars`, `<em class="foiz">${d.filter(x => s.d[x.id]).length}/${d.length}</em>`); }).join('')}</section>
      <section><h3>Sinov testlari</h3><p class="izoh">Testlarni shoshilmay ishlating: har biri bir marta yangi boʻladi. Har testdan keyin tahlilini oʻqing.</p>${IELTS.testlar.map((_, i) => i + 1).map(t => ieQ(`#/ielts/test/${t}L`, 'ovoz', `${t}-test · Listening`, '40 savol, ~28 daqiqa', ieNat(t + 'L')) + ieQ(`#/ielts/test/${t}R`, 'matn', `${t}-test · Academic Reading`, '40 savol, 60 daqiqa', ieNat(t + 'R'))).join('')}${ieQ('#/ielts/test/GR', 'matn', 'General Training Reading', '40 savol, 60 daqiqa', ieNat('GR'))}</section>
      <section><h3>Yozish va gapirish</h3>${ieQ('#/ielts/yozish', 'yozuv', 'Writing topshiriqlari', `${IELTS.yozish.length} ta topshiriq: taymer, ball, xatolar, namuna`)}${ieQ('#/ielts/gap', 'mik', 'Speaking toʻplamlari', `${IELTS.gapirish.length} ta toʻliq suhbat, oxirida ball chiqadi`)}</section>
      <section><h3>Yordamchi</h3>${ieQ('#/ielts/soz', 'soz', 'IELTS iboralari', `${IELTS.soz.reduce((a, x) => a + x.w.length, 0)} ta ibora, 10 mavzu`)}${ieQ('#/ielts/ball', 'test', 'Ball hisoblagich', 'Toʻgʻri javoblardan umumiy ballgacha')}</section>
      <p class="izoh mt">Bu mustaqil tayyorgarlik boʻlimi. U British Council, IDP yoki Cambridge bilan bogʻliq emas. Testlar shu dastur uchun yozilgan, ball taxminiy. Rasmiy namuna testlar: <a class="hav" href="https://ielts.org/take-a-test/preparation-resources" target="_blank" rel="noopener">ielts.org</a></p>`;
  },
  bolim: k => { const B = IE.BOL[k]; if (!B) return bosh404(); const s = IE.hol(); return `${orqa('#/ielts', 'IELTS')}<h1 class="sar">${B[0]}</h1>${IELTS.darslar.filter(d => d.bol === k).map(d => ieQ(`#/ielts/dars/${d.id}`, s.d[d.id] ? 'ok' : B[1], h(d.nom), h(d.iz))).join('')}`; },
  dars: n => {
    const d = ieDars(n); if (!d) return bosh404(); let H = '', J = null, ro = null; const id = 'ix' + ik2(d.id), yop = () => { if (J) { H += GRAF.jadval({ bosh: J[0], q: J.slice(1) }).replace(/<(t[hd])>([^<]*)/g, (m, t, x) => `<${t}>${izR(x.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"'))}`); J = null; } if (ro) { H += `</${ro}>`; ro = null; } };
    for (const [k, a, b] of d.b) {
      if (k === 'j') { if (ro) yop(); (J = J || []).push(a); continue; } if (J) yop();
      const r = k === '-' ? 'ul' : k === '+' ? 'ol' : null; if (ro !== r) { if (ro) H += `</${ro}>`; if (r) H += `<${r} class="masl">`; ro = r; }
      H += r ? `<li>${izR(a)}</li>` : k === 'p' ? `<p>${izR(a)}</p>` : k === 'h' ? `<h3>${izR(a)}</h3>` : k === '!' ? `<div class="ogoh">${izR(a)}</div>` : `<div class="mis" data-ayt="${h(a)}" data-id="${id}"><div><b>${h(a)}</b><small>${h(b)}</small></div>${ik('ovoz')}</div>`;
    } yop();
    return `${orqa('#/ielts/bolim/' + d.bol, IE.BOL[d.bol][0])}<h1 class="sar">${h(d.nom)}</h1><p class="izoh">${h(d.iz)}</p><div class="qoi idars">${H}</div><div class="past"><button class="tug1" data-b="iedars" data-n="${d.id}">${d.q.length ? `Tekshirib koʻrish (${d.q.length} savol)` : 'Oʻqib chiqdim'}</button></div>
      <div class="nav2">${n > 1 ? `<a href="#/ielts/dars/${n - 1}">${ik('orqa')} Oldingisi</a>` : '<i></i>'}${n < IELTS.darslar.length ? `<a href="#/ielts/dars/${+n + 1}">Keyingisi ${ik('ong')}</a>` : ''}</div>`;
  },
  reja: () => `${orqa('#/ielts', 'IELTS')}<h1 class="sar">12 haftalik reja</h1><p class="izoh">Kuniga 1,5–2 soat. Boshlashdan oldin asosiy kursning kamida 40-darsiga (B1–B2) yetgan boʻlsangiz yaxshi. Bajarganingiz oʻzi belgilanadi.</p>${REJA12.map(([nom, ...q], i) => { const P = q.flatMap(([k, ...x]) => x.map(y => iePunkt(k, y))), t = P.filter(p => p[2]).length; return `<details class="hafta" ${t < P.length && !REJA12.slice(0, i).some(([, ...z]) => z.flatMap(([k, ...x]) => x.map(y => iePunkt(k, y))).some(p => !p[2])) ? 'open' : ''}><summary><b>${i + 1}-hafta</b><span>${nom}</span><small>${t}/${P.length}</small></summary>${P.map(p => `<a class="qator" href="${p[0]}">${ik(p[2] ? 'ok' : 'ong')}<div><b>${h(p[1])}</b></div></a>`).join('')}</details>`; }).join('')}`,
  ball: () => { const o = (t, id, q) => `<label>${t}<select id="${id}">${Array.from({ length: 17 }, (_, i) => 9 - i / 2).map(b => `<option ${b === (IB.um(q) || 6) ? 'selected' : ''}>${IE.b(b)}</option>`).join('')}</select></label>`, s = (t, id) => `<label>${t}<input id="${id}" type="number" inputmode="numeric" min="0" max="40" value="26"></label>`; setTimeout(ieBall); return `${orqa('#/ielts', 'IELTS')}<h1 class="sar">Ball hisoblagich</h1><p class="izoh">Listening va Reading uchun 40 tadan nechta toʻgʻri javob berganingizni yozing.</p><div class="soz ballf"><label>Turi<select id="ib-t"><option value="R">Academic</option><option value="G">General Training</option></select></label>${s('Listening, toʻgʻri javob', 'ib-l')}${s('Reading, toʻgʻri javob', 'ib-r')}${o('Writing ball', 'ib-w', 'yb')}${o('Speaking ball', 'ib-s', 'gb')}</div><div class="ibnat" aria-live="polite"></div><p class="izoh">Toʻgʻri javobdan ballga oʻtkazish oʻrtacha jadval boʻyicha. Haqiqiy imtihonda chegara 1–2 savolga farq qilishi mumkin.</p>`; },
  soz: n => {
    if (!n) return `${orqa('#/ielts', 'IELTS')}<h1 class="sar">IELTS iboralari</h1><p class="izoh">Writing va Speaking uchun tayyor soʻz birikmalari, har biri misol bilan.</p>${IELTS.soz.map(s => ieQ(`#/ielts/soz/${s.id}`, IE.hol().r['s' + s.id] ? 'ok' : 'soz', h(s.uz), `${h(s.en)} · ${s.w.length} ta`)).join('')}`;
    const s = IELTS.soz[n - 1]; if (!s) return bosh404(); const id = 'iw' + ik2(s.id);
    return `${orqa('#/ielts/soz', 'Iboralar')}<h1 class="sar">${h(s.uz)}</h1><p class="izoh">${h(s.en)}</p><div class="sozr ibor">${s.w.map(w => `<div data-ayt="${h(w[0])}" data-id="${id}"><div><b>${h(w[0])}</b><span>${h(w[1])}</span><small lang="en">${h(w[2])}</small></div>${ovozT(w[2], id)}</div>`).join('')}</div><div class="past"><button class="tug1" data-b="iesoz" data-n="${s.id}">Mashq qilish</button></div>`;
  },
  test: (k, rej) => ieTest(k, rej),
  yozish: n => {
    const s = IE.hol(); if (!n) return `${orqa('#/ielts', 'IELTS')}<h1 class="sar">Writing topshiriqlari</h1><p class="izoh">Academic: Task 1 (grafik) + Task 2. General: Task 1 (xat) + Task 2.</p>${[['ac', 'Task 1 · Academic'], ['gt', 'Task 1 · General (xat)'], ['t2', 'Task 2 · insho']].map(([t, b]) => `<section><h3>${b}</h3>${IELTS.yozish.filter(y => y.t === t).map(y => ieQ(`#/ielts/yozish/${y.id}`, s.y[y.id]?.t ? 'ok' : 'yozuv', h(y.nom), ({ chiziq: 'Chiziqli grafik', ustun: 'Ustunli diagramma', doira: 'Doiraviy diagramma', jadval: 'Jadval', jarayon: 'Jarayon', xarita: 'Xarita', xat: 'Xat', fikr: 'Ikki fikr + oʻz fikringiz', rozi: 'Rozimisiz?', muammo: 'Muammo va yechim', foyda: 'Afzallik va kamchilik', ikki: 'Ikki savol' })[y.tur] + (y.n.length ? ' · namuna bor' : ''), s.y[y.id]?.b ? `<em class="foiz">${IE.b(s.y[y.id].b)}</em>` : '')).join('')}</section>`).join('')}`;
    const y = IELTS.yozish[n - 1]; if (!y) return bosh404(); const t2 = y.t === 't2', mn = t2 ? 250 : 150, saq = s.y[y.id]?.m || ''; setTimeout(() => ieYoz(y));
    return `${orqa('#/ielts/yozish', 'Writing')}<h1 class="sar">${h(y.nom)}</h1><p class="izoh">${t2 ? 'Task 2 · 40 daqiqa' : 'Task 1 · 20 daqiqa'} · kamida ${mn} soʻz</p>
      <div class="qoi vaz2" lang="en">${y.i.map(x => `<p>${h(x)}</p>`).join('')}${y.b ? `<ul class="masl">${y.b.map(x => `<li>${h(x)}</li>`).join('')}</ul>` : ''}${y.s ? `<p>${h(y.s)}</p>` : ''}<p>Write at least ${mn} words.</p></div>${y.d ? `<div class="graf">${GRAF.och(y.d)}</div>` : ''}${y.r ? `<div class="ogoh">${boyoq(y.r)}</div>` : ''}
      <div class="yozp"><button class="tug2" data-iy="vaqt">${ik('play')}<span>Taymerni boshlash</span></button><b class="iyv">${t2 ? '40:00' : '20:00'}</b><b class="iys">0 / ${mn}</b></div><textarea class="maydon insho" lang="en" spellcheck="false" autocapitalize="sentences" placeholder="Shu yerga inglizcha yozing" aria-label="Javob matni">${h(saq)}</textarea>
      <button class="tug1 mt" data-iy="tek">Tekshirish va ball olish</button><div class="iyn"></div>${y.n.length ? `<details class="nam"><summary>Namuna javob</summary><p class="izoh">Avval oʻzingiz yozing, keyin solishtiring. Koʻchirib yodlamang: tuzilishi va iboralariga qarang.</p><div lang="en">${y.n.map(x => `<p>${bosma(x)}</p>`).join('')}</div></details>` : '<p class="izoh mt">Bu topshiriqda namuna yoʻq: oʻzingiz yozib, «Tekshirish va ball olish»ni bosing.</p>'}`;
  },
  gap: (n, sim) => {
    const s = IE.hol(); if (!n) return `${orqa('#/ielts', 'IELTS')}<h1 class="sar">Speaking toʻplamlari</h1><p class="izoh">Har birida uch qism bor. Avval savollarni alohida mashq qiling, keyin «Imtihon kabi» rejimida toʻxtamay oʻting: oxirida ball chiqadi.</p>${IELTS.gapirish.map(g => ieQ(`#/ielts/gap/${g.id}`, s.g[g.id] ? 'ok' : 'mik', h(g.uz), h(g.en) + (g.n2.length ? ' · namuna bor' : ''), IB.tarix('gb', g.id).length ? `<em class="foiz">${IE.b(IB.tarix('gb', g.id).at(-1))}</em>` : '')).join('')}`;
    const g = IELTS.gapirish[n - 1]; if (!g) return bosh404(); const id = 'is' + ik2(g.id); if (sim) { setTimeout(() => ieSim(g)); return `${orqa('#/ielts/gap/' + n, 'Chiqish')}<div id="sim"></div>`; }
    const sq = (q, nam) => `<div class="isq"><div class="iss">${ovozT(q, id)}<p lang="en">${bosma(q)}</p></div>${nam ? `<details class="nam"><summary>Namuna javob</summary><p lang="en">${bosma(nam)}</p>${ovozT(nam, id)}</details>` : ''}</div>`;
    return `${orqa('#/ielts/gap', 'Speaking')}<h1 class="sar" lang="en">${h(g.en)}</h1><p class="izoh">${h(g.uz)}</p><a class="tug1" href="#/ielts/gap/${n}/sim">${ik('play')} Imtihon kabi oʻtish va ball olish</a>
      <section><h3>Part 1 · 4–5 daqiqa</h3>${g.p1.map(([t, q]) => `<h4 lang="en">${h(t)}</h4>${q.map(x => sq(x, g.n1[x])).join('')}`).join('')}${gapirKutisi('ig')}</section>
      <section><h3>Part 2 · kartochka</h3>${ieKart(g)}${g.n2.length ? `<details class="nam"><summary>Namuna javob (~1:40)</summary>${g.n2.map(x => `<p lang="en">${bosma(x)}</p>${ovozT(x, id)}`).join('')}</details>` : ''}${sq(g.ox)}${gapirKutisi('ig')}</section>
      <section><h3>Part 3 · 4–5 daqiqa</h3>${g.p3.map(x => sq(x, g.n3[x])).join('')}${gapirKutisi('ig')}</section>
      <section><h3>AI imtihon oluvchi</h3>${aiQadam('iegapai', g.id)}</section>`;
  }
};
const ieKart = g => `<div class="kart3" lang="en"><b>${h(g.p2[0])}</b><p>You should say:</p><ul>${g.p2[1].map(x => `<li>${h(x)}</li>`).join('')}</ul></div>`;
SAHIFA.ielts = ieSah((a = '', b, c) => { const f = IES[a]; return f ? f(b, c) : bosh404(); });

/* ---------- ball hisoblagich ---------- */
function ieBall() {
  const N = $('.ibnat'); if (!N) return; const t = $('#ib-t').value, q = id => Math.max(0, Math.min(40, +$(id).value || 0)), L = IE.ball('L', q('#ib-l')), R = IE.ball(t, q('#ib-r')), B = [L, R, +$('#ib-w').value, +$('#ib-s').value];
  N.innerHTML = `<div class="ibal">${['Listening', 'Reading', 'Writing', 'Speaking'].map((x, i) => `<div><small>${x}</small><b>${IE.b(B[i])}</b></div>`).join('')}</div><div class="ibum"><small>Umumiy ball</small><b>${IE.b(IE.umumiy(B))}</b></div>`;
}
$('#app').addEventListener('input', e => { if (e.target.id?.startsWith('ib-')) ieBall(); });

/* ---------- tugmalar ---------- */
Object.assign(BOS, {
  iedars(b) { const d = ieDars(b.dataset.n), tam = () => { IE.hol().d[d.id] = 1; bajar('ied'); }; if (!d.q.length) { tam(); xp(5); return location.hash = '#/ielts/bolim/' + d.bol; } Seans.och({ nom: d.nom, savollar: d.q.map(q => ({ ...Q.test(q) })), tugadi: f => { tam(); return f === 100 ? 'Hammasi toʻgʻri!' : ''; } }); },
  iesoz(b) { const s = IELTS.soz[b.dataset.n - 1], id = 'iw' + ik2(s.id), W = aral(s.w).slice(0, 8).map(w => ({ en: w[0], uz: w[1], em: '', id, m: w[2] })), R = s.w.map(w => ({ en: w[0], uz: w[1], em: '', id })), bo = W.filter(w => w.m.toLowerCase().includes(w.en.toLowerCase())).slice(0, 4).map(w => { const i = w.m.toLowerCase().indexOf(w.en.toLowerCase()); return { k: 'tanla', id, savol: w.m.slice(0, i) + '___' + w.m.slice(i + w.en.length), uz: w.uz, v: aral([w.en, ...aral(R.filter(x => x.en !== w.en)).slice(0, 3).map(x => x.en)]), t: 0, izoh: w.m, _t: w.en }; }).map(x => ({ ...x, t: x.v.indexOf(x._t) }));
    Seans.och({ nom: s.uz, savollar: [...W.slice(0, 4).map(w => Q.soz(w, 0, R)), Q.juft(W.slice(0, 5)), ...bo, ...W.slice(4, 8).map(w => Q.sozyoz(w))], tugadi: () => { IE.hol().r['s' + s.id] = 1; bajar('ies'); } }); },
  iegapai(b) { const g = IELTS.gapirish[b.dataset.n - 1]; nusxa(`You are an experienced IELTS Speaking examiner. My native language is Uzbek. Run a realistic IELTS Speaking test with me by voice.
Part 1 (4-5 minutes): ask these questions one at a time and wait for my answer: ${g.p1.flatMap(x => x[1]).join(' | ')}
Part 2: give me this card, let me prepare for one minute, then listen for up to two minutes without interrupting: "${g.p2[0]} You should say: ${g.p2[1].join('; ')}." Then ask: ${g.ox}
Part 3 (4-5 minutes): discuss these questions and ask natural follow-up questions: ${g.p3.join(' | ')}
During the test do not correct me and do not give feedback. After the test, give me: 1) an estimated band (0-9, half bands) for each criterion: Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, Pronunciation; 2) my five most important mistakes with corrections, each explained in one short sentence in Uzbek; 3) five better phrases I could have used. Be honest and strict. Start with Part 1 now.`); IE.hol().g[g.id] = 1; saqla(); },
  qaytay() { chizSahifa(); }
});
