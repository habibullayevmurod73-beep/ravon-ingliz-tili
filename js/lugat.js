/* Katta lug'at: qidiruv, so'z sahifasi, bosib tarjima qilish, shaxsiy so'zlar */
'use strict';
const VER = 7;
const Lugat = {
  p: null, S: [], M: new Map(), U: null,
  yukla() {
    return this.p = this.p || fetch(`data/lugat.txt?v=${VER}`).then(r => { if (!r.ok) throw Error(r.status); return r.text(); }).then(t => {
      this.S = t.split('\n').map(l => { const q = l.split('\t'); return { en: q[0], a: q[1] || '', b: q[2] || '' }; });
      this.S.forEach((w, i) => { const k = w.en.toLowerCase(); if (!this.M.has(k)) this.M.set(k, i); }); return this;
    }).catch(e => { this.p = null; throw e; });
  },
  /** Qidiruv uchun yagona ko'rinish: kirill → lotin, belgisiz */
  nor(s) { return String(s).toLowerCase().replace(/[а-яёўқғҳ]/g, c => KIRILL[c] ?? c).replace(/[ʻʼ'’‘`´]/g, '').replace(/\s+/g, ' ').trim(); },
  ol(en) { const i = this.M.get(String(en).toLowerCase()); return i === undefined ? null : this.S[i]; },
  /** Qo'shimchali shakldan asl so'zga: went → go, bigger → big. [{w, izoh}] */
  asl(s) {
    s = s.toLowerCase().replace(/[’‘ʼ`]/g, "'").replace(/'s$/, ''); const r = [], q = (en, izoh) => { const w = this.ol(en); if (w && w.en.toLowerCase() !== s && !r.some(x => x.w === w)) r.push({ w, izoh }); };
    for (const f of FELLAR) { const i = [1, 2].filter(i => f[i].split('/').includes(s)); if (i.length && f[0] !== s) q(f[0], `${f[0]} feʼlining ${i.map(x => x + 1).join('- va ')}-shakli`); }
    const o = { children: 'child', men: 'man', women: 'woman', feet: 'foot', teeth: 'tooth', mice: 'mouse', geese: 'goose', lives: 'life', knives: 'knife', wives: 'wife', leaves: 'leaf', wolves: 'wolf', shelves: 'shelf', halves: 'half', thieves: 'thief', loaves: 'loaf', calves: 'calf', selves: 'self', am: 'be', is: 'be', are: 'be', was: 'be', were: 'be', been: 'be', has: 'have', does: 'do', better: 'good', best: 'good', worse: 'bad', worst: 'bad', phenomena: 'phenomenon', criteria: 'criterion', data: 'datum' }[s];
    if (o) q(o, `${o} soʻzining shakli`);
    for (const [re, a, izoh] of [[/ies$/, 'y', 'koʻplik yoki -s shakli'], [/(ch|sh|s|x|z|o)es$/, '$1', 'koʻplik yoki -s shakli'], [/s$/, '', 'koʻplik yoki -s shakli'], [/ied$/, 'y', 'oʻtgan zamon shakli'], [/([a-z])\1ed$/, '$1', 'oʻtgan zamon shakli'], [/ed$/, '', 'oʻtgan zamon shakli'], [/d$/, '', 'oʻtgan zamon shakli'], [/ying$/, 'ie', '-ing shakli'], [/([a-z])\1ing$/, '$1', '-ing shakli'], [/ing$/, '', '-ing shakli'], [/ing$/, 'e', '-ing shakli'], [/iest$/, 'y', '«eng» darajasi'], [/([a-z])\1est$/, '$1', '«eng» darajasi'], [/est$/, '', '«eng» darajasi'], [/est$/, 'e', '«eng» darajasi'], [/ier$/, 'y', '«-roq» darajasi'], [/([a-z])\1er$/, '$1', '«-roq» darajasi'], [/er$/, '', '«-roq» darajasi yoki kasb nomi'], [/er$/, 'e', '«-roq» darajasi yoki kasb nomi'], [/ily$/, 'y', 'ravish'], [/ly$/, '', 'ravish'], [/ness$/, '', 'ot shakli']])
      if (re.test(s)) { const b = s.replace(re, a); if (b.length > 1) q(b, izoh); }
    return r.slice(0, 3);
  },
  /** So'z yoki uning aslini topadi */
  top(s) { s = s.toLowerCase().replace(/[’‘ʼ`]/g, "'"); return this.ol(s) || this.asl(s)[0]?.w || null; },
  qisqa(w, n = 3) { return w.a || w.b.split(';').map(x => x.slice(2)).join(', ').split(', ').slice(0, n).join(', '); },
  /** O'zbekcha qo'shimchali shakldan lug'at shakliga nomzodlar: boraman → bormoq, kitoblarim → kitob */
  uzAsl(n) {
    const r = [], qo = x => { if (x.length > 1 && x !== n && !r.includes(x)) r.push(x); }, OT = /(larimiz|laringiz|larining|laridan|larida|lariga|larini|imizning|imizdan|imizda|imizga|imizni|ingizning|ingizdan|ingizda|ingizga|ingizni|larning|lardan|larda|larga|larni|larim|laring|lari|lar|imning|imdan|imda|imga|imni|ining|idan|ida|iga|ini|sining|sidan|sida|siga|sini|imiz|ingiz|ning|dagi|dan|da|ga|ka|qa|ni|cha|im|ing|si|i|m|ng)$/;
    const FE = /(ayotganman|ayotgan|yotgan|ayapman|ayapsan|ayapti|ayapmiz|ayapsiz|yapman|yapsan|yapti|yapmiz|yapsiz|yaptilar|aman|asan|adi|amiz|asiz|adilar|yman|ysan|ydi|ymiz|ysiz|ydilar|ganman|gansan|ganmiz|gansiz|gandim|gandi|gan|kan|qan|dim|ding|dik|dingiz|dilar|di|sam|sang|sak|sangiz|sa|moqchiman|moqchi|ishim|ishi|ish|ib|ing|ingiz|ay|aylik|b|sh|y|a)$/;
    const fel = v => { qo(v + 'moq'); if (/[bcdfghjklmnpqrstvxyz]$/.test(v)) qo(v + 'amoq'); qo(v.replace(/v$/, 'moq').replace(/^(.*[^q])$/, '$1')); };
    if (/moq$/.test(n)) { const v = n.slice(0, -3); for (const [re, b] of [[/tir$/, ''], [/t$/, ''], [/(la)n$/, '$1'], [/(la)sh$/, '$1'], [/il$/, ''], [/in$/, ''], [/l$/, ''], [/ish$/, '']]) if (re.test(v)) qo(v.replace(re, b) + 'moq'); ['tirmoq', 'tmoq', 'lmoq'].forEach(x => qo(v + x)); return r; }
    const in1 = n.replace(/(ma|may)(yapman|yapsan|yapti|yapmiz|yapsiz|yman|ysan|ydi|ymiz|ysiz|man|san|di|miz|siz|dim|ding|dik|dingiz|dilar|gan|ganman|gandi)$/, (m, a, b) => /^(man|san|di|miz|siz)$/.test(b) ? 'a' + b : b.replace(/^y(?=man|san|di|miz|siz)/, 'a'));
    let o = n; for (let i = 0; i < 3 && OT.test(o); i++) { o = o.replace(OT, ''); if (o.length > 1) { qo(o); if (/g$/.test(o)) qo(o.replace(/g$/, 'q')); if (/g$/.test(o)) qo(o.replace(/g$/, 'k')); if (/[^aeiou][^aeiou]$/.test(o)) { qo(o.replace(/(.)$/, 'i$1')); qo(o.replace(/(.)$/, 'u$1')); } } }
    for (const x of new Set([in1, n])) { let f = x; for (let i = 0; i < 5; i++) { const m = f.match(FE); if (!m) break; for (let j = Math.max(0, m[0].length - 1), t = f; j >= 0; j--) { const v = t.slice(0, t.length - m[0].length + j); if (v.length > 1 && (j === 0 || FE.test(t.slice(v.length)))) fel(v); } f = f.slice(0, -m[0].length); if (f.length < 2) break; } }
    return r;
  },
  qidir(q0) {
    const q = q0.trim().toLowerCase().replace(/[’‘ʼ`]/g, "'").replace(/\s+/g, ' '), n = this.nor(q0), R = [], bor = new Set(), qo = (w, izoh, t) => { if (w && !bor.has(w)) { bor.add(w); R.push({ w, izoh, t }); } };
    if (!n) return R; const lotin = !/[а-яёўқғҳ]/.test(q);
    if (lotin) { qo(this.ol(q), '', 1); qo(this.ol('to ' + q), '', 1); if (/^(to|an?|the) /.test(q)) qo(this.ol(q.replace(/^\w+ /, '')), '', 1); this.asl(q).forEach(x => qo(x.w, x.izoh, 1)); }
    // o'zbekcha: tarjimalar bo'yicha
    if (!this.U) this.U = this.S.map(w => [this.nor(w.a), this.nor(w.b.replace(/(^|;)\w:/g, ', '))]);
    const A = [], B = [], C = [], D = [], ich = (m, i) => { const k = m.split(/, |;/); return k.includes(n) ? 2 : k.some(x => x.startsWith(n)) ? 1 : 0; };
    if (n.length > 1) for (let i = 0; i < this.S.length; i++) { const [a, b] = this.U[i]; if (a.includes(n)) { const d = ich(a); (d === 2 ? A : d === 1 ? C : D).push(i); } else if (b.includes(n)) { const d = ich(b); if (d === 2) B.push(i); else if (d) D.push(i); } }
    const uz = [...A.slice(0, 25), ...B.slice(0, 12)].map(i => this.S[i]), bosh = [];
    if (lotin) for (let i = 0; i < this.S.length && bosh.length < 25; i++) { const e = this.S[i].en.toLowerCase(); if (e.startsWith(q) && e !== q) bosh.push(this.S[i]); }
    if (R.length && !A.length) { bosh.forEach(w => qo(w, '', 2)); uz.forEach(w => qo(w, '', 3)); } else { uz.forEach(w => qo(w, '', 3)); bosh.forEach(w => qo(w, '', 2)); }
    [...C.slice(0, 15), ...D.slice(0, 15)].forEach(i => qo(this.S[i], '', 4));
    let t = 0; if (!R.some(x => x.t < 3) && !A.length && !B.length) { // qo'shimchali o'zbekcha so'z
      const nz = this.uzAsl(n); for (const c of nz) { const f = []; for (let i = 0; i < this.S.length && f.length < 8; i++) if (this.U[i][0].includes(c) && this.U[i][0].split(/, |;/).includes(c)) f.push(i); if (f.length) { const eski = R.splice(0); eski.forEach(x => bor.delete(x.w)); if (!t) f.forEach(i => qo(this.S[i], `«${uzKor(this.S[i], c, this)}» soʻzi boʻyicha`, 3)); eski.forEach(x => qo(x.w, x.izoh, x.t)); if (++t) break; } }
    }
    if (lotin && !t && R.length < 4 && q.length > 3) { // imlo xatosi: yaqin so'zlar
      const y = []; for (const w of this.S) { const e = w.en.toLowerCase(); if (Math.abs(e.length - q.length) > 2 || e.includes(' ')) continue; const d = TEKSHIR.lev(e, q); if (d <= (q.length > 6 ? 2 : 1) || d === 2 && e[0] === q[0]) { y.push([d - (e[0] === q[0] ? .5 : 0), y.length, w]); if (y.length > 80) break; } }
      y.sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 8).forEach(x => qo(x[2], 'yozilishi yaqin', 5));
    }
    return R.slice(0, 50);
  },
  tarix(en) { S.qid = [en, ...(S.qid || []).filter(x => x !== en)].slice(0, 24); saqla(); }
};
/** Me'yorlashgan shaklga mos asl o'zbekcha yozuv: organmoq → oʻrganmoq */
const uzKor = (w, c, L) => w.a.split(/, /).find(x => L.nor(x) === c) || c;
const KIRILL = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h' };
const TURKUM = { n: 'ot', v: 'feʼl', a: 'sifat', r: 'ravish' };
const mening = en => S.mening && S.mening[en];
const sozId = en => SOZLAR.find(w => w.en === en)?.id || '';
const tarjimonda = s => `<a class="tash" href="https://translate.google.com/?sl=en&tl=uz&text=${encodeURIComponent(s)}" target="_blank" rel="noopener">Google Tarjimonda ochish</a>`;
/** So'zni shaxsiy ro'yxatga va takrorlashga qo'shish */
function sozQosh(en, uz) { S.mening = S.mening || {}; S.mening[en] = uz; kartaQosh(en); xp(1); saqla(); xabar(`«${en}» soʻzlaringizga qoʻshildi. Ertaga takrorlashda chiqadi.`); }
const qoshT = en => `<button class="qosh ${S.srs[en] ? 'on' : ''}" data-b="sozqosh" data-n="${h(en)}">${ik(S.srs[en] ? 'ok' : 'plus')}<span>${S.srs[en] ? 'Yodlanmoqda' : 'Yodlashga qoʻshish'}</span></button>`;
const natijaQator = r => `<a class="lq" href="#/sozi/${encodeURIComponent(r.w.en)}"><div><b lang="en">${h(r.w.en)}</b><span>${h(Lugat.qisqa(r.w))}</span>${r.izoh ? `<small>${h(r.izoh)}</small>` : ''}</div>${r.w.a ? '' : '<i title="Ochiq lugʻatdan">ochiq</i>'}<button class="ovoz" data-ayt="${h(r.w.en)}" data-id="${sozId(r.w.en)}" aria-label="Eshitish">${ik('ovoz')}</button></a>`;

/** Kursdagi misollar: so'z qatnashgan gaplar tarjimasi bilan */
let GAPKON = null;
function misollar(en, n = 6) {
  if (!GAPKON) { GAPKON = []; const q = (e, u, id) => { if (e && u) GAPKON.push([e, u, id]); };
    KURS.darslar.forEach(d => { [...d.s, ...d.d].forEach(s => q(s.en, s.uz, dId(d.n))); d.p.forEach(p => p.b.forEach(b => b.x && q(b.x, b.u, dId(d.n)))); });
    KURS.savollar.forEach(x => x.s.forEach(s => { q(s[0], s[1], qId(x.n)); q(s[2], s[3], qId(x.n)); })); KURS.vaziyatlar.forEach(v => v.g.forEach(g => q(g[0], g[1], zId(v.id)))); KURS.talaffuz.forEach(t => t.g.forEach(g => q(g[0], g[1], tId(t.id)))); KURS.hikoyalar.forEach(x => x.g.forEach(g => q(g[0], g[1], hId(x.n)))); }
  const f = FELLAR.find(f => f[0] === en), k = [en, ...(f ? [...f[1].split('/'), ...f[2].split('/')] : [])].map(x => x.replace(/[.*+?^$()|[\]\\]/g, '\\$&')).join('|'), re = new RegExp(`(^|[^a-z])(${k})(s|es|d|ed|ing)?(?![a-z])`, 'i');
  return GAPKON.filter(g => re.test(g[0])).sort((a, b) => a[0].length - b[0].length).slice(0, n);
}

/* Bosilgan so'z oynasi: istalgan matnda [data-w] */
const bosma = t => t.split(/(\s+)/).map(w => /[A-Za-z]/.test(w) ? `<span data-w="${h(w.replace(/^[^\w]+|[^\w]+$/g, ''))}">${h(w)}</span>` : h(w)).join('');
async function sozOyna(s) {
  let e = $('#lp'); if (!e) { e = document.createElement('div'); e.id = 'lp'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', 'Soʻz tarjimasi'); document.body.append(e); }
  e.innerHTML = `<div class="lpb"><b lang="en">${h(s)}</b><span class="izoh">Qidirilmoqda…</span></div>`; e.className = 'och';
  try { await Lugat.yukla(); } catch { e.innerHTML = `<div class="lpb"><b lang="en">${h(s)}</b><span>Lugʻat yuklanmadi. Internetni tekshiring.</span></div><button class="ikb" data-lp aria-label="Yopish">${ik('x')}</button>`; return; }
  const aniq = Lugat.ol(s), r = [...(aniq ? [{ w: aniq, izoh: '' }] : []), ...Lugat.asl(s)].slice(0, 2);
  if (r.length) Lugat.tarix(r[r.length - 1].w.en);
  e.innerHTML = `<div class="lpb">${r.length ? r.map(x => `<div><b lang="en">${h(x.w.en)}</b>${ovozT(x.w.en, sozId(x.w.en))}<p>${h(Lugat.qisqa(x.w, 5))}</p>${x.izoh ? `<small>${h(x.izoh)}</small>` : ''}<div class="lpt">${qoshT(x.w.en)}<a class="kich" href="#/sozi/${encodeURIComponent(x.w.en)}" data-lp>Batafsil</a></div></div>`).join('') : `<div><b lang="en">${h(s)}</b>${ovozT(s)}<p>Lugʻatda yoʻq. Bu ism yoki kam uchraydigan soʻz boʻlishi mumkin.</p>${tarjimonda(s)}</div>`}</div><button class="ikb" data-lp aria-label="Yopish">${ik('x')}</button>`;
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-lp]')) { const a = e.target.closest('a[data-lp]'); if (a && Seans.faol) e.preventDefault(); return $('#lp')?.remove(); }
  const w = e.target.closest('[data-w]'); if (w) { $$('.tan[data-w]').forEach(x => x.classList.remove('tan')); w.classList.add('tan'); return sozOyna(w.dataset.w); }
  const b = e.target.closest('#lp [data-b=sozqosh]'); if (b) return BOS.sozqosh(b);
  if (!e.target.closest('#lp')) $('#lp')?.remove();
});

/* Sahifalar */
let qidT = 0, qidSon = 0;
function lugatChiz(q) {
  const N = $('#qn'), M = $('#mv'); if (!N) return; M.hidden = !!q.trim(); if (!q.trim()) { N.innerHTML = ''; return; }
  const son = ++qidSon; if (!Lugat.S.length) N.innerHTML = '<p class="izoh">Lugʻat ochilmoqda…</p>';
  Lugat.yukla().then(() => {
    if (son !== qidSon || !$('#qn')) return; const r = Lugat.qidir(q);
    N.innerHTML = r.length ? `<div class="lr">${r.map(natijaQator).join('')}</div>${r.length < 4 && !/[а-яёўқғҳ]/i.test(q) ? `<p class="izoh">Topa olmadingizmi? ${tarjimonda(q)}</p>` : ''}` : `<div class="bosh0 kam"><p>«${h(q)}» topilmadi. Yozilishini tekshiring yoki soʻzning asosiy shaklini yozing.</p>${tarjimonda(q)}</div>`;
  }).catch(() => { N.innerHTML = '<p class="ogoh">Lugʻat yuklanmadi. Bir marta internet bilan oching, keyin internetsiz ham ishlaydi.</p>'; });
}
let qidMatn = '';
Object.assign(SAHIFA, {
  lugat: () => {
    if (qidMatn) setTimeout(() => lugatChiz(qidMatn)); Lugat.yukla().then(() => { const e = $('#lsoni'); if (e) e.textContent = Lugat.S.length.toLocaleString('ru-RU').replace(/,/g, ' ') + ' ta soʻz va ibora'; }).catch(() => { });
    const m = Object.keys(S.mening || {}).length, k0 = rejaHolat().k, [bm, bi] = kunBolak(k0) || kunBolak(k0 + 1), yod = SOZLAR.filter(w => S.srs[w.en]?.b >= 4).length;
    return `<h1 class="sar">Lugʻat</h1><label class="qid">${ik('qidir')}<input type="search" id="qid" value="${h(qidMatn)}" placeholder="Inglizcha yoki oʻzbekcha soʻz" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search" aria-label="Soʻz qidirish">${Nutq.bor ? `<button class="qmik" data-b="qidmik" aria-label="Ovoz bilan qidirish">${ik('mik')}</button>` : ''}</label><p class="izoh" id="lsoni">Lugʻat ochilmoqda…</p><div id="qn"></div>
      <div id="mv">${(S.qid || []).length ? `<div class="tarx">${S.qid.slice(0, 12).map(w => `<a href="#/sozi/${encodeURIComponent(w)}">${h(w)}</a>`).join('')}</div>` : ''}<a class="qator" href="#/mening">${ik('lugat')}<div><b>Mening soʻzlarim</b><small>${m ? `${m} ta soʻz qoʻshgansiz` : 'Qidirib topgan soʻzlaringiz shu yerda yigʻiladi'}</small></div>${ik('ong')}</a>
      <a class="qator" href="#/mavzu/${bm.id}/${bi}">${ik('soz')}<div><b>${k0 % 7 || k0 >= 336 ? 'Bugungi' : 'Ertangi'} yangi soʻzlar</b><small>${h(bm.nom)}</small></div>${ik('ong')}</a>
      <p class="izoh">Kursda ${SOZLAR.length.toLocaleString('ru-RU').replace(/,/g, ' ')} ta soʻz bor, ${yod} tasini yodlagansiz. Reja har kuni 7–9 tasini beradi.</p>
      ${Object.keys(DAR).map(D => `<details class="mvd" ${D === bm.dar ? 'open' : ''}><summary><b class="dbel ${D}">${D}</b> ${DAR[D][0]}<small>${KURS.mavzular.filter(m => m.dar === D).length} mavzu</small></summary><div class="mvr">${KURS.mavzular.filter(m => m.dar === D).map(m => { const o = m.w.filter(w => S.srs[w[0]]?.b >= 4).length; return `<a href="#/mavzu/${m.id}"><i>${m.em}</i><b>${h(m.nom)}</b><small>${o ? `${o}/${m.w.length} yodlangan` : `${m.w.length} ta`}</small></a>`; }).join('')}</div></details>`).join('')}
      <p class="izoh manba">«ochiq» belgili tarjimalar ochiq lugʻatlardan olingan: UzWordnet va Wiktionary (CC BY-SA), Princeton WordNet. Ular orasida noaniqlari uchraydi. Belgisiz soʻzlar shu kurs uchun yozilgan.</p></div>`;
  },
  sozi: s => {
    const en = decodeURIComponent(s || ''); if (!Lugat.S.length) { Lugat.yukla().then(() => chizSahifa()).catch(() => { $('#sozs').innerHTML = '<p class="ogoh">Lugʻat yuklanmadi. Internetni tekshiring.</p>'; }); return `${orqa('#/lugat', 'Lugʻat')}<div id="sozs"><p class="izoh">Ochilmoqda…</p></div>`; }
    const w = Lugat.ol(en) || Lugat.top(en); if (!w) return `${orqa('#/lugat', 'Lugʻat')}<div class="bosh0"><p>«${h(en)}» lugʻatda yoʻq.</p>${tarjimonda(en)}</div>`;
    Lugat.tarix(w.en); const f = FELLAR.find(f => f[0] === w.en), mis = misollar(w.en), yaqin = Lugat.S.filter(x => x.en !== w.en && (x.en.toLowerCase().startsWith(w.en.toLowerCase() + ' ') || x.en.toLowerCase().startsWith(w.en.toLowerCase()) && x.en.length - w.en.length < 6 && w.en.length > 3)).slice(0, 10);
    return `${orqa('#/lugat', 'Lugʻat')}<div class="sozb"><h1 lang="en">${h(w.en)}</h1>${ovozT(w.en, sozId(w.en), 1)}</div>
      ${w.a ? `<div class="qoi sozm"><b>${h(w.a)}</b></div>` : ''}${w.b ? `<div class="qoi"><small>${w.a ? 'Yana, ochiq lugʻatdan' : 'Ochiq lugʻatdan, tekshirilmagan'}</small>${w.b.split(';').map(x => `<p class="tk"><i>${TURKUM[x[0]]}</i>${h(x.slice(2))}</p>`).join('')}</div>` : ''}
      ${f ? `<div class="form fl"><span>${f.slice(0, 3).map(h).join(' – ')}</span></div>` : ''}${qoshT(w.en)}
      ${mis.length ? `<section><h3>Kursdagi misollar</h3><div class="sozr">${mis.map(g => `<div data-ayt="${h(g[0])}" data-id="${g[2]}"><div><b lang="en">${h(g[0])}</b><span>${h(g[1])}</span></div>${ik('ovoz')}</div>`).join('')}</div></section>` : ''}
      ${yaqin.length ? `<section><h3>Yaqin soʻzlar</h3><div class="lr">${yaqin.map(x => natijaQator({ w: x })).join('')}</div></section>` : ''}<p class="izoh mt">Yana koʻrish: ${tarjimonda(w.en)} · <a class="tash" href="https://dictionary.cambridge.org/dictionary/english/${encodeURIComponent(w.en.toLowerCase().replace(/ /g, '-'))}" target="_blank" rel="noopener">Cambridge lugʻati</a></p>`;
  },
  mening: () => { const q = Object.entries(S.mening || {}); return `${orqa('#/lugat', 'Lugʻat')}<h1 class="sar">Mening soʻzlarim</h1>${q.length ? `<button class="tug1" data-b="meningm">Yodlash mashqi</button><div class="sozr">${q.reverse().map(([en, uz]) => `<div data-ayt="${h(en)}" data-id="${sozId(en)}"><div><b lang="en">${h(en)}</b><span>${h(uz)}</span></div>${S.srs[en] ? `<em class="kuch">${[1, 2, 3, 4].map(i => `<u class="${S.srs[en].b >= i ? 'on' : ''}"></u>`).join('')}</em>` : ''}<button class="ikb" data-b="sozoch" data-n="${h(en)}" aria-label="Oʻchirish">${ik('x')}</button></div>`).join('')}</div>` : '<div class="bosh0"><p>Lugʻatdan soʻz topib, «Yodlashga qoʻshish»ni bosing. U shu yerga tushadi va vaqti-vaqti bilan takrorlanadi.</p><a class="tug1" href="#/lugat">Soʻz qidirish</a></div>'}`; }
});
Object.assign(BOS, {
  sozqosh(b) { const en = b.dataset.n, w = Lugat.ol(en); if (S.srs[en]) return xabar('Bu soʻz allaqachon yodlanmoqda'); sozQosh(en, w ? Lugat.qisqa(w) : ''); b.outerHTML = qoshT(en); },
  sozoch(b) { const en = b.dataset.n; delete S.mening[en]; if (!SOZLAR.some(w => w.en === en)) delete S.srs[en]; saqla(); chizSahifa(); },
  meningm() { const w = aral(Object.entries(S.mening || {})).sort((a, b) => (S.srs[a[0]]?.b || 0) - (S.srs[b[0]]?.b || 0)).slice(0, 10).map(([en, uz]) => ({ en, uz, em: '', id: sozId(en) })); Seans.och({ nom: 'Mening soʻzlarim', key: 'mavzu', savollar: sozMashq(w) }); },
  async qidmik(b) { if (Nutq.r) return Nutq.toxta(); b.classList.add('yoz'); const r = await Nutq.tingla(t => { const i = $('#qid'); if (i) i.value = t; }); b.classList.remove('yoz'); const i = $('#qid'); if (!i) return; if (r.xato) return xabar(Nutq.sabab(r.xato)); i.value = qidMatn = r.matnlar[0].toLowerCase(); lugatChiz(qidMatn); }
});
$('#app').addEventListener('input', e => { if (e.target.id === 'qid') { qidMatn = e.target.value; clearTimeout(qidT); qidT = setTimeout(() => lugatChiz(qidMatn), Lugat.S.length ? 90 : 0); } });
// lug'atni oldindan yuklab, internetsiz ishlashga tayyorlaymiz (tejash rejimida emas)
setTimeout(() => { if (!navigator.connection?.saveData) Lugat.yukla().catch(() => { }); }, 5000);
