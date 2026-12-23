/* Writing va Speaking bali: hisoblash (js/ball.js) natijasini tushuntirib ko'rsatish, tarix, imtihon kabi suhbat */
'use strict';
const IB = {
  J: null, D: null, p: null,
  yukla() {
    return this.p = this.p || Promise.all([fetch(`data/ball.json?v=${VER}`).then(r => { if (!r.ok) throw Error(r.status); return r.json(); }), Lugat.yukla()]).then(([j]) => {
      const X = new Map(); this.J = j; this.D = { daraja: BALL.darajaOl(Lugat), xato: g => { const k = g.replace(/[.!?"”]+$/, ''); if (!X.has(k)) X.set(k, ERKIN.tahlil(k, 0, FELLAR).xatolar); return X.get(k); } };
    }).catch(e => { this.p = null; throw e; });
  },
  yaz(q, id, um, k, oz) { const s = IE.hol(), e = [kunRaqam(), id, um, k]; if (oz) e.push(1); s[q].push(e); if (s[q].length > 120) s[q].shift(); saqla(); },
  tarix(q, id) { return IE.hol()[q].filter(x => x[1] === id).map(x => x[2]); },
  ohir(a) { const v = a.slice(-3).map(x => x[2]); return v.length ? v.reduce((x, y) => x + y, 0) / v.length : 0; },
  /** Writing: Task 2 ikki baravar og'ir; Speaking: oxirgi uch suhbat o'rtachasi */
  um(q) { const s = IE.hol(); if (q === 'gb') return BALL_Y(this.ohir(s.gb)); const t = f => this.ohir(s.yb.filter(x => f(IELTS.yozish[x[1] - 1]?.t))), a = t(z => z && z !== 't2'), b = t(z => z === 't2'); return BALL_Y(a && b ? (a + 2 * b) / 3 : a || b); }
};
const BALL_Y = x => Math.round(x * 2) / 2;
const MZ = { tr: ['Topshiriqni bajarish', 'Task Response'], cc: ['Bogʻliqlik', 'Coherence & Cohesion'], lr: ['Soʻz boyligi', 'Lexical Resource'], gr: ['Grammatika', 'Grammatical Range & Accuracy'], fl: ['Ravonlik', 'Fluency & Coherence'], pr: ['Talaffuz', 'Pronunciation'] };
/* har mezon uchun keyingi qadam: [shu balldan past bo'lsa, maslahat] */
const KEY_Q = {
  tr: [[5, 'Avval hajmni toʻldiring va savolning *har bir* qismiga alohida xatboshi yozing.'], [6.5, 'Har fikrni toʻliq oching: fikr → sabab → misol → natija. Bitta fikrga 3–4 gap yetarli.'], [9, 'Fikringizni kirishda ayting va oxirigacha oʻzgartirmang. Umumiy gaplar oʻrniga aniq misol bering.']],
  cc: [[5, 'Matnni 4–5 xatboshiga boʻling: kirish, ikki asosiy qism, xulosa.'], [6.5, 'Har xatboshini asosiy fikr bilan boshlang. Keyingi gaplarda *this, these, such* bilan oldingi gapga ulang.'], [9, 'Bogʻlovchini kamroq, lekin aniqroq ishlating. Gaplar mazmunan oʻzi ulansin.']],
  lr: [[5, 'Mavzu soʻzlarini oʻrganing: har mavzudan 15 ta ibora yetarli boshlanish boʻladi.'], [6.5, 'Bir soʻzni takrorlamang va tayyor birikmalardan foydalaning: *play a key role, a growing number of*.'], [9, 'Kamroq uchraydigan, lekin aniq soʻzni tanlang. Birikmasini misol bilan yodlang.']],
  gr: [[5, 'Avval sodda gapni xatosiz yozing: ega + kesim + toʻldiruvchi. Zamon va *-s* ni har gapda tekshiring.'], [6.5, 'Har xatboshida 2 ta murakkab gap boʻlsin: *although, which, if, because*. Yozib boʻlgach, artikllarni tekshiring.'], [9, 'Xatosiz gaplar sonini oshiring: oxirgi 4 daqiqani faqat tekshirishga ajrating.']],
  fl: [[5, 'Qisqa javobni choʻzing: javob + *because* + misol. Jim qolsangiz, *Let me think…* deng.'], [6.5, 'Bir mavzuda 2 daqiqa toʻxtamay gapirishni har kuni mashq qiling.'], [9, 'Tezlikni emas, tekis oqimni saqlang. *Actually, mind you, that said* kabi tabiiy bogʻlovchilarni qoʻshing.']],
  pr: [[5, 'Soʻz oxiridagi undoshlarni yutmang: *worked, months, asked*. Talaffuz boʻlimidan boshlang.'], [6.5, 'Muhim soʻzga urgʻu bering, qolganini yengil ayting. Diktorga ergashib takrorlang.'], [9, 'Gap ohangiga eʼtibor bering: savolda va sanashda koʻtariladi, tugaganda tushadi.']]
};
const keyQ = (k, b) => KEY_Q[k].find(x => b < x[0])?.[1] || KEY_Q[k].at(-1)[1];
const ibChiz = b => `<div class="bch" aria-hidden="true"><i style="width:${b / 9 * 100}%"></i></div>`;
/** Umumiy ball va mezon kartalari. M: [{k, b, ish:[…], yax:[…], son}] */
function ibKarta(um, M, matn, tarix) {
  const zaif = M.reduce((a, x) => x.b < a.b ? x : a, M[0]);
  return `<section class="bnat"><div class="bbosh"><div class="yul katta" aria-label="Taxminiy ball ${IE.b(um)}">${IE.b(um)}</div><div><h2>Taxminiy ball</h2><p>${matn}</p>${tarix.length > 1 ? `<p class="btar"><span>Ballaringiz:</span>${tarix.slice(-6).map(x => `<b>${IE.b(x)}</b>`).join('<i>→</i>')}</p>` : ''}</div></div>
    <div class="bkey"><small>Eng tez oʻstiradigan qadam · ${MZ[zaif.k][0]}</small><p>${boyoq(keyQ(zaif.k, zaif.b))}</p></div>
    ${M.map(x => `<div class="bmez"><div class="bms"><div><b>${x.nom || MZ[x.k][0]}</b><small lang="en">${x.en || MZ[x.k][1]}</small></div><strong>${x.b}</strong></div>${ibChiz(x.b)}${x.son ? `<p class="bson">${x.son}</p>` : ''}<ul class="tekr">${x.ish.map(m => `<li class="yoq">${ik('x')}<span>${boyoq(m)}</span></li>`).join('')}${x.yax.map(m => `<li class="ha">${ik('ok')}<span>${boyoq(m)}</span></li>`).join('')}</ul></div>`).join('')}</section>`;
}
const son1 = x => (Math.round(x * 10) / 10).toString().replace('.', ',');
const xatoR = X => X.length ? `<div class="xr">${X.map(x => `<div><s>${h(x.a)}</s><b>${h(x.b)}</b><small>${boyoq(x.izoh)}</small></div>`).join('')}</div>` : '<p class="yx">Koʻp uchraydigan xatolar topilmadi.</p>';

/* ---------- Writing ---------- */
const ieTur = y => y.t === 't2' ? 't2' : y.t === 'gt' ? 'gt' : 't1';
const ieSav = y => [...y.i, ...(y.b || []), y.d ? JSON.stringify([y.d.q, y.d.x, y.d.bosh]) : ''].join(' ');
/** Task 1: inshodagi raqamlardan grafikda yo'qlari */
function ieRaqam(m, y) {
  if (y.t !== 'ac' || !y.d || ['jarayon', 'xarita'].includes(y.tur)) return [];
  const R = [], yur = a => Array.isArray(a) ? a.forEach(yur) : (String(a).match(/\d+(?:\.\d+)?/g) || []).forEach(x => R.push(+x)); yur([y.d.q, y.d.x || [], y.d.bosh || [], y.i]);
  const qat = y.d.q.map(q => (Array.isArray(q[1]) ? q[1] : q).flat(2).filter(x => /^[\d.]+%?$/.test(String(x))).map(parseFloat)), F = new Set(R); qat.forEach(q => q.forEach((a, i) => q.forEach((b, j) => { if (i < j) { F.add(Math.abs(a - b)); F.add(a + b); } }))); (qat[0] || []).forEach((_, i) => { const u = qat.map(q => q[i]).filter(x => x !== undefined); u.forEach((a, k) => u.forEach((b, l) => { if (k < l) { F.add(Math.abs(a - b)); F.add(a + b); } })); });
  const V = [...F], aslida = m.replace(/(\d),(\d{3})\b/g, '$1$2').match(/\d+(?:\.\d+)?/g) || []; return [...new Set(aslida)].filter(x => { const n = +x; return n > 10 && !V.some(v => Math.abs(v - n) <= Math.max(2, v > 1000 && v < 2100 ? 0 : v * .05)); });
}
/** t: ieYozTahlil natijasi → ball va mezon kartalari */
function ieYozBall(m, y, t) {
  const yo = new Set(t.R.filter(x => !x.ok).map(x => x.k)), q = { tr: 0, cc: 0, lr: 0, gr: 0 }, bor = (k, z, v) => { if (yo.has(k)) q[z] -= v; }, raq = ieRaqam(m, y); let chek = 0;
  bor('xatb', 'cc', .5); bor('bog', 'cc', .4); bor('xulosa', 'tr', .4); bor('misol', 'tr', .3); bor('fikr', 'tr', .7); bor('shaxs', 'tr', .3); bor('murojaat', 'tr', .4); bor('xayr', 'tr', .4); bor('royxat', 'tr', .5); bor('uslub', y.t === 'gt' ? 'tr' : 'lr', .3); bor('takr', 'lr', .2); if (raq.length > 1) q.tr -= .7;
  if (yo.has('umum') || yo.has('raqam')) chek = 5; else if (yo.has('fikr')) chek = 6;
  const r = BALL.yoz(m, { tur: ieTur(y), savol: ieSav(y) }, IB.D, { ...IB.J }, { ...q, chek }), J = IB.J, N = Math.max(1, r.b._n), ol = z => t.R.filter(x => x.z === z), x100 = t.X.length / N * 100, im100 = t.imlo.length / N * 100, k2 = r.b.k2 * 100, O = J.O[y.t === 't2' ? 't2' : 't1'];
  const kart = (k, i, qosh = [], son = '') => ({ k, b: r.k[i], son, ish: [...qosh, ...ol(k).filter(x => !x.ok).map(x => x.m)], yax: ol(k).filter(x => x.ok).map(x => x.m).slice(0, 2) });
  const M = [kart('tr', 0, [...(r.og.includes('mavzu') ? ['Matn topshiriq mavzusiga mos emasga oʻxshaydi: undagi asosiy soʻzlar uchramadi'] : r.og.includes('mavzu?') ? ['Topshiriqdagi asosiy soʻzlar kam uchradi: savolga toʻliq javob berganingizni tekshiring'] : []), ...(r.og.includes('takror') ? ['Bir xil gaplar qayta koʻchirilgan, ular hisobga kirmadi'] : []), ...(raq.length ? [`Grafikda koʻrinmagan raqam: *${raq.slice(0, 5).join(', ')}* – yana bir solishtiring`] : [])]), kart('cc', 1), kart('lr', 2, t.imlo.length ? [`${t.imlo.length} ta soʻzning imlosi shubhali (pastda roʻyxati bor)`] : [], `Kam uchraydigan soʻzlar: ${Math.round(k2)}%. 7 ball olganlarda ${Math.round(O[2][1])}%.`), kart('gr', 3, [], `100 soʻzga ${son1(x100)} ta xato. 7 ball olganlarda ${son1(O[2][2])} ta.`)];
  if (y.t !== 't2') M[0].en = 'Task Achievement'; if (!t.imlo.length) M[2].yax.unshift('Imlo xatosi topilmadi'); if (!t.X.length) M[3].yax.unshift('Koʻp uchraydigan grammatik xato topilmadi'); else M[3].ish.unshift(`${t.X.length} ta grammatik xato topildi (pastda tuzatilgani bor)`);
  const T = [['Soʻz soni', r.n, 0], ['Nodir soʻz, %', Math.round(k2), 1], ['Xato, 100 soʻzga', son1(x100), 2], ['Imlo, 100 soʻzga', son1(im100), 3]];
  return { ...r, M, raq, jad: GRAF.jadval({ bosh: ['', 'Siz', '5,5 gacha', '6–6,5', '7–7,5', '8–9'], q: T.map(([a, b, i]) => [a, b, ...O.map(o => i > 1 ? son1(o[i]) : Math.round(o[i]))]) }) };
}
/** Namuna javobdan ko'chirilganmi: 6 so'zli bo'laklar ulushi */
const ieKochir = (m, y) => { const q = s => s.toLowerCase().match(/[a-z']+/g) || [], A = q(y.n.join(' ')), B = q(m), S6 = new Set(); for (let i = 0; i + 6 <= A.length; i++) S6.add(A.slice(i, i + 6).join(' ')); let k = 0, n = 0; for (let i = 0; i + 6 <= B.length; i++) { n++; if (S6.has(B.slice(i, i + 6).join(' '))) k++; } return n ? k / n : 0; };
function ieYozNatija(m, y, t) {
  const koch = y.n.length ? ieKochir(m, y) : 0, r = ieYozBall(m, y, t), bosh = koch > .35 ? `<div class="ogoh"><b>Bu matn namuna javobdan olingan.</b> Ball faqat oʻzingiz yozgan insho uchun qoʻyiladi. Namunani yoping va oʻz soʻzingiz bilan yozib koʻring.</div>` : r.bemani ? `<div class="ogoh"><b>Matnni toʻliq tushunib boʻlmadi.</b> Inglizcha, toʻliq gaplar bilan yozilganini tekshiring.</div>` : '';
  if (koch <= .35) { const s = IE.hol(); s.y[y.id].b = r.um; IB.yaz('yb', y.id, r.um, r.k); }
  return `${bosh}${koch > .35 ? '' : ibKarta(r.um, r.M, r.n < (y.t === 't2' ? 250 : 150) ? 'Soʻz soni yetmagani uchun ball pasaydi.' : `Haqiqiy imtihonda <b>${IE.b(Math.max(1, r.um - 1))}–${IE.b(Math.min(9, r.um + 1))}</b> oraligʻida chiqishi mumkin.`, IB.tarix('yb', y.id))}
    <section><h3>${t.X.length ? `${t.X.length} ta grammatik xato` : 'Grammatika'}</h3>${xatoR(t.X)}${t.imlo.length ? `<h3>Imlosini tekshiring</h3><p class="izoh">Bu soʻzlar lugʻatda topilmadi: xato yozilgan yoki atoqli ot boʻlishi mumkin.</p><div class="ibr">${t.imlo.slice(0, 20).map(x => `<span>${h(x)}</span>`).join('')}</div>` : ''}</section>
    <section><h3>Siz va haqiqiy insholar</h3><p class="izoh">Baholangan ${y.t === 't2' ? 'Task 2' : 'Task 1'} insholarining oʻrtacha koʻrsatkichlari. Ustunlar olingan ball boʻyicha. Nodir soʻz – eng koʻp ishlatiladigan 2000 ta soʻzdan tashqaridagisi.</p>${r.jad}</section>
    <details class="nam"><summary>Ball qanday hisoblanadi?</summary><p>Dastur matndan 50 ga yaqin belgini oʻlchaydi: hajm, xatolar, soʻz darajasi, gap tuzilishi, bogʻlovchilar. Ularning vazni insonlar baholagan ${Math.round(IB.J.N / 100) / 10} ming inshoda sozlangan.</p><p>Sinovda dastur avval koʻrmagan 113 ta IELTS inshosi baholandi. 10 tadan 8 tasida farq 1 balldan oshmadi. Task 2 da aniqroq, Task 1 da qoʻpolroq ishlaydi.${y.t === 'gt' ? ' Sozlashda xatlar boʻlmagan, shuning uchun xat bali eng taxminiysi.' : ''}</p><p>Dastur dalillaringiz mantiqini va fikr toʻgʻriligini tushunmaydi. 8 va 9 ballni juda kam qoʻyadi. Imtihondan oldin bitta inshoni oʻqituvchiga ham koʻrsating.</p></details>
    <section><h3>Ikkinchi fikr kerakmi?</h3><p class="izoh">Mazmunini ham baholatish uchun topshiriqni AI ilovaga (Claude, ChatGPT, Gemini) joylang. Uning bahosi ham taxminiy.</p><button class="tug2" data-iy="ai">AI uchun nusxalash</button></section>`;
}

/* ---------- Speaking: o'z-o'zini baholash (nutqni tanimaydigan qurilmalar uchun) ---------- */
const OZB = {
  fl: [[4, 'Tez-tez va uzoq toʻxtadim, gaplarim qisqa boʻldi'], [5, 'Gapirdim, lekin sekin: soʻz qidirib, koʻp takrorladim'], [6, 'Uzun javob berdim, baʼzan toʻxtab qoldim'], [7, 'Qiynalmay uzoq gapirdim, kam toʻxtadim'], [8, 'Ravon gapirdim, faqat fikrni oʻylab toʻxtadim']],
  lr: [[4, 'Faqat eng oddiy soʻzlar, koʻp soʻz yetishmadi'], [5, 'Tanish mavzuga soʻzim yetdi, notanishiga yetmadi'], [6, 'Har mavzuda gapira oldim, baʼzan soʻzni xato tanladim'], [7, 'Kam uchraydigan soʻz va iboralar ham ishlatdim'], [8, 'Istagan fikrimni aniq soʻz bilan aytdim']],
  gr: [[4, 'Qisqa sodda gaplar, deyarli har birida xato bor'], [5, 'Sodda gaplar toʻgʻri, murakkablari xato chiqdi'], [6, 'Sodda va murakkab gaplar aralash, xatolar bor'], [7, 'Koʻp gapim xatosiz, tuzilishi har xil'], [8, 'Xato deyarli yoʻq']],
  pr: [[4, 'Yozuvda koʻp soʻzimni oʻzim ham zoʻrgʻa tushundim'], [5, 'Umuman tushunarli, lekin koʻp soʻz xato aytilgan'], [6, 'Tushunarli, ayrim soʻzlar xato'], [7, 'Oson tushuniladi, urgʻu va ohang bor'], [8, 'Butunlay tushunarli va tabiiy']]
};
const ieOz = id => `<div class="ozb" data-oz="${id}">${Object.entries(OZB).map(([k, v]) => `<fieldset><legend>${MZ[k][0]}</legend>${v.map(([b, m]) => `<label><input type="radio" name="oz-${k}" value="${b}"><span>${m}</span></label>`).join('')}</fieldset>`).join('')}<div class="ozn" aria-live="polite"><p class="izoh">Toʻrttala mezondan bittadan tanlang, ball chiqadi.</p></div></div>`;
$('#app').addEventListener('change', e => { const K = e.target.closest('.ozb'); if (!K) return; const v = Object.keys(OZB).map(k => +$(`[name=oz-${k}]:checked`, K)?.value || 0); if (v.some(x => !x)) return; const r = BALL.taqsim(v, 1), id = +K.dataset.oz; $('.ozn', K).innerHTML = `<div class="ibum"><small>Oʻz bahoingiz</small><b>${IE.b(r.um)}</b></div>`; const s = IE.hol().gb; if (K.dataset.yoz) s.pop(); K.dataset.yoz = 1; IB.yaz('gb', id, r.um, r.k, 1); });

/* ---------- Speaking: tinglash va ball ---------- */
const OQI = ['I thought the weather would be better this Thursday.', 'She usually works in a small village near the river.', 'The woman wore a warm coat and gloves all winter.', 'Young people should learn to think for themselves.', 'He bought a large bottle of fresh orange juice.', 'My brother lives in a quiet street behind the museum.', 'This ship is much bigger than the boat we saw yesterday.', 'Could you show me how to measure the temperature?', 'They had already finished the project before the meeting.', 'It is important to breathe deeply when you feel nervous.', 'The government decided to build a new bridge across the valley.', 'Both of my parents enjoy watching films at the weekend.', 'We walked through the old market and bought some bread.', 'The teacher asked us to finish the exercise at home.'];
/** Uzluksiz tinglash: to'xta() chaqirilguncha davom etadi. Natija: {m, sek, pauza, xato} */
function ieQuloq(jonli, tirik) {
  let tugat = false, bosh = 0, oxir = 0, pauza = 0, xato = '', matn = [];
  const p = (async () => {
    let bosh0 = 0;
    while (!tugat && tirik() && bosh0 < 60) {
      const r = await Nutq.tingla(t => { const n = Date.now(); if (!bosh) bosh = n - 600; else if (n - oxir > 2200) pauza += n - oxir - 900; oxir = n; jonli([...matn, t].join(' ')); }, true); bosh0++;
      if (r.matnlar) matn.push(r.matnlar[0].trim()); else if (!['no-speech', 'aborted'].includes(r.xato)) { xato = r.xato; break; } else if (!tugat) await new Promise(h => setTimeout(h, 250));
    }
  })();
  return { p, async toxta() { tugat = true; Nutq.toxta(); await Promise.race([p, new Promise(h => setTimeout(h, 2500))]); Nutq.bekor(); return { m: matn.join(' ').replace(/\s+/g, ' ').trim(), sek: bosh ? Math.max(1, (oxir - bosh) / 1000) : 0, pauza: pauza / 1000, xato }; }, bekor() { tugat = true; Nutq.bekor(); } };
}
const ieRangli = (asl, xato) => { const X = [...xato]; return asl.split(' ').map(w => { const k = w.toLowerCase().replace(/[^a-z']/g, ''), i = X.indexOf(k); if (i < 0) return `<span class="ok">${h(w)}</span>`; X.splice(i, 1); return `<span class="no">${h(w)}</span>`; }).join(' '); };
/** Talaffuz tekshiruvi: 5 gapni o'qish → {f: 0–1 | null, xato: [so'z]} */
async function ieOqit(E, tirik, bos) {
  const G = aral(OQI).slice(0, 5), F = [], XS = [];
  for (let i = 0; i < G.length; i++) {
    let eng = null;
    for (;;) {
      E.innerHTML = `<div class="yol"><i style="width:${i / G.length * 100}%"></i></div><small class="simp">Talaffuz tekshiruvi · ${i + 1}/${G.length}</small><div class="simq"><p lang="en" class="oqg">${eng ? `<span class="nut">${ieRangli(G[i], eng.xato)}</span>` : h(G[i])}</p></div>${eng ? `<p class="jonli">${eng.f > .99 ? 'Hammasi tushunarli!' : `${Math.round(eng.f * 100)}% tushunildi. Qizil soʻzlar tanilmadi.`}</p><button class="tug1" data-is="k">${i < G.length - 1 ? 'Keyingi gap' : 'Ballni koʻrish'}</button><button class="tug2 mt" data-is="g">Yana oʻqish</button>` : `<p class="izoh">Tugmani bosing va gapni ovoz chiqarib oʻqing.</p><button class="mikb" data-is="g">${ik('mik')}<span>Oʻqish</span></button><p class="jonli"></p><button class="tug2" data-is="t">Talaffuzsiz tugatish</button>`}`;
      const a = await bos(); if (!tirik()) return null; if (a === 't') return { f: null, xato: [] }; if (a === 'k') break; if (a !== 'g') continue;
      const B = $('.mikb', E); if (B) { B.classList.add('yoz'); $('span', B).textContent = 'Tinglayapman…'; } else $('.jonli', E).textContent = 'Tinglayapman…';
      const r = await Nutq.tingla(t => { const j = $('.jonli', E); if (j) j.textContent = t; }); if (!tirik()) return null;
      if (r.xato) { xabar(Nutq.sabab(r.xato)); if (!['no-speech', 'aborted'].includes(r.xato)) return { f: null, xato: [] }; continue; }
      const n = BALL.moslik(G[i], r.matnlar[0]); if (!eng || n.f > eng.f) eng = n;
    }
    F.push(eng.f); XS.push(...eng.xato.filter(w => w.length > 2));
  }
  return { f: F.reduce((a, x) => a + x, 0) / F.length, xato: [...new Set(XS)] };
}
/** Suhbat natijasi: A – javoblar, tal – talaffuz */
function ieGapNatija(g, A, tal) {
  const r = BALL.gap(A, tal?.f ?? null, IB.D), bor = tal?.f != null, juda = r.n < 60, d = r.sek / 60, qis = A.filter(x => x.p !== 2 && x.m && x.m.split(' ').length < (x.p === 1 ? 12 : 25)).length, jim = A.filter(x => !x.m).length, p2 = A.find(x => x.p === 2), p2n = p2?.m ? p2.m.split(' ').length : 0, X = []; for (const a of A) if (a.m) for (const x of IB.D.xato(a.m)) if (!X.some(z => z.a === x.a)) X.push(x);
  X.forEach(x => { S.tur[x.tur] = (S.tur[x.tur] || 0) + 1; });
  const M = [
    { k: 'fl', son: `${r.tez} soʻz/daqiqa, jami ${r.n} soʻz. Tadqiqotda 7 ball olganlar bir suhbatda oʻrtacha 1120, 5 ball olganlar 760 soʻz aytgan.`, ish: [...(jim ? [`${jim} ta savolga javob eshitilmadi`] : []), ...(qis ? [`${qis} ta javob juda qisqa: sabab yoki misol qoʻshing`] : []), ...(p2n && p2n < 130 ? [`Kartochka boʻyicha ${p2n} soʻz aytdingiz: 180–220 soʻzga yetkazing`] : []), ...(r.pz / Math.max(1, r.sek) > .15 ? [`Uzoq pauzalar: vaqtning ${Math.round(r.pz / r.sek * 100)}%`] : []), ...(r.tak > 1 ? ['Bir soʻzni ketma-ket takrorlash koʻp: *I I, the the*'] : [])], yax: [...(r.tez >= 115 ? ['Gapirish tezligi yaxshi'] : []), ...(p2n >= 170 ? ['Kartochkada yetarli uzoq gapirdingiz'] : [])] },
    { k: 'lr', son: `${r.xil} xil soʻz ishlatdingiz.`, ish: r.mat < .78 && r.n > 60 ? ['Bir xil soʻzlar koʻp qaytarilgan: sinonim va iboralar qoʻshing'] : [], yax: r.mat >= .82 ? ['Soʻzlar xilma-xil'] : [] },
    { k: 'gr', son: `${X.length} ta xato topildi. Murakkab gap belgisi (because, which, if…): 100 soʻzga ${son1(r.erg)} ta.`, ish: r.erg < 2.5 && r.n > 60 ? ['Gaplar sodda: *because, although, which, if* bilan ulang'] : [], yax: r.erg >= 4.5 ? ['Murakkab gaplar yetarli'] : [] },
    ...(bor ? [{ k: 'pr', son: `Oʻqigan gaplaringizning ${Math.round(tal.f * 100)}% soʻzi aniq tanildi.`, ish: tal.xato.length ? [`Tanilmagan soʻzlar: *${tal.xato.slice(0, 8).join(', ')}*`] : [], yax: tal.f > .95 ? ['Soʻzlaringiz tushunarli'] : [] }] : [])
  ].map((x, i) => ({ ...x, b: r.k[i] }));
  const bosh = r.n < 5 ? '' : ibKarta(r.um, M, juda ? 'Juda kam gapirdingiz, shuning uchun ball past va ishonchsiz.' : `Haqiqiysi 1 ballgacha farq qilishi mumkin, baʼzan koʻproq.${bor ? '' : ' Talaffuz tekshirilmadi, ball uch mezondan.'}`, (IB.yaz('gb', g.id, r.um, r.k), IB.tarix('gb', g.id)));
  return `${bosh || '<div class="ogoh"><b>Ovozingiz eshitilmadi.</b> Mikrofonga ruxsat berilganini va internet borligini tekshirib, yana urinib koʻring.</div>'}${r.n < 5 ? '' : `<section><h3>${X.length ? `${X.length} ta xato` : 'Xatolar'}</h3>${xatoR(X)}</section><details class="nam"><summary>Javoblaringiz matni</summary>${A.map(x => `<p lang="en"><b>${h(x.q)}</b><br>${x.m ? h(x.m) : '<i>—</i>'}</p>`).join('')}</details>
    <details class="nam"><summary>Ball qanday hisoblanadi?</summary><p>Telefon nutqingizni matnga aylantiradi. Dastur tezlik, pauza, javob uzunligi, soʻz xilma-xilligi, xatolar va gap tuzilishini oʻlchaydi. Chegaralar IELTS buyurtmasi bilan qilingan ikki tadqiqotdagi raqamlarga tayanadi (Seedhouse 2014, Kang 2023).</p><p>Bu hisob haqiqiy imtihon yozuvlarida sinalmagan, shuning uchun Writing balidan qoʻpolroq. Talaffuzda faqat soʻzlar tanilishi oʻlchanadi, ohang va urgʻu emas. Ball oʻsishini kuzatish uchun ishlating.</p><p>Nutqni matnga brauzer xizmati aylantiradi (Chrome da ovoz Google serveriga boradi). Dastur ovozingizni saqlamaydi.</p></details>`}`;
}

/* ---------- Speaking: imtihon kabi suhbat ---------- */
let ieSimN = 0;
async function ieSim(g) {
  const E = $('#sim'), id = 'is' + ik2(g.id), men = ++ieSimN, tirik = () => men === ieSimN && E.isConnected; if (!E) return; let ovozli = false, balli = false, t0 = 0, Q1 = null; const A = [];
  const Q = [...g.p1.flatMap(([t, q]) => q.map(x => ({ n: 1, p: 'Part 1', t, q: x, s: 30 }))), { n: 2, p: 'Part 2', kart: 1, q: g.p2[0] }, { n: 1, p: 'Part 2', t: 'Qoʻshimcha savol', q: g.ox, s: 20 }, ...g.p3.map(x => ({ n: 3, p: 'Part 3', t: 'Muhokama', q: x, s: 60 }))];
  const bos = () => new Promise(r => { E.onclick = e => { const b = e.target.closest('[data-is]'); if (b) r(b.dataset.is); }; });
  E.innerHTML = `<div class="gapk"><small>Speaking · simulyatsiya</small><h1 lang="en">${h(g.en)}</h1><p>Imtihon oluvchi savol beradi, siz javob berasiz. Taxminan 12 daqiqa.${Nutq.bor ? ' Oxirida 4 mezon boʻyicha ball chiqadi.' : ''}</p><ul class="masl"><li>Part 1: har savolga 20–30 soniya</li><li>Part 2: 1 daqiqa tayyorgarlik, 2 daqiqagacha nutq</li><li>Part 3: har savolga 40–60 soniya</li>${Nutq.bor ? '<li>Oxirida 5 ta gap oʻqiysiz: talaffuz uchun</li>' : ''}</ul>${Nutq.bor ? `<button class="tug1" data-is="s">${ik('mik')} Ball bilan boshlash</button><button class="tug2" data-is="b">Ballsiz, ovozimni yozib</button><p class="izoh">Ball uchun internet va jim joy kerak. Mikrofonga yaqin gapiring.</p>` : '<button class="tug1" data-is="b">Boshlash</button><button class="tug2" data-is="o">Yozmasdan boshlash</button><p class="izoh">Bu brauzer nutqni matnga aylantira olmaydi. Ovozingiz yoziladi, oxirida uni eshitib, ballni oʻzingiz belgilaysiz. Avtomatik ball uchun Android telefonda Chrome oching.</p>'}</div>`;
  const tan = await bos(); if (!tirik()) return;
  if (tan === 's') { balli = true; const T = $('[data-is=s]', E); T.disabled = true; T.textContent = 'Tayyorlanmoqda…'; try { await IB.yukla(); } catch { balli = false; xabar('Ball maʼlumoti yuklanmadi. Ballsiz davom etamiz.'); } }
  if (tan === 'b') { try { await Yozgich.boshla(); ovozli = true; } catch { xabar('Mikrofonga ruxsat berilmadi. Yozmasdan davom etamiz.'); } } if (!tirik()) return; t0 = Date.now();
  const sana = async (bosh, oxir, orqaga) => { const s0 = Date.now(), i = setInterval(() => { const V = $('.simv', E); if (!V || !tirik()) return clearInterval(i); const s = (Date.now() - s0) / 1000; V.textContent = vaqtS(orqaga ? Math.max(0, oxir - s) : s); V.classList.toggle('yet', !orqaga && s >= bosh); if (orqaga && s >= oxir) { clearInterval(i); $('[data-is=k]', E)?.click(); } }, 250); const r = await bos(); clearInterval(i); return r; };
  // javobni tinglash: ekrandagi savol o'zgarmagan bo'lsa boshlanadi
  const tingla = () => { const H = $('.simh', E); if (!balli || !H) return; Q1 = ieQuloq(t => { const j = $('.simj', E); if (j) j.textContent = t.split(' ').slice(-14).join(' '); }, tirik); const q = Q1; H.innerHTML = `<em class="yozm">● Tinglayapman, gapiring</em>`; q.p.then(async () => { const r = Q1 === q && await q.toxta(); if (r && r.xato && tirik() && Q1 === q) { H.textContent = Nutq.sabab(r.xato); if (['not-allowed', 'service-not-allowed', 'audio-capture'].includes(r.xato)) balli = false; } }); };
  const ol = async x => { const q = Q1; Q1 = null; if (!balli && !q) return; const r = q ? await q.toxta() : { m: '', sek: 0, pauza: 0 }; A.push({ p: x.n, q: x.q, m: r.m, sek: r.sek, pauza: r.pauza }); };
  const quti = () => balli ? '<div class="simh"><span>Savolni eshiting…</span></div><p class="simj" lang="en"></p>' : '';
  for (let i = 0; i < Q.length; i++) {
    const x = Q[i], bar = `<div class="yol"><i style="width:${i / Q.length * 100}%"></i></div><small class="simp">${x.p}${x.t ? ' · ' + h(x.t) : ''}${ovozli ? '<em class="yozm">yozilmoqda</em>' : ''}</small>`;
    if (x.kart) {
      E.innerHTML = `${bar}${ieKart(g)}<p class="izoh">1 daqiqa tayyorlaning. Kalit soʻzlarni yozing, toʻliq gap yozmang.</p><textarea class="maydon" rows="4" lang="en" placeholder="Eslatmalar"></textarea><div class="simv">1:00</div><button class="tug1" data-is="k">Gapirishni boshlash</button>`; await sana(0, 60, true); if (!tirik()) return; const es = $('textarea', E).value;
      E.innerHTML = `${bar}${ieKart(g)}${es ? `<div class="qoi"><small>Eslatma</small><p style="white-space:pre-wrap">${h(es)}</p></div>` : ''}<div class="simv">2:00</div>${quti() || '<p class="izoh">Gapiring. 2 daqiqada imtihon oluvchi toʻxtatadi.</p>'}<button class="tug1" data-is="k">Tugatdim</button>`; tingla(); await sana(0, 120, true); if (!tirik()) return Q1?.bekor(); await ol(x); if (!tirik()) return; continue;
    }
    E.innerHTML = `${bar}<div class="simq">${balli ? `<button class="ovoz" data-is="q" aria-label="Savolni yana eshitish">${ik('ovoz')}</button>` : ovozT(x.q, id)}<button class="kich" data-is="m">Savolni oʻqish</button><p lang="en" hidden>${h(x.q)}</p></div><div class="simv">0:00</div>${quti()}<p class="izoh">Maqsad: ${x.s} soniya atrofida</p><button class="tug1" data-is="k">${i < Q.length - 1 ? 'Keyingi savol' : 'Tugatish'}</button>`;
    let navb = 0; const sora = () => { const B = $('.simq', E), men2 = ++navb; Ovoz.ayt(x.q, id).then(() => { if (men2 === navb && tirik() && B.isConnected && !Q1) tingla(); }); }; sora();
    for (;;) { const a = await sana(x.s * .6, 0, false); if (!tirik()) return Q1?.bekor(); if (a === 'm') { const p = $('.simq p', E); p.hidden = false; $('[data-is=m]', E).hidden = true; } else if (a === 'q') { Q1?.bekor(); Q1 = null; $('.simh', E).innerHTML = '<span>Savolni eshiting…</span>'; sora(); } else break; }
    Ovoz.toxta(); await ol(x); if (!tirik()) return;
  }
  const dav = (Date.now() - t0) / 1000, u = ovozli ? await Yozgich.tugat() : null; if (!tirik()) return; let tal = null; const soz = A.reduce((a, x) => a + (x.m ? x.m.split(' ').length : 0), 0);
  if (balli && soz >= 5) { tal = await ieOqit(E, tirik, bos); if (!tirik()) return; }
  IE.hol().g[g.id] = 1; gapSaqla(balli ? A.reduce((a, x) => a + x.sek, 0) : dav, balli ? soz : 0); bajar('ieg'); E.onclick = null;
  E.innerHTML = `<div class="yakun"><h2>Suhbat tugadi</h2><p>${vaqtS(dav)} davom etdi. Haqiqiy imtihon 11–14 daqiqa.</p></div>${A.length ? ieGapNatija(g, A, tal) : `${u ? `<section><h3>Yozuvingiz</h3><audio controls src="${u}"></audio><p class="izoh">Eshitib, uzoq pauza va takrorlangan soʻzlarni belgilang. Yozuv saqlanmaydi: sahifadan chiqsangiz oʻchadi.</p><a class="tug2" href="${u}" download="speaking-${g.id}">Yozuvni yuklab olish</a></section>` : ''}<section><h3>Oʻzingizni baholang</h3>${ieOz(g.id)}</section>`}<section><h3>Ikkinchi fikr: AI imtihon oluvchi</h3>${aiQadam('iegapai', g.id)}</section><a class="tug1" href="#/ielts/gap/${g.id}">Namuna javoblarni koʻrish</a>`; scrollTo(0, 0);
}
