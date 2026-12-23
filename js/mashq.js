/* Mashq seansi: savol turlari, tekshirish, xatolar ustida ishlash */
'use strict';
const TURLAR = { artikl: ['Artikllar (a, an, the)', 39], tobe: ['To be feʼli (am, is, are, was)', 3], yordam: ['Yordamchi feʼllar (do, does, have…)', 10], predlog: ['Predloglar (in, on, at, to…)', 8], olmosh: ['Olmoshlar (he, him, his…)', 14], s: ['-s qoʻshimchasi', 9], zamon: ['Feʼl shakli (-ed, -ing)', 17], tartib: ['Soʻz tartibi', 10], imlo: ['Imlo', 1], tushgan: ['Tushib qolgan soʻzlar', 2], ortiqcha: ['Ortiqcha soʻzlar', 2], soz: ['Soʻz tanlash', 1], test: ['Grammatika testi', 1] };
let LUGAT = new Set(), SOZLAR = [];
function lugatTuz() {
  SOZLAR = []; for (const d of KURS.darslar) { d.w.forEach(w => SOZLAR.push({ en: w[0], uz: w[1], em: w[2], id: dId(d.n), dar: d.dar })); [...d.s, ...d.d].forEach(s => TEKSHIR.sozlar(s.en).forEach(w => LUGAT.add(w))); }
  KURS.hikoyalar.forEach(x => x.g.forEach(g => TEKSHIR.sozlar(g[0]).forEach(w => LUGAT.add(w))));
  for (const m of KURS.mavzular) m.w.forEach(w => SOZLAR.push({ en: w[0], uz: w[1], em: '', id: 'm' + String(m.id).padStart(2, '0'), dar: m.dar }));
  FELLAR.forEach(f => f.slice(0, 3).join('/').split('/').forEach(x => LUGAT.add(x)));
  SOZLAR.forEach(w => TEKSHIR.sozlar(w.en).forEach(x => LUGAT.add(x)));
}
const sozTop = en => SOZLAR.find(w => w.en === en) || (S.mening?.[en] ? { en, uz: S.mening[en], em: '', id: '' } : undefined);

/** Tarjimasi umumiy bo'lgan so'zlar (huge / enormous: ulkan). q=1 – qavs ichidagi izoh ham bir xil bo'lsin */
const manolar = (uz, q) => (q ? uz : uz.replace(/\([^)]*\)/g, '')).toLowerCase().split(',').map(x => x.trim()).filter(Boolean);
const maqosh = (a, b, q) => { const t = manolar(b, q); return manolar(a, q).some(x => t.includes(x)); };
/** Yozilgan so'z so'ralgani emas, lekin shu ma'noni beradimi? */
function boshqaSoz(j, x) {
  const e = TEKSHIR.sozlar(j).join(' ').replace(/^(to|a|an|the) (?=.)/, ''), t = TEKSHIR.sozlar(x.togri).join(' ').replace(/^(to|a|an|the) (?=.)/, ''); if (!e || e === t) return false;
  const w = SOZLAR.find(w => TEKSHIR.sozlar(w.en).join(' ') === e), l = Lugat.ol(e); return maqosh([w?.uz, l && Lugat.qisqa(l, 6)].filter(Boolean).join(','), x.uz, 1);
}

