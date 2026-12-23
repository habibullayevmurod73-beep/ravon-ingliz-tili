/* Javobni tekshirish va xato sababini o'zbekcha tushuntirish. DOMga bog'liq emas. */
(function (root) {
  const SON = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
  const ONLIK = { 30: 'thirty', 40: 'forty', 50: 'fifty', 60: 'sixty', 70: 'seventy', 80: 'eighty', 90: 'ninety', 100: 'hundred' };
  const IMLO = { color: 'colour', favorite: 'favourite', traveling: 'travelling', center: 'centre', practicing: 'practising', practice: 'practise', okay: 'ok', apologize: 'apologise', realized: 'realised', mom: 'mother', dad: 'father', neighbor: 'neighbour', tv: 'tv' };
  const BE = ['am', 'is', 'are', 'was', 'were', 'be', 'been'];
  const YORDAM = ['do', 'does', 'did', 'have', 'has', 'had', 'will', 'would', 'can', 'could', 'should', 'must'];
  const ART = ['a', 'an', 'the'];
  const PRED = ['in', 'on', 'at', 'to', 'for', 'of', 'from', 'by', 'with', 'about', 'under', 'next', 'near', 'off', 'up', 'out', 'after', 'since'];
  const OLM = ['i', 'me', 'my', 'he', 'him', 'his', 'she', 'her', 'we', 'us', 'our', 'they', 'them', 'their', 'you', 'your', 'it', 'its'];

  function tozala(s) {
    return String(s).toLowerCase()
      .replace(/[’‘ʻʼ`´]/g, "'").replace(/o'clock/g, 'oclock')
      .replace(/[^a-z0-9'\s-]/g, ' ').replace(/-/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  // 'd → would/had va 's → is/has ikki xil bo'lishi mumkin
  function yoy(s, d, z) {
    return tozala(s)
      .replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not').replace(/\bshan't\b/g, 'shall not')
      .replace(/\blet's\b/g, 'let us').replace(/n't\b/g, ' not').replace(/\b(\w+)'m\b/g, '$1 am')
      .replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/'d\b/g, ' ' + d)
      .replace(/\b(it|he|she|that|what|where|who|how|there|here|when|why|everything|this)'s\b/g, '$1 ' + z);
  }
  function sozlar(s, d = 'would', z = 'is') {
    return yoy(s, d, z).split(' ').filter(Boolean).flatMap(w => {
      w = w.replace(/^'+|'+$/g, '');
      if (/^\d+$/.test(w)) { const n = +w; if (n <= 20) return [SON[n]]; if (ONLIK[n]) return [ONLIK[n]]; if (n < 100) return [ONLIK[n - n % 10] || 'twenty', SON[n % 10]]; }
      return w ? [IMLO[w] || w] : [];
    });
  }
  // Bir xil ma'noli so'zlar: tarjimada ikkalasi ham to'g'ri (birinchisi – umumiy ko'rinishi)
  const SINONIM = [['big', 'large'], ['begin', 'start'], ['began', 'started'], ['shop', 'store'], ['film', 'movie'], ['ill', 'sick'], ['quickly', 'fast'], ['difficult', 'hard'], ['maybe', 'perhaps'], ['many', 'lots'], ['flat', 'apartment'], ['bike', 'bicycle'], ['photo', 'picture'], ['phone', 'telephone'], ['holiday', 'vacation'], ['autumn', 'fall'], ['autumn', 'fall'], ['like', 'enjoy'], ['repair', 'fix'], ['repaired', 'fixed'], ['speak', 'talk'], ['speaking', 'talking'], ['spoke', 'talked'], ['near', 'close'], ['buy', 'purchase'], ['finish', 'end'], ['finished', 'ended'], ['help', 'assist'], ['truck', 'lorry'], ['cinema', 'theater'], ['pupil', 'student'], ['physician', 'doctor'], ['everyone', 'everybody'], ['someone', 'somebody'], ['nobody', 'none'], ['also', 'too'], ['learn', 'study'], ['learning', 'studying'], ['job', 'work'], ['answer', 'reply'], ['small', 'little'], ['beautiful', 'pretty'], ['happy', 'glad'], ['kids', 'children'], ['kid', 'child'], ['listening', 'hearing'], ['shall', 'will'], ['town', 'city'], ['road', 'street'], ['rubbish', 'trash'], ['petrol', 'gas'], ['car', 'automobile']];
  const sinonim = (a, b) => SINONIM.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  const PAYT = /^(?:every (?:day|morning|evening|week|month|year)|yesterday|today|tomorrow|tonight|now|last (?:night|week|month|year|summer|sunday)|next (?:week|month|year|summer)|in the (?:morning|evening|afternoon)|at the moment|at the weekend|on (?:monday|tuesday|wednesday|thursday|friday|saturday|sunday))$/;
  /** Payt so'zi gap boshida ham, oxirida ham to'g'ri: bir xil tartibga keltiramiz */
  function paytSur(w) {
    for (const n of [3, 2, 1]) { if (w.length > n + 2 && PAYT.test(w.slice(0, n).join(' '))) return [...w.slice(n), ...w.slice(0, n)]; }
    return w;
  }
  function lev(a, b) {
    const m = a.length, n = b.length; let p = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
    return p[n];
  }
  const oxshash = (a, b) => a === b ? 0 : lev(a, b) <= Math.max(1, Math.floor(Math.max(a.length, b.length) / 3)) ? 0.7 : 1.1;
  function moslash(u, t) { // u – foydalanuvchi, t – to'g'ri
    const m = u.length, n = t.length, D = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) D[i][0] = i; for (let j = 1; j <= n; j++) D[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + oxshash(u[i - 1], t[j - 1]));
    const r = []; let i = m, j = n;
    while (i || j) {
      if (i && j && Math.abs(D[i][j] - D[i - 1][j - 1] - oxshash(u[i - 1], t[j - 1])) < 1e-9) { r.push(u[i - 1] === t[j - 1] ? { k: '=', u: u[i - 1], t: t[j - 1] } : { k: 'x', u: u[i - 1], t: t[j - 1] }); i--; j--; }
      else if (j && Math.abs(D[i][j] - D[i][j - 1] - 1) < 1e-9) { r.push({ k: '-', t: t[j - 1] }); j--; }
      else { r.push({ k: '+', u: u[i - 1] }); i--; }
    }
    return { narx: D[m][n], farq: r.reverse() };
  }
  // "U" jinsi noma'lum bo'lsa he ham, she ham to'g'ri
  function almash(s) {
    const q = m => s.replace(/\b(he|she|his|her|him|hers)\b/gi, w => { const r = m[w.toLowerCase()] || w; return /^[A-Z]/.test(w) ? r[0].toUpperCase() + r.slice(1) : r; });
    return [q({ he: 'she', his: 'her', him: 'her', she: 'he', her: 'his' }), q({ he: 'she', his: 'her', him: 'her', she: 'he', her: 'him' })];
  }
  function sabablar(farq, u, t, lugat, fel) {
    const r = [], qosh = (k, m) => { if (!r.some(x => x.m === m)) r.push({ k, m }); };
    if (u.length === t.length && [...u].sort().join() === [...t].sort().join())
      return [{ k: 'tartib', m: "Soʻzlar toʻgʻri, lekin tartibi boshqacha. Inglizchada: ega + feʼl + toʻldiruvchi + vaqt." }];
    for (const f of farq) {
      if (f.k === '-') {
        const w = f.t;
        if (ART.includes(w)) qosh('artikl', `«${w}» artikli tushib qolgan. Sanaladigan birlikdagi ot oldida a/an yoki the kerak.`);
        else if (BE.includes(w)) qosh('tobe', `«${w}» feʼli tushib qolgan. Inglizcha gap feʼlsiz boʻlmaydi.`);
        else if (YORDAM.includes(w)) qosh('yordam', `Yordamchi feʼl «${w}» tushib qolgan.`);
        else if (w === 'to') qosh('predlog', "«to» tushib qolgan.");
        else if (PRED.includes(w)) qosh('predlog', `«${w}» predlogi tushib qolgan.`);
        else if (w === 'not') qosh('yordam', "Gap inkor boʻlishi kerak: «not» tushib qolgan.");
        else qosh('tushgan', `«${w}» soʻzi tushib qolgan.`);
      } else if (f.k === '+') {
        const w = f.u;
        if (ART.includes(w)) qosh('artikl', `Bu yerda «${w}» artikli kerak emas.`);
        else if (BE.includes(w)) qosh('tobe', `«${w}» bu yerda ortiqcha.`);
        else if (PRED.includes(w)) qosh('predlog', `«${w}» bu yerda ortiqcha.`);
        else qosh('ortiqcha', `«${w}» soʻzi ortiqcha.`);
      } else if (f.k === 'x') {
        const a = f.u, b = f.t;
        if (ART.includes(a) && ART.includes(b)) qosh('artikl', b === 'an' ? "Unli tovush oldidan «an» keladi." : b === 'a' ? "Undosh tovush oldidan yoki birinchi marta aytilganda «a» keladi." : "Bu yerda aniq narsa haqida gap ketyapti: «the».");
        else if (BE.includes(a) && BE.includes(b)) qosh('tobe', `Bu ega va zamon bilan «${b}» ishlatiladi, «${a}» emas.`);
        else if (fel && felSabab(a, b, fel)) qosh('zamon', felSabab(a, b, fel));
        else if (YORDAM.includes(a) && YORDAM.includes(b)) qosh('yordam', `«${a}» emas, «${b}» kerak: ega va zamonga qarang.`);
        else if (PRED.includes(a) && PRED.includes(b)) qosh('predlog', `Bu yerda «${a}» emas, «${b}» ishlatiladi.`);
        else if (OLM.includes(a) && OLM.includes(b)) qosh('olmosh', `Olmosh shakli: «${a}» emas, «${b}».`);
        else if (b === a + 's' || b === a + 'es' || (a.endsWith('y') && b === a.slice(0, -1) + 'ies')) qosh('s', `«${b}»: oxiridagi -s tushib qolgan (he/she/it bilan feʼlda yoki koʻplikda).`);
        else if (a === b + 's' || a === b + 'es' || (b.endsWith('y') && a === b.slice(0, -1) + 'ies')) qosh('s', `«${b}»: bu yerda -s ortiqcha.`);
        else if (b === a + 'ed' || b === a + 'd' || b === a + a.slice(-1) + 'ed') qosh('zamon', `Oʻtgan zamon yoki 3-shakl kerak: «${b}».`);
        else if (/ing$/.test(b) && !/ing$/.test(a) && b.slice(0, 2) === a.slice(0, 2)) qosh('zamon', `Bu yerda -ing shakli kerak: «${b}».`);
        else if (/ing$/.test(a) && a.slice(0, 2) === b.slice(0, 2)) qosh('zamon', `Bu yerda -ing kerak emas: «${b}».`);
        else if (lev(a, b) <= 2 && b.length > 3 && !(lugat && lugat.has(a))) qosh('imlo', `Imlo: «${a}» emas, «${b}».`);
        else qosh('soz', `«${a}» emas, «${b}».`);
      }
    }
    return r.slice(0, 4);
  }
  /** Noto'g'ri fe'l shakllari adashtirilganmi: go / goed / gone o'rniga went */
  function felSabab(a, b, fel) {
    for (const f of fel) {
      const s = f.slice(0, 3).map(x => x.split('/')), i = s.findIndex(x => x.includes(b)); if (i < 0 || f[0] === 'be') continue;
      const boshqa = s.some((x, j) => j !== i && x.includes(a)), soxta = a === f[0] + 'ed' || a === f[0] + 'd' || a === f[0] + f[0].slice(-1) + 'ed';
      if (boshqa || soxta) return `Notoʻgʻri feʼl: ${f.slice(0, 3).join(' – ')}. Bu yerda ${['1', '2', '3'][i]}-shakl kerak: «${b}».`;
    }
    return '';
  }
  /** javob, to'g'ri variantlar, {uz, lugat, fel} → {ok, deyarli, farq, sabab, togri} */
  function tekshir(javob, togri, q = {}) {
    let v = (Array.isArray(togri) ? togri : [togri]).flatMap(x => x.split(' / '));
    const asl = v[0];
    if (q.uz && /(^|[\s"«])U(ning|ni|nga|lar)?\b/i.test(q.uz) && !/\((ayol|erkak)/i.test(q.uz)) v = v.concat(v.flatMap(almash));
    let eng = null;
    for (const x of new Set(v)) for (const d of ['would', 'had']) for (const z of ['is', 'has']) {
      const u = sozlar(javob, d, z), t = sozlar(x, d, z), m = moslash(u, t);
      if (!eng || m.narx < eng.narx) eng = { ...m, u, t, togri: x };
      if (!m.narx) break;
    }
    if (!eng.narx) return { ok: true, farq: eng.farq, sabab: [], togri: eng.togri || asl };
    const xt = eng.farq.filter(f => f.k !== '=');
    // o'zbekcha gap artiklni bildirmaydi: tarjimada a/an o'rniga the ham mumkin
    if (q.uz && !q.qattiq && xt.every(f => f.k === 'x' && f.u === 'the' && (f.t === 'a' || f.t === 'an')))
      return { ok: true, deyarli: true, farq: eng.farq, sabab: [{ k: 'artikl', m: `«the» ham mumkin, agar aniq narsa haqida gapirsangiz. Darsdagi variant: «${xt[0].t}».` }], togri: eng.togri };
    if (q.uz && !q.qattiq) {
      // payt so'zining o'rni
      if (paytSur(eng.u).join(' ') === paytSur(eng.t).join(' ')) return { ok: true, deyarli: true, farq: eng.farq, sabab: [{ k: 'artikl', m: 'Payt soʻzi gap boshida ham, oxirida ham kelishi mumkin.' }], togri: eng.togri };
      // tushirib qoldirsa bo'ladigan «that»
      if (xt.every(f => (f.k === '-' && f.t === 'that') || (f.k === '+' && f.u === 'that')) && eng.t.some(w => /^(think|thought|know|knew|said|say|hope|told|believe|sure|glad|sorry|afraid|person|man|film|book|thing)$/.test(w))) return { ok: true, deyarli: true, farq: eng.farq, sabab: [{ k: 'artikl', m: 'Bu yerda «that» ni qoʻysa ham, qoʻymasa ham boʻladi.' }], togri: eng.togri };
      const sn = xt.filter(f => f.k === 'x' && sinonim(f.u, f.t));
      if (sn.length && sn.length === xt.length) return { ok: true, deyarli: true, farq: eng.farq, sabab: [{ k: 'artikl', m: `Maʼnosi toʻgʻri. Darsdagi soʻz: «${sn[0].t}», siz «${sn[0].u}» yozdingiz.` }], togri: eng.togri };
    }
    const uzoq = eng.t.length > 2 && eng.farq.filter(f => f.k === '=').length / eng.t.length < 0.4;
    const sabab = uzoq ? [{ k: 'soz', m: 'Javobingiz namunadan ancha farq qiladi. Namunani tinglab, ovoz chiqarib takrorlang.' }] : sabablar(eng.farq, eng.u, eng.t, q.lugat, q.fel);
    const xato = eng.farq.filter(f => f.k !== '=');
    const deyarli = !q.qattiq && xato.length === 1 && xato[0].k === 'x' && xato[0].t.length >= 4 && lev(xato[0].u, xato[0].t) === 1 && sabab.length > 0 && sabab.every(s => s.k === 'imlo');
    return { ok: deyarli, deyarli, farq: eng.farq, sabab, togri: eng.togri, narx: eng.narx, uzoq };
  }
  /** Og'zaki nutq: qancha so'z to'g'ri aytilgan */
  function nutq(eshitilgan, togri) {
    let eng = null;
    for (const e of [].concat(eshitilgan)) for (const d of ['would', 'had']) for (const z of ['is', 'has']) {
      const u = sozlar(e, d, z), t = sozlar(togri, d, z), m = moslash(u, t), b = m.farq.filter(f => f.k === '=').length / Math.max(t.length, 1);
      if (!eng || b > eng.ball) eng = { ball: b, farq: m.farq, matn: e };
    }
    return eng || { ball: 0, farq: [], matn: '' };
  }
  const api = { tekshir, nutq, sozlar, lev };
  if (typeof module !== 'undefined') module.exports = api; else root.TEKSHIR = api;
})(this);