/* ---- savol yasovchilar ---- */
/** Noto'g'ri variantlar tasodifiy emas: mavzusi, turkumi yoki yozilishi o'xshash so'zlar */
function chalgit(w, R, en) {
  const T = window.TURKUM || TURKUM, olmosh = /^(i|you|he|she|it|we|they|me|him|her|us|them|my|your|his|our|their|this|that|these|those|who|what|where|when|why|how|which|whose|yes|no|not|hello|hi|please|sorry|thanks?|and|but|or|because|so|if|the|an?|in|on|at|to|from|of|with|for|by|always|usually|often|sometimes|never|rarely|here|there|now|then|very|too|also|today|tomorrow|yesterday)\b/i;
  const tur = x => x._t ||= turi(x), turi = x => { const e = x.en.toLowerCase(); return /moq$/.test(x.uz) ? 'fel' : /^(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\w+teen|(twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|thousand|million)\b/.test(e) ? 'son' : /^(red|blue|green|yellow|black|white|brown|grey|gray|pink|orange|purple)$/.test(e) ? 'rang' : /^(in|on|at|under|behind|between|near|next to|opposite|above|below|over|from|to|into|out of|through|across|along|before|after|during|with|without|for|about|by|until|since)$/.test(e) ? 'old' : /(ly)$/.test(e) || olmosh.test(e) ? 'yord' : T.SIFAT.has(e) && !T.OT.has(e) ? 'sifat' : T.OT.has(e) ? 'ot' : T.SIFAT.has(e) ? 'sifat' : 'boshqa'; }, o = tur(w), d = w.dar;
  const ball = x => (x.id === w.id ? 2 : 0) + (tur(x) === o ? 5 : 0) + (x.dar === d ? 1 : 0) + (x.en.includes(' ') === w.en.includes(' ') ? 1 : 0) + (en && x.en[0] === w.en[0] ? 2 : 0) + (en && Math.abs(x.en.length - w.en.length) < 2 ? 1 : 0) + Math.random() * 2.5;
  const r = [], bor = new Set([w.uz]), wm = manolar(w.uz);
  const eng = []; // eng yaxshi 16 nomzod: hammasini saralash telefonda sekin
  for (const x of R) { if (x.en === w.en) continue; const b = ball(x); if (eng.length === 16 && b <= eng[15][0]) continue; if ((x._m ||= manolar(x.uz)).some(y => wm.includes(y))) continue; let i = eng.length; while (i && eng[i - 1][0] < b) i--; eng.splice(i, 0, [b, x]); if (eng.length > 16) eng.pop(); }
  for (const [, x] of eng) { if (bor.has(x.uz) || x.en === w.en || r.some(y => y.en === x.en)) continue; bor.add(x.uz); r.push(x); if (r.length === 3) break; }
  return aral(r);
}
const TOPLAM = [['am', 'is', 'are'], ['was', 'were', 'is'], ['do', 'does', 'did'], ['have', 'has', 'had'], ["don't", "doesn't", "didn't"], ['a', 'an', 'the'], ['in', 'on', 'at', 'by'], ['some', 'any', 'much'], ['much', 'many', 'few'], ['this', 'these', 'that', 'those'], ['me', 'him', 'them', 'her'], ['my', 'his', 'her', 'their'], ['for', 'since', 'ago'], ['will', 'would', 'have'], ['must', 'might', "can't"], ['who', 'which', 'whose', 'where'], ['than', 'as', 'that'], ['if', 'unless', 'until'], ["isn't", "aren't", "wasn't"], ['already', 'yet', 'just']];
const Q = {
  test: (q, n) => ({ k: 'tanla', n, savol: q.q, v: q.v, t: q.t, izoh: q.i, tur: 'test' }),
  bosh: (s, n) => { const g = s.g.toLowerCase(), T = TOPLAM.find(t => t.includes(g)); const m = s.en.replace(new RegExp(`(^|[^A-Za-z])${s.g.replace(/[.*+?^$()|[\]\\]/g, '\\$&')}(?![A-Za-z])`), '$1___'); return T ? { k: 'tanla', n, savol: m, uz: s.uz, v: T, t: T.indexOf(g), izoh: `Toʻgʻrisi: ${s.en}`, toliq: s.en, tur: 'soz' } : { k: 'bosh', n, savol: m, uz: s.uz, togri: s.g, toliq: s.en }; },
  tuz: (s, n) => ({ k: 'tuz', n, uz: s.uz, togri: s.en, v: s.v }), yoz: (s, n) => ({ k: 'yoz', n, uz: s.uz, togri: s.en, v: s.v }), eshit: (s, n) => ({ k: 'eshit', n, uz: s.uz, togri: s.en }), gapir: (s, n) => ({ k: 'gapir', n, uz: s.uz, togri: s.en }),
  tuzat: (e, n) => ({ k: 'yoz', n, xatoGap: e.x, uz: '', togri: e.t, izoh: e.i }),
  soz: (w, tomon, hammasi) => { // tomon: 0 en→uz, 1 uz→en, 2 eshitib tanlash
    const b = chalgit(w, hammasi || SOZLAR, tomon === 1), v = aral([w, ...b]);
    return { k: 'tanla', soz: w.en, id: w.id, savol: tomon === 1 ? w.uz : tomon === 2 ? null : w.en, em: tomon ? '' : w.em, v: v.map(x => tomon === 1 ? x.en : x.uz), t: v.indexOf(w), izoh: `${w.en} — ${w.uz}`, aytsin: tomon !== 1, karta: w.en, tur: 'soz' };
  },
  sozyoz: w => ({ k: 'sozyoz', soz: w.en, id: w.id, uz: w.uz, togri: w.en, karta: w.en }),
  juft: ws => ({ k: 'juft', ws })
};
function darsMashq(d) {
  const s = aral(d.s), n = d.n, r = [...s.slice(0, 3).map(x => Q.bosh(x, n)), ...s.slice(2, 5).map(x => Q.tuz(x, n)), ...s.slice(4, 6).map(x => Q.eshit(x, n)), Q.tuzat(aral(d.e.filter(e => TEKSHIR.sozlar(e.x).join() !== TEKSHIR.sozlar(e.t).join()))[0], n), ...s.slice(5, 8).map(x => Q.yoz(x, n))];
  if (Nutq.bor) r.push(...aral(d.s).slice(0, 2).map(x => Q.gapir(x, n)), ...aral(KURS.savollar[n - 1].s).slice(0, 2).map(s => QT.tez(s[2], s[3], qId(n))));
  return r;
}
const darsTest = d => [...aral(d.q).map(q => Q.test(q, d.n)), ...aral(d.s).slice(0, 4).map((s, i) => i < 2 ? Q.yoz(s, d.n) : Q.eshit(s, d.n)), ...aral(d.w).slice(0, 3).map(w => Q.sozyoz(sozTop(w[0])))];
function sozMashq(ws) { const r = []; for (let i = 0; i < ws.length; i += 5) { const g = ws.slice(i, i + 5); g.forEach((w, j) => r.push(Q.soz(w, j % 2 ? 2 : 0))); const jf = g.filter((w, j) => !g.slice(0, j).some(y => maqosh(y.uz, w.uz))); if (jf.length > 2) r.push(Q.juft(jf)); g.forEach(w => r.push(Q.sozyoz(w))); } return r; }

/* ---- seans ---- */
const Seans = {
  /** o: {nom, savollar, imtihon:bool, tugadi(foiz, holat)} – imtihonda xatolar qayta so'ralmaydi */
  och(o) {
    Video.yop(); Ovoz.toxta(); const q = o.savollar.filter(Boolean).slice(); if (!q.length) return xabar('Hozircha savol yoʻq');
    this.href = null; this.o = o; this.q = q; this.i = 0; this.jami = q.length; this.togri = 0; this.xatolar = []; this.faol = true;
    let e = $('#seans'); if (!e) { e = document.createElement('div'); e.id = 'seans'; e.setAttribute('role', 'dialog'); document.body.append(e); }
    e.innerHTML = `<header><button class="ikb" data-s="yop" aria-label="Yopish">${ik('x')}</button><div class="yol"><i></i></div><span class="san"></span></header><main></main><footer></footer>`;
    document.body.classList.add('seansda'); history.pushState({ seans: 1 }, '');
    e.onclick = ev => this.bos(ev); this.korsat();
  },
  yop(orqadan) { if (!this.faol) return; this.faol = false; Ovoz.toxta(); Nutq.bekor(); document.body.classList.remove('seansda'); $('#seans')?.remove(); if (!orqadan) history.back(); chizSahifa(); },
  korsat() {
    const x = this.x = this.q[this.i], e = $('#seans'); Ovoz.toxta(); Nutq.bekor(); this.bosildi = false; this.sana = [];
    $('.yol i', e).style.width = this.i / this.q.length * 100 + '%'; $('.san', e).textContent = `${this.i + 1}/${this.q.length}`;
    const M = $('main', e), F = $('footer', e), id = x.id || (x.n ? dId(x.n) : ''); F.className = ''; let t = '', b = '';
    const tekshirT = `<button class="tug1" data-s="tek" disabled>Tekshirish</button>`;
    const maydon = (ph, katta) => `<${katta ? 'textarea rows="2"' : 'input'} class="maydon" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" lang="en" placeholder="${ph}">${katta ? '</textarea>' : ''}`;
    if (x.k === 'tanla') {
      const tartib = x.soz ? x.v.map((_, i) => i) : aral(x.v.map((_, i) => i)); t = x.sar ? x.sar : x.savol === null ? 'Eshiting va maʼnosini tanlang' : x.soz ? 'Tarjimasini tanlang' : 'Toʻgʻri javobni tanlang';
      b = `${x.matn ? `<details class="mdet" ${x.sar || this.i === 0 ? 'open' : ''}><summary>Matn: ${h(KURS.matnlar[x.matn - 1].en)}</summary>${KURS.matnlar[x.matn - 1].t.map(p => `<p lang="en">${h(p)}</p>`).join('')}</details>` : ''}${x.em ? `<div class="kem">${x.em}</div>` : ''}${x.savol === null ? `<div class="katov">${ovozT(x.soz, id, 1)}</div>` : `<div class="savol">${h(x.savol).replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>')}</div>`}${x.uz ? `<div class="uzq">${h(x.uz)}</div>` : ''}<div class="var">${tartib.map(i => `<button data-j="${i}">${h(x.v[i])}</button>`).join('')}</div>`; F.innerHTML = '';
    } else if (x.k === 'bosh') { t = 'Boʻsh joyga kerakli soʻzni yozing'; b = `<div class="savol">${h(x.savol).replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>')}</div><div class="uzq">${h(x.uz)}</div>${maydon(`${x.togri[0]}… (${x.togri.length} harf)`)}`; }
    else if (x.k === 'yoz') { t = x.xatoGap ? 'Gapdagi xatoni toping va toʻgʻrilab yozing' : 'Inglizchaga tarjima qiling'; b = `${x.xatoGap ? `<div class="savol xg">${h(x.xatoGap)}</div>` : `<div class="savol">${h(x.uz)}</div>`}${maydon('Inglizcha yozing', 1)}${x.xatoGap ? '' : '<button class="kich" data-s="yordam">Bitta soʻz ochish</button><div class="yord"></div>'}`; }
    else if (x.k === 'eshit') { t = 'Eshitganingizni yozing'; b = `<div class="katov">${ovozT(x.togri, id, 1)}</div>${maydon('Inglizcha yozing', 1)}`; }
    else if (x.k === 'sozyoz') { t = 'Inglizchasini yozing'; b = `<div class="savol">${h(x.uz)}</div>${maydon(x.togri.split(' ').map(w => w[0] + '·'.repeat(Math.max(w.length - 1, 0))).join(' '))}`; }
    else if (x.k === 'tuz') { const w = x.togri.replace(/[.,!?]/g, '').split(' '), bor = new Set(w.map(a => a.toLowerCase())), ort = aral('is are do does the a not to have has was my at'.split(' ').filter(a => !bor.has(a))).slice(0, 2); this.plit = aral([...w.map((a, i) => i || /^(I$|I'|Ali)/.test(a) ? a : a.toLowerCase()), ...ort]); t = 'Soʻzlardan gap tuzing'; b = `<div class="savol">${h(x.uz)}</div><div class="tuzildi" aria-live="polite"></div><div class="plit"></div>`; }
    else if (x.k === 'gapir') { t = 'Eshiting va ovoz chiqarib ayting'; b = `<div class="savol en">${h(x.togri)}</div><div class="uzq">${h(x.uz)}</div><div class="katov">${ovozT(x.togri, id, 1)}</div><button class="mikb" data-s="mik">${ik('mik')}<span>Bosing va gapiring</span></button><div class="jonli"></div>`; F.innerHTML = `<button class="tug2" data-s="otkaz">Hozir gapira olmayman</button>`; }
    else if (x.k === 'tez') { t = 'Tez va ovoz chiqarib inglizcha ayting'; b = `<div class="savol">${h(x.uz)}</div><div class="shosh"><i></i></div>${Nutq.bor ? `<button class="mikb" data-s="tezmik">${ik('mik')}<span>Bosing va ayting</span></button><div class="jonli"></div>` : ''}<div class="tezj"></div>`; F.innerHTML = `<button class="tug2" data-s="koch">${Nutq.bor ? 'Javobni koʻrsatish' : 'Aytdim, javobni koʻrsatish'}</button>`; }
    else if (x.k === 'juft') { t = 'Juftini toping'; this.jf = { a: null, n: 0, x: new Set() }; b = `<div class="jufts"><div>${aral(x.ws).map(w => `<button data-ju="${h(w.en)}">${h(w.uz)}</button>`).join('')}</div><div>${aral(x.ws).map(w => `<button data-je="${h(w.en)}">${h(w.en)}</button>`).join('')}</div></div>`; F.innerHTML = ''; }
    if (['bosh', 'yoz', 'eshit', 'sozyoz', 'tuz'].includes(x.k)) F.innerHTML = tekshirT;
    M.innerHTML = `<h2 class="vaz">${x.qayta ? '<span class="qay">Qayta urinish</span>' : ''}${t}</h2>${b}`; M.scrollTop = 0;
    if (x.k === 'tuz') this.plitChiz();
    const f = $('.maydon', M); if (f) { f.oninput = () => { $('[data-s=tek]', F).disabled = !f.value.trim(); }; f.onkeydown = ev => { if (ev.key === 'Enter') { ev.preventDefault(); if (f.value.trim()) this.bosildi ? this.keyingi() : this.tek(); } }; if (matchMedia('(pointer:fine)').matches || x.k !== 'eshit') f.focus({ preventScroll: true }); }
    if (x.k === 'eshit') Ovoz.ayt(x.togri, id); if (x.k === 'gapir') Ovoz.ayt(x.togri, id); if (x.k === 'tanla' && x.aytsin) Ovoz.ayt(x.soz, id);
  },
  plitChiz() { const s = this.sana; $('.tuzildi').innerHTML = s.map((i, j) => `<button data-ol="${j}">${h(this.plit[i])}</button>`).join('') || '<span>Soʻzlarni ketma-ket bosing</span>'; $('.plit').innerHTML = this.plit.map((w, i) => `<button data-qo="${i}" ${s.includes(i) ? 'disabled' : ''}>${h(w)}</button>`).join(''); $('#seans [data-s=tek]').disabled = !s.length; },
  async bos(ev) {
    const b = ev.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.s === 'yop') { if (this.i && this.i < this.q.length && !confirm('Mashqni toʻxtatasizmi? Bu mashq natijasi saqlanmaydi.')) return; return this.yop(); }
    if (d.s === 'keyin') return this.keyingi(); if (d.s === 'tamom') return this.yop();
    if (d.s === 'xatoq') { const x = this.xatolar.slice(), nom = this.o.nom; this.yop(); setTimeout(() => Seans.och({ nom, savollar: x }), 80); return; }
    if (d.s === 'togri') { this.ozim(); return; }
    if (d.s === 'shha') return this.natija(true, { ...this.sh, deyarli: true, sabab: [{ k: 'artikl', m: '' }], izoh: 'Namunani ham bir marta ovoz chiqarib ayting.' }); if (d.s === 'shyoq') return this.natija(false, this.sh);
    if (this.bosildi) return;
    if (d.j) { const i = +d.j, x = this.x, ok = i === x.t; $$('.var button').forEach(e => { if (+e.dataset.j === x.t) e.classList.add('ok'); else if (e === b) e.classList.add('no'); e.disabled = true; }); if (x.toliq) Ovoz.ayt(x.toliq, dId(x.n)); return this.natija(ok, { izoh: x.izoh, javob: x.v[i], togri: x.toliq || x.v[x.t], sabab: ok ? [] : [{ k: x.tur, m: '' }] }); }
    if (d.qo) { this.sana.push(+d.qo); Ovoz.toxta(); return this.plitChiz(); } if (d.ol) { this.sana.splice(+d.ol, 1); return this.plitChiz(); }
    if (d.s === 'tek') return this.tek();
    if (d.s === 'yordam') { const w = this.x.togri.split(' '), n = this.yn = this.x._y = (this.x._y || 0) + 1; $('.yord').textContent = w.slice(0, n).join(' ') + (n < w.length ? ' …' : ''); if (n >= w.length) b.disabled = true; return; }
    if (d.s === 'otkaz') { this.q.splice(this.i, 1); this.jami--; if (this.i >= this.q.length) return this.yakun(); return this.korsat(); }
    if (d.s === 'mik') return this.mik(b); if (d.s === 'tezmik') return this.tezmik(b);
    if (d.s === 'koch') { Nutq.bekor(); const x = this.x; $('.tezj').innerHTML = `<div class="tog"><b>${h(x.togri)}</b>${ovozT(x.togri, x.id || '')}</div>`; Ovoz.ayt(x.togri, x.id); $('#seans footer').innerHTML = '<div class="ikki"><button class="tug2" data-s="bilmadim">Ayta olmadim</button><button class="tug1" data-s="bildim">Toʻgʻri aytdim</button></div>'; return; }
    if (d.s === 'bildim' || d.s === 'bilmadim') return this.natija(d.s === 'bildim', { togri: this.x.togri, izoh: d.s === 'bildim' ? '' : 'Ovoz chiqarib uch marta takrorlang. Bu gap yana qaytadi.', sabab: [] });
    if (d.ju || d.je) return this.juft(b, d);
  },
  async mik(b) {
    if (Nutq.r) return Nutq.toxta(); const x = this.x; b.classList.add('yoz'); $('span', b).textContent = 'Tinglayapman…'; $('.jonli').textContent = '';
    const r = await Nutq.tingla(t => { const j = $('.jonli'); if (j) j.textContent = t; }); if (this.x !== x || !this.faol) return; b.classList.remove('yoz'); $('span', b).textContent = 'Yana bir marta';
    if (r.xato) { $('.jonli').textContent = Nutq.sabab(r.xato); return; }
    const n = TEKSHIR.nutq(r.matnlar, x.togri), f = Math.round(n.ball * 100), t = f >= 90 || f >= 80 && !n.muhim.length; this.gu = (x._g = (x._g || 0) + 1);
    $('.jonli').innerHTML = `<div class="nut">${n.farq.filter(q => q.k !== '+').map(q => `<span class="${q.k === '=' ? 'ok' : 'no'}">${h(q.t)}</span>`).join(' ')}</div><small>Eshitildi: ${h(n.matn)} · ${f}%</small>`;
    if (t) return this.natija(true, { izoh: f === 100 ? 'Talaffuzingiz aniq tushunildi.' : 'Tushunarli aytdingiz. Qizil soʻzlarni yana eshitib koʻring.', togri: x.togri });
    if (x._g >= 3) return this.natija(false, { izoh: 'Qizil soʻzlarni sekin tinglab, alohida takrorlang. Keyin butun gapni ayting.', togri: x.togri, javob: n.matn, sabab: [{ k: 'soz', m: 'Bu soʻzlar tushunilmadi: ' + n.farq.filter(q => q.k === 'x' || q.k === '-').map(q => q.t).join(', ') }] });
    $('.jonli').innerHTML += `<small>${n.muhim.length ? `«${h(n.muhim[0])}» eshitilmadi. Qisqa soʻzlar va oxirgi -s, -ed ham aytilishi kerak.` : 'Qizil soʻzlarga eʼtibor berib, yana ayting.'}</small>`;
  },
  async tezmik(b) {
    if (Nutq.r) return Nutq.toxta(); const x = this.x; b.classList.add('yoz'); $('span', b).textContent = 'Tinglayapman…';
    const r = await Nutq.tingla(t => { const j = $('.jonli'); if (j) j.textContent = t; }); if (this.x !== x || !this.faol || this.bosildi) return; b.classList.remove('yoz'); $('span', b).textContent = 'Yana aytish';
    if (r.xato) { $('.jonli').textContent = Nutq.sabab(r.xato); return; }
    let e = null; for (const m of r.matnlar) { const q = TEKSHIR.tekshir(m, x.togri, { v: x.v, uz: x.uz, lugat: LUGAT, fel: FELLAR }); q.m = m; if (!e || q.ok && !e.ok || (q.narx ?? 0) < (e.narx ?? 0)) e = q; if (q.ok) break; }
    x._g = (x._g || 0) + 1; if (e.ok || x._g >= 2) { Ovoz.ayt(x.togri, x.id); return this.natija(e.ok, { ...e, javob: e.m, togri: e.ok ? x.togri : e.togri, izoh: e.deyarli ? e.sabab[0].m : '' }); }
    $('.jonli').innerHTML = `Eshitildi: <b>${h(e.m)}</b><small>${h(e.sabab[0]?.m || 'Yana urinib koʻring.')}</small>`;
  },
  juft(b, d) {
    const j = this.jf, t = d.je ? 'e' : 'u', k = d.je || d.ju; if (t === 'e') Ovoz.ayt(k, sozTop(k)?.id);
    if (!j.a || j.a.t === t) { $$('.jufts .tan').forEach(e => e.classList.remove('tan')); b.classList.add('tan'); j.a = { t, k, b }; return; }
    const a = j.a; j.a = null; a.b.classList.remove('tan');
    if (a.k === k) { [a.b, b].forEach(e => { e.classList.add('ok'); e.disabled = true; }); signal(true); if (++j.n === this.x.ws.length) this.natija(!j.x.size, { izoh: j.x.size ? 'Hammasi topildi, lekin adashganlaringiz bor: ' + [...j.x].join(', ') : 'Hammasi bir urinishda!', yumshoq: 1 }); }
    else { j.x.add(a.t === 'e' ? a.k : k); [a.b, b].forEach(e => { e.classList.add('no'); setTimeout(() => e.classList.remove('no'), 450); }); signal(false); }
  },
  tek() {
    const x = this.x, j = x.k === 'tuz' ? this.sana.map(i => this.plit[i]).join(' ') : $('#seans .maydon').value;
    if (x.k === 'sozyoz' && boshqaSoz(j, x)) { const f = $('#seans .maydon'); f.value = ''; f.focus(); $('#seans [data-s=tek]').disabled = true; let e = $('#seans .bsoz'); if (!e) { e = document.createElement('p'); e.className = 'izoh bsoz'; e.setAttribute('role', 'status'); f.after(e); } e.innerHTML = `<b lang="en">${h(j.trim())}</b> ham toʻgʻri. Lekin hozir boshqa soʻz soʻralyapti: <b lang="en">${h(f.placeholder)}</b>`; return; }
    const r = TEKSHIR.tekshir(j, x.togri, { v: x.v, uz: x.k === 'eshit' ? '' : x.uz, lugat: LUGAT, fel: FELLAR, qattiq: !!x.xatoGap, bor: w => !!Lugat.ol(w), erkin: x.k === 'yoz' && !this.o.imtihon ? m => ERKIN.tekshir(m, FELLAR) : null });
    if (r.shubha) return this.shubha(j, r);
    $('#seans .maydon')?.setAttribute('readonly', ''); $('#seans .maydon')?.blur(); const yord = (x._y || 0) > 1;
    this.natija(r.ok, { ...r, javob: j, izoh: r.deyarli ? r.sabab[0].m : x.izoh ? x.izoh : '', togri: x.toliq || r.togri, fragment: x.k === 'bosh', yord }); Ovoz.ayt(x.toliq || x.togri, x.id || dId(x.n));
  },
  /** Xato topilmadi, lekin javob namunadan boshqa: foydalanuvchi o'zi solishtiradi */
  shubha(j, r) {
    this.bosildi = true; const x = this.x, F = $('#seans footer'); $('#seans .maydon')?.setAttribute('readonly', ''); $('#seans .maydon')?.blur(); this.sh = { ...r, javob: j, togri: r.togri }; Ovoz.ayt(x.togri, x.id || dId(x.n));
    F.className = 'shub'; F.innerHTML = `<div class="nat"><h3>${ik('savol')} Boshqacha yozdingiz</h3><p>Gapingizda qoida xatosi topilmadi, lekin u namunadan farq qiladi. Maʼnosi bir xilmi?</p><div class="farq"><small>Sizniki</small><p>${h(j)}</p><small>Namuna</small><p><b>${h(r.togri)}</b> ${ovozT(x.togri, x.id || dId(x.n))}</p></div></div><div class="ikki"><button class="tug2" data-s="shyoq">Yoʻq, xato</button><button class="tug1" data-s="shha">Ha, maʼnosi bir xil</button></div>`;
  },
  natija(ok, r) {
    this.bosildi = true; const x = this.x, F = $('#seans footer'); signal(ok); this.r = r;
    if (x.karta && !x.qayta) { kartaQosh(x.karta); if (x.takror) kartaBaho(x.karta, ok); }
    if (ok) { if (!x.qayta) this.togri++; if (x.xid !== undefined) this.xatoYech(x); }
    else {
      (r.sabab || []).forEach(s => { S.tur[s.k] = (S.tur[s.k] || 0) + 1; });
      if (!r.yumshoq) { const toza = { ...x }; delete toza.qayta; delete toza._g; delete toza._y; if (!x.qayta) this.xatolar.push(toza); this.xatoYoz(toza, r); if (!this.o.imtihon && (x.qayta || 0) < 3) this.q.splice(Math.min(this.i + 4, this.q.length), 0, { ...toza, qayta: (x.qayta || 0) + 1 }); }
    }
    if (!ok && r.uzoq && r.javob) ERKIN.tekshir(r.javob, FELLAR).xatolar.slice(0, 2).forEach(q => r.sabab.push({ k: q.tur, m: `${q.a} → ${q.b}. ${q.izoh.replace(/\*/g, '')}` }));
    saqla(); const typed = ['bosh', 'yoz', 'eshit', 'sozyoz', 'tuz', 'tez'].includes(x.k), id = x.id || (x.n ? dId(x.n) : '');
    const farq = !ok && typed && r.farq ? `<div class="farq"><small>Sizniki</small><p>${r.farq.map(f => f.k === '=' ? `<span>${h(f.u)}</span>` : f.k === '-' ? '<span class="tush">▢</span>' : `<s>${h(f.u)}</s>`).join(' ') || '—'}</p><small>Toʻgʻrisi</small><p>${r.farq.filter(f => f.k !== '+').map(f => f.k === '=' ? `<span>${h(f.t)}</span>` : `<mark>${h(f.t)}</mark>`).join(' ')}</p></div>` : '';
    F.className = ok ? 'yaxshi' : 'yomon';
    F.innerHTML = `<div class="nat"><h3>${ik(ok ? 'ok' : 'x')} ${ok ? (r.deyarli ? (r.sabab[0].k === 'artikl' ? 'Toʻgʻri' : 'Deyarli toʻgʻri') : ['Toʻgʻri!', 'Barakalla!', 'Zoʻr!'][Math.random() * 3 | 0]) : 'Xato. Birga koʻramiz'}</h3>
      ${farq}${!r.yumshoq && r.togri ? `<div class="tog"><b>${h(r.togri)}</b>${ovozT(x.soz && x.k === 'tanla' ? x.soz : x.toliq || x.togri || r.togri, id)}</div>` : ''}${!ok && r.asl ? `<p class="izoh">Darsdagi variant: <b lang="en">${h(r.asl)}</b></p>` : ''}
      ${!ok && r.sabab?.some(s => s.m) ? `<ul>${r.sabab.filter(s => s.m).map(s => `<li>${h(s.m)}</li>`).join('')}</ul>` : ''}${r.izoh ? `<p>${boyoq(r.izoh)}</p>` : ''}${!ok && x.n && x.k !== 'gapir' ? `<details class="qd"><summary>Qoidani eslash</summary>${chizma(x.n)}${grammatika(KURS.darslar[x.n - 1])}</details>` : ''}
      ${!ok && typed && ['yoz', 'tez'].includes(x.k) && !x.xatoGap ? '<button class="kich" data-s="togri">Mening javobim ham toʻgʻri edi</button>' : ''}</div><button class="tug1" data-s="keyin">Davom etish</button>`;
    $('[data-s=keyin]', F).focus({ preventScroll: true });
  },
  ozim() { // tarjimaning boshqa to'g'ri varianti bo'lishi mumkin
    const x = this.x; const i = this.q.findIndex((y, j) => j > this.i && y.qayta && y.togri === x.togri); if (i > 0) this.q.splice(i, 1);
    this.xatolar = this.xatolar.filter(y => y.togri !== x.togri); S.xato = S.xato.filter(y => y.x.togri !== x.togri); (this.r.sabab || []).forEach(s => { if (S.tur[s.k]) S.tur[s.k]--; }); if (!x.qayta) this.togri++; saqla(); this.keyingi();
  },
  xatoYoz(x, r) { const kal = x.k + (x.togri || x.savol || x.soz), o = S.xato.find(y => y.kal === kal); const y = { kal, x: { ...x, xid: kal }, j: r.javob || '', s: (r.sabab || []).map(s => s.m).filter(Boolean), t: r.togri || '', b: 0, kun: kunRaqam() }; if (o) Object.assign(o, y); else S.xato.unshift(y); if (S.xato.length > 200) S.xato.length = 200; },
  xatoYech(x) { const o = S.xato.find(y => y.kal === x.xid); if (o && !x.qayta) { o.b++; if (o.b >= 2) S.xato = S.xato.filter(y => y !== o); } },
  keyingi() { this.i++; if (this.i >= this.q.length) this.yakun(); else this.korsat(); },
  yakun() {
    Ovoz.toxta(); if (this.o.key) bajar(this.o.key); const f = this.jami > 0 ? Math.round(this.togri / this.jami * 100) : 100, olg = Math.max(5, this.togri * 2 + (f === 100 ? 5 : 0)); xp(olg); const e = $('#seans'); const m = this.o.tugadi?.(f) || ''; saqla();
    $('.yol i', e).style.width = '100%'; $('.san', e).textContent = '';
    $('main', e).innerHTML = `<div class="yakun"><div class="yul katta">${f}%</div><h2>${f >= 90 ? 'Ajoyib natija!' : f >= 80 ? 'Yaxshi natija!' : f >= 50 ? 'Yomon emas, davom etamiz' : 'Boshlanishi qiyin, bu tabiiy'}</h2><p>${this.togri} / ${this.jami} birinchi urinishda toʻgʻri · +${olg} ball</p>${m ? `<p class="mm">${m}</p>` : ''}
      ${this.xatolar.length ? `<h3>Xatolaringiz</h3><div class="xr">${this.xatolar.map(x => { const o = S.xato.find(y => y.kal === x.k + (x.togri || x.savol || x.soz)); return `<div><s>${h(o?.j || '')}</s><b>${h(o?.t || x.togri || '')}</b>${(o?.s || []).map(s => `<small>${h(s)}</small>`).join('')}${x.izoh && !(o?.s || []).length ? `<small>${boyoq(x.izoh)}</small>` : ''}</div>`; }).join('')}</div>` : ''}</div>`;
    $('footer', e).className = ''; $('footer', e).innerHTML = `${this.xatolar.length ? '<button class="tug2" data-s="xatoq">Xatolarni qayta ishlash</button>' : ''}<button class="tug1" data-s="tamom">Tayyor</button>`; this.i = 0;
  }
};
