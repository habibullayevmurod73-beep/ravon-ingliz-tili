/* Writing va Speaking uchun taxminiy ball.
   Matndan o'lchovlar olinadi (belgi), keyin inson baholagan insholarda topilgan vaznlar (data/ball.json) bilan ballga aylanadi.
   Vaznlarni topish: manba/ball/ (node belgilar.js → python ornat.py). Shu fayl ikkala joyda ham bir xil ishlaydi. */
(function (root) {
  const BOG = 'however|moreover|furthermore|in addition|additionally|also|therefore|thus|hence|as a result|consequently|for example|for instance|such as|on the other hand|on the one hand|by contrast|in contrast|nevertheless|nonetheless|firstly|secondly|thirdly|finally|to begin with|first of all|lastly|overall|in conclusion|to conclude|to sum up|in summary|as well as|instead|similarly|likewise|meanwhile|in particular|especially|in fact|indeed|besides|apart from|in other words|to illustrate|by comparison|in terms of|with regard to|regarding'.split('|');
  const ERG = 'because|although|though|even though|whereas|while|since|unless|if|when|whenever|until|before|after|so that|provided that|as long as|even if|despite|in spite of|which|who|whose|whom|where|that|whether|how|what|why'.split('|');
  const FUN = new Set('a an the and or but nor so yet of in on at by for with from to into onto over under about as than that this these those it its he him his she her they them their we us our you your i me my is are was were be been being am do does did have has had will would can could should may might must shall not no if when while because which who whom whose what where why how there here all any some each every both few more most much many other another such only also very too just then even still up down out off again further between through during before after above below one two'.split(' '));
  const NORAS = /\b(kids?|stuff|gonna|wanna|gotta|guys?|cool|awesome|lots of|yeah|ok|okay|super|crazy|thing is|a lot of things)\b/g, QISQ = /\b(?:\w+n['’]t|(?:i|you|we|they|he|she|it|that|there|what)['’](?:m|re|ve|ll|d))\b/g;
  // ingliz tilida deyarli uchramaydigan juftliklar («the of», «a is»): aralashtirilgan yoki ma'nosiz matn belgisi
  const GAYRI = / (?:the|a|an|my|our|their|your|his|its) (?=(?:the|a|an|of|in|on|at|to|for|with|from|by|and|or|but|is|are|was|were|be|been|have|has|had|which|because|if|it|they|we|he|she|i|as|than|will|would|can|should) )| (?:of|to|at|with|from|by|for) (?=(?:of|is|are|was|were|has|had|and|or|but|than|if) )/g;
  const soni = (s, L) => { let n = 0, x = 0; for (const w of L) { const m = s.split(' ' + w + ' ').length - 1; if (m) { n += m; x++; } } return [n, x]; };
  const orta = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, chet = a => { const m = orta(a); return Math.sqrt(orta(a.map(x => (x - m) ** 2))); };
  const cheg = (x, a, b) => Math.min(b, Math.max(a, x));
  /** Asosiy bo'laklar: xatboshi, gap, so'z */
  function bol(m) {
    m = String(m).replace(/\r/g, '').replace(/[’‘ʼ`´]/g, "'").replace(/[“”]/g, '"'); const P = m.split(/\n+/).map(x => x.trim()).filter(Boolean);
    const G = P.flatMap(p => p.match(/(?:[^.!?]|\.(?=\d|[a-z]\.))+(?:[.!?]+["')]*|$)/gi) || []).map(x => x.trim()).filter(x => /[a-z]/i.test(x)), W = m.toLowerCase().match(/[a-z]+(?:'[a-z]+)*(?:-[a-z]+)*|\d+(?:[.,]\d+)*%?/g) || [];
    return { m, P, G, W };
  }
  /** O'lchovlar. y: {tur:'t1'|'t2'|'gt', savol}, D: {daraja(w)→chastota o'rni|undefined, xato(gap)→[…]} */
  function belgi(matn, y, D) {
    const { m, P, G, W } = bol(matn), n = Math.max(1, W.length), H = W.filter(w => /^[a-z]/.test(w)), s = ' ' + H.join(' ').replace(/-/g, ' ') + ' ', N = Math.max(1, H.length), uz = G.map(g => (g.match(/[a-z0-9']+/gi) || []).length).filter(Boolean), gs = Math.max(1, G.length);
    const T = new Set(H), maz = H.filter(w => !FUN.has(w) && w.length > 2), MT = new Set(maz), ks = new Map(); H.forEach(w => ks.set(w, (ks.get(w) || 0) + 1));
    const nom = new Set((m.match(/(?<=[a-z,;] )[A-Z][a-z]+/g) || []).map(x => x.toLowerCase())), noma = [], dar = []; for (const w of MT) { const d = D.daraja(w); if (d !== undefined) dar.push(d); else if (!nom.has(w)) noma.push(w); } const kam = k => dar.filter(d => d > k).length / Math.max(1, MT.size);
    // so'z boyligi: 50 so'zlik oynada turli so'zlar ulushi
    let mat = 0; if (H.length >= 50) { const c = new Map(); let u = 0, a = 0, k = 0; H.forEach((w, i) => { const v = c.get(w) || 0; if (!v) u++; c.set(w, v + 1); if (i >= 50) { const e = H[i - 50], z = c.get(e) - 1; c.set(e, z); if (!z) u--; } if (i >= 49) { a += u / 50; k++; } }); mat = a / k; } else mat = T.size / N * .9;
    const [bn, bx] = soni(s, BOG), [en, ex] = soni(s, ERG), xato = []; for (const g of G) for (const x of D.xato(g)) xato.push(x);
    const re = r => (m.match(r) || []).length, rl = r => (s.match(r) || []).length, katta = G.filter(g => /^["'(]*[a-z]/.test(g)).length;
    const kerak = y.tur === 't2' ? 250 : 150, oxir = (P.at(-1) || '').toLowerCase(), sv = new Set((String(y.savol || '').toLowerCase().match(/[a-z]{4,}/g) || []).filter(w => !FUN.has(w) && !/^(write|about|give|reasons|answer|include|relevant|examples?|your|knowledge|experience|least|words|should|spend|minutes|task|topic|following|extent|agree|disagree|discuss|views|opinion|some|people|believe|think|many|summarise|information|selecting|reporting|main|features|make|comparisons|where|graph|chart|below|shows?)$/.test(w)));
    const oz = x => x.replace(/(ies|es|s|ing|ed|ly|er)$/, '').slice(0, 6), MO = new Set([...MT].map(oz)), mav = sv.size ? [...sv].filter(w => MO.has(oz(w))).length / sv.size : .6;
    const vs = (String(y.savol || '').toLowerCase().match(/[a-z']+/g) || []), kset = new Set(); for (let i = 0; i + 5 <= vs.length; i++) kset.add(vs.slice(i, i + 5).join(' ')); let kch = 0; for (let i = 0; i + 5 <= H.length; i++) if (kset.has(H.slice(i, i + 5).join(' '))) kch++;
    return {
      _n: W.length, _gy: ((' ' + G.map(g => (g.toLowerCase().match(/[a-z']+|\d+|[,;:()"]/g) || []).join(' ')).join(' . ') + ' ').match(GAYRI) || []).length / N * 100, _g: G.length, _p: P.length, _noma: noma, _xato: xato, _ks: ks, _s: s,
      soz: Math.log(n), nisb: cheg(n / kerak, .1, 1.6), kam_: Math.max(0, 1 - n / kerak), xatb: Math.min(P.length, 7), xat1: +(P.length < 2), xatok: +(P.length >= 4 && P.length <= 6),
      gap: Math.log(orta(uz) || 1), gapch: chet(uz) / (orta(uz) || 1), uzun: uz.filter(x => x > 40).length / gs, qisq: uz.filter(x => x < 7).length / gs,
      xil: T.size / Math.sqrt(2 * N), mat, uzs: orta(H.map(w => w.length)), h7: H.filter(w => w.length > 7).length / N, h10: H.filter(w => w.length > 10).length / N,
      dr: orta(dar.map(d => Math.log(d + 50))), k2: kam(2000), k5: kam(5000), k9: kam(9000), noma: Math.sqrt(noma.length / N * 100), xato: Math.sqrt(xato.length / N * 100),
      bog: bn / gs, bogx: Math.min(bx, 14), erg: en / gs, ergx: Math.min(ex, 14), verg: re(/,/g) / gs, nv: +(re(/[;:]/g) > 0), majh: rl(/ (?:is|are|was|were|be|been|being) (?:\w+ly )?\w+(?:ed|en|wn|ne|ght|ld) /g) / gs, mod: rl(/ (?:would|could|should|may|might|must) /g) / gs, perf: rl(/ (?:has|have|had) (?:\w+ly )?(?:been|\w+ed|\w+en) /g) / gs, inf: rl(/ (?:it is|there is|there are|this is) /g) / gs,
      nom: rl(/\w+(?:tion|sion|ment|ness|ity|ance|ence|ship|ism)s? /g) / N * 100, rav: rl(/ \w{3,}ly /g) / N * 100, i: rl(/ i /g) / N * 100, juda: rl(/ (?:very|really|so|good|bad|big|thing|things|nice|people) /g) / N * 100,
      katta: katta / gs, kichi: re(/(^|[\s(])i(?=[\s,.'])/g) / N * 100, boshl: re(/[.,!?](?=[A-Za-z])/g) / gs, joy: re(/ [.,!?]/g) / gs, noras: ((s.match(NORAS) || []).length + (m.match(QISQ) || []).length) / N * 100,
      xul: +/\b(conclusion|conclude|sum up|summary|overall|summarize|all things considered|ultimately)\b/.test(oxir), mis: +/ (?:for example|for instance|such as|to illustrate) /.test(s), umum: +/ (?:overall|in general|generally) /.test(s), raq: Math.min(re(/\d+/g) / N * 100, 12), fikr: +/ (?:i (?:\w+ )?(?:believe|agree|disagree|think)|in my (?:view|opinion)|my opinion|i would argue|this essay) /.test(s), mav, kch: Math.sqrt(kch / N * 100)
    };
  }
  /** Bir va ikki so'zli birikmalar (vaznli lug'at uchun) */
  function birik(matn) {
    const { G } = bol(matn), R = new Map(), q = x => R.set(x, (R.get(x) || 0) + 1);
    for (const g of G) { const w = ['^', ...(g.toLowerCase().match(/[a-z]+(?:'[a-z]+)*|\d+|[,;:]/g) || []).map(x => /^\d/.test(x) ? '0' : x), '$']; w.forEach((x, i) => { if (i && i < w.length - 1) q(x); if (i) q(w[i - 1] + ' ' + x); }); }
    return R;
  }
  /** So'zning chastota o'rni (kichik = ko'p ishlatiladi); lug'atda yo'q bo'lsa undefined */
  const QOSH = [[/^(un|non|re|over|under|semi|anti|sub|inter|multi|mis|dis|pre)/, ''], [/ly$/, ''], [/ily$/, 'y'], [/ally$/, ''], [/bly$/, 'ble'], [/ness$/, ''], [/iness$/, 'y'], [/ment$/, ''], [/ings?$/, ''], [/ings?$/, 'e'], [/([a-z])\1ing$/, '$1'], [/(er|ers|est)$/, ''], [/(er|ers|est)$/, 'e'], [/ed$/, ''], [/d$/, ''], [/s$/, ''], [/able$/, ''], [/able$/, 'e'], [/less$/, ''], [/isation$/, 'ize'], [/ise(s|d)?$/, 'ize'], [/ising$/, 'ize'], [/our/, 'or'], [/tre$/, 'ter'], [/lled$/, 'l'], [/lling$/, 'l'], [/ogue$/, 'og'], [/ence$/, 'ense'], [/abilit(y|ies)$/, 'able'], [/ies$/, 'y'], [/ation$/, 'e']];
  function darajaOl(L) {
    const K = new Map(), bir = w => { let i = L.M.get(w); if (i === undefined) { const a = L.asl(w)[0]?.w; if (a) i = L.M.get(a.en.toLowerCase()); } return i; };
    const top = w => { const i = bir(w); if (i !== undefined) return i; for (const [a, b] of QOSH) if (a.test(w)) { const x = w.replace(a, b); if (x.length > 2) { const j = bir(x); if (j !== undefined) return Math.max(j, 6000); } } return undefined; };
    return w => { if (K.has(w)) return K.get(w); let r = 0; for (const y of w.replace(/'(s|re|ve|ll|d|m)?$/, '').split(/[-']/)) if (y.length > 1) { const i = top(y); if (i === undefined) { r = undefined; break; } r = Math.max(r, i); } K.set(w, r); return r; };
  }
  /** O'lchovlar → {p: umumiy, T: [til sifati, bog'liqlik, so'z, grammatika], z: yo'nalishlar} (vaznlar: J) */
  // xatda bu belgilar inshodagidek jazolanmaydi: "I" tabiiy, xulosa va umumiy fikr shart emas, xat inshodan qisqa
  const XATNEY = new Set(['i', 'umum', 'xul', 'fikr', 'mis', 'raq', 'boshl', 'soz', 'majh']), XATYARIM = new Set(['uzs', 'k2', 'k5', 'k9', 'h7', 'h10', 'nom', 'gap', 'dr']);
  /** Xatning salomi va imzosi olib tashlanadi: ular gap emas */
  const xatTana = m => String(m).split(/\n+/).map(x => x.trim()).filter((x, i, A) => x && !(i < 2 && /^(dear|hi|hello)\b.{0,40}$/i.test(x)) && !(i >= A.length - 5 && /^(yours|best|kind|warm|with|lots|love|sincerely|regards|many thanks|all the best|take care|see you|thanks|bye|goodbye)\b.{0,30}$/i.test(x)) && !(i >= A.length - 3 && !/[.!?]$/.test(x) && x.split(' ').length <= 3)).join('\n');
  function model(b, B, tur, J, xat) {
    const vz = k => !xat ? 1 : XATNEY.has(k) ? 0 : XATYARIM.has(k) ? .5 : 1;
    let z = 0; for (const v of B.values()) z += Math.log1p(v) ** 2; z = Math.sqrt(z) || 1; const T = [...J.mu];
    J.F.forEach((k, i) => { const v = cheg((b[k] - J.m[i]) / J.s[i], -3.5, 3.5) * vz(k); for (let j = 0; j < 4; j++) T[j] += v * J.wd[i][j]; });
    for (const [w, v] of B) { const a = Object.hasOwn(J.V, w) && J.V[w]; if (a) for (let j = 0; j < 4; j++) T[j] += Math.log1p(v) / z * a[j] / 1000; }
    const X = [...J.FI.map(k => b[k]), ...T, +(tur === 't2')]; let p = 0; X.forEach((x, i) => { p += cheg((x - J.a[i]) / J.b[i], -3, 3) * J.w[i] * vz(J.FI[i]); });
    return { p: J.o + p * J.c, T, z: [0, 1, 2].map(j => cheg((T[j + 1] - J.B[0][j] * T[0] - J.B[1][j]) / J.q[j], -2, 2)) };
  }
  const egri = (x, N) => { if (x <= N[0][0]) return N[0][1]; for (let i = 1; i < N.length; i++) if (x <= N[i][0]) { const [a, b] = N[i - 1], [c, d] = N[i]; return b + (d - b) * (x - a) / (c - a); } return N.at(-1)[1]; };
  const yarim = x => Math.round(x * 2) / 2;
  /** Umumiy ball yarimtaga, har mezon o'z bahosiga eng yaqin butunga yaxlitlanadi; mezonlar o'rtachasi yaxlitlansa, umumiy ball chiqadi (6.25 → 6.5) */
  function taqsim(t, past = 0) {
    const n = t.length, um = cheg(yarim(t.reduce((a, x) => a + x, 0) / n), past, 9), k = t.map(x => cheg(Math.round(x), past, 9)), f = () => k.reduce((a, x) => a + x, 0) / n - um;
    for (let q = 0; q < 8 && (f() > .24 || f() < -.26); q++) { const y = -Math.sign(f()); let e = -1; t.forEach((x, i) => { if (k[i] + y >= past && k[i] + y <= 9 && (e < 0 || (x - k[i]) * y > (t[e] - k[e]) * y)) e = i; }); if (e < 0) break; k[e] += y; }
    return { um, k };
  }

  /** WRITING. y: {tur:'t2'|'t1'|'gt', savol}, qoida: {tr, cc, lr, gr} – topshiriqqa xos jarimalar (manfiy son), chek: TR uchun yuqori chegara */
  function yoz(matn, y, D, J, qoida = {}) {
    const xat = y.tur === 'gt', tana = xat && xatTana(matn).length > 40 ? xatTana(matn) : matn, b = belgi(tana, y, D), B = birik(tana), n = bol(matn).W.length, t2 = y.tur === 't2', kerak = t2 ? 250 : 150, og = [];
    if (tana !== matn) { const z = belgi(matn, y, { daraja: D.daraja, xato: () => [] }); for (const k of ['mav', 'kch', 'xatb', 'xat1', 'xatok', 'nisb', 'kam_', '_p', '_n', '_s']) b[k] = z[k]; }
    // takror ko'chirilgan gaplar so'z soniga kirmaydi
    const kor = new Set(); let nt = 0; for (const g of bol(matn).G) { const k = g.toLowerCase().replace(/[^a-z]/g, ''); if (kor.has(k) && k.length > 20) nt += (g.match(/\S+/g) || []).length; kor.add(k); } const n2 = n - nt, r = n2 / kerak;
    const q2 = [...B.keys()].filter(x => x.includes(' ') && !/[\^$,;:0]/.test(x)), tan = q2.filter(x => Object.hasOwn(J.V, x)).length / Math.max(1, q2.length), H = bol(matn).W, fun = H.filter(w => FUN.has(w)).length / Math.max(1, H.length);
    const bemani = n2 > 20 && (b._gy > 2.6 && n2 > 40 || fun < .2 || b._noma.length / Math.max(1, n) > .2 || n2 > 80 && tan < (t2 ? .1 : .035)), M = model(b, B, xat ? 't2' : y.tur, J, xat); let p = M.p; const s = M.T[0];
    // o'rgatuvchi to'plamda xat yo'q edi: xatlar til sifati va xatolar soni bo'yicha baholanadi
    if (xat) p = p * .4 + egri(b.xato ** 2 * 1.5 + b.noma ** 2, [[0, 8], [.6, 7.2], [1.2, 6.6], [2.5, 5.9], [5, 5], [9, 4], [16, 3]]) * .6;
    // juda past daraja: o'rgatuvchi insholarda kam uchraydi, shuning uchun til sifati bo'yicha chegara
    let ch = egri(s, [[1.2, 2.5], [1.6, 3.5], [2, 4.2], [2.4, 5], [2.7, 6], [3, 9]]);
    ch = Math.min(ch, egri(r, t2 ? [[.08, 1], [.2, 2.5], [.4, 3.5], [.6, 4], [.72, 5], [.84, 6], [.96, 7], [1, 9]] : [[.13, 1], [.3, 2.5], [.6, 3.5], [.8, 5], [.93, 6.5], [1, 9]])); if (bemani) ch = Math.min(ch, 2); p = Math.min(p, ch);
    if (n2 <= 20) { return { um: n2 ? 1 : 0, k: [1, 1, 1, 1].map(x => n2 ? x : 0), b, M, n: n2, og: ['qisqa'], bemani }; }
    const d = M.z.map(x => x * .4), o = d.reduce((a, x) => a + x, 0) / 3; let tr = p + (qoida.tr || 0), cc = p + d[0] - o + (qoida.cc || 0), lr = p + d[1] - o + (qoida.lr || 0), gr = p + d[2] - o + (qoida.gr || 0);
    const mos = b.mav; if (y.savol && n2 > 60 && !bemani) { const a = t2 ? .2 : .1, e = t2 ? .3 : .16; if (mos < a) { tr = Math.min(tr, 3.5); og.push('mavzu'); } else if (mos < e) { tr -= .5; og.push('mavzu?'); } }
    if (r < 1) { tr -= .5; og.push('qisqa'); } if (nt > 12) og.push('takror'); if (b.kch > 2.6) { tr -= .5; lr -= .5; og.push('kochirma'); } if (bemani) og.push('bemani'); if (qoida.chek) tr = Math.min(tr, qoida.chek);
    return { ...taqsim([tr, cc, lr, gr].map(x => cheg(x, 1, 9)), 1), b, M, n: n2, og, bemani };
  }

  /* ---------- SPEAKING ---------- */
  /** Nutq tanish natijalarini yig'ish: ayrim telefonlarda har yangi natija oldingisini to'liq takrorlaydi */
  function nutqYig(R) {
    const T = [], q = s => s.toLowerCase().replace(/[^a-z0-9' ]/g, '').replace(/\s+/g, ' ').trim();
    for (const s of R) { const a = s.trim(), k = q(a); if (!k) continue; const o = T.at(-1); if (o) { const ok = q(o); if (k === ok && k.split(' ').length > 2 || ok.startsWith(k + ' ')) continue; if (k.startsWith(ok + ' ')) { T[T.length - 1] = a; continue; } } T.push(a); }
    return T.join(' ').replace(/\s+/g, ' ').trim();
  }
  /** O'qilgan gap bilan tanilgan matnning mosligi, 0–1 */
  function moslik(asl, aytgan) {
    const q = s => (s.toLowerCase().replace(/[’‘`]/g, "'").match(/[a-z]+(?:'[a-z]+)?|\d+/g) || []), A = q(asl), B = q(aytgan); if (!A.length || !B.length) return { f: 0, xato: A };
    const L = Array.from({ length: A.length + 1 }, () => new Array(B.length + 1).fill(0)); for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const x = []; let i = 0, j = 0; while (i < A.length) { if (j < B.length && A[i] === B[j]) { i++; j++; } else if (j < B.length && L[i][j + 1] >= L[i + 1][j]) j++; else x.push(A[i++]); }
    return { f: L[0][0] / Math.max(A.length, B.length), xato: x };
  }
  /** Javoblar A: [{p:1|2|3, q, m, sek, pauza}], tal: 0–1 yoki null (talaffuz tekshiruvi o'tkazilmagan).
      Chegaralar: IELTS tadqiqotlari (Seedhouse 2014: ball bo'yicha so'z soni va 100 so'zga xato; Kang 2023: nutq tezligi eng kuchli belgi). */
  function gap(A, tal, D) {
    const J = A.filter(x => x.m), m = J.map(x => x.m).join(' . '), b = belgi(m || 'a', { tur: 't2', savol: '' }, D), W = J.map(x => (x.m.match(/[A-Za-z0-9][A-Za-z0-9'’]*/g) || []).length), n = W.reduce((a, x) => a + x, 0), sek = J.reduce((a, x, i) => a + Math.max(x.sek, W[i] / 3.4), 0), pz = J.reduce((a, x) => a + (x.pauza || 0), 0);
    const tez = sek > 5 ? n / sek * 60 : 0, kut = { 1: 38, 2: 215, 3: 85 }, kj = A.reduce((a, x) => a + kut[x.p], 0) || 1, tol = n / kj, h = Math.max(1, n) / 100, xt = b._xato.length / h, erg = (b._s.match(/ (?:because|although|though|whereas|while|since|unless|if|when|whenever|until|before|after|so that|which|who|whose|where|that|whether|how|what|why) /g) || []).length / h, bog = b.bogx;
    // takrorlangan so'z: "I I went", "the the"
    const tak = (m.toLowerCase().match(/\b([a-z']+)(?: \1\b)+/g) || []).filter(x => !/^(very|that|had|really|no|yes)/.test(x)).length / h;
    const T = egri(tez, [[25, 2], [45, 3], [64, 4], [82, 5], [104, 6], [121, 7], [135, 8], [150, 8.6]]), U = egri(tol, [[.05, 1.5], [.2, 3], [.4, 4], [.62, 5], [.8, 6], [.95, 7], [1.1, 8], [1.3, 8.6]]);
    let fl = T * .5 + U * .4 + egri(bog, [[0, 3.5], [2, 5], [4, 6], [6, 7.5], [9, 8.5]]) * .1 - cheg((pz / Math.max(1, sek) - .15) * 4, 0, 1.2) - cheg((tak - 1) * .3, 0, 1); fl = Math.min(fl, U + 1.2); // tez, lekin kam gapirish ravonlik emas
    const xil = new Set(m.toLowerCase().match(/[a-z']+/g) || []).size; let lr = egri(b.mat, [[.62, 2.5], [.7, 3.8], [.74, 4.6], [.78, 5.6], [.81, 6.5], [.84, 7.4], [.88, 8.5]]) * .55 + egri(xil, [[10, 1.5], [40, 3], [90, 4], [150, 5], [220, 6], [290, 7], [360, 8], [430, 8.6]]) * .45;
    // xato topuvchi xatolarning yarmiga yaqinini ko'radi: 2 ga ko'paytiriladi
    let gr = egri(-xt * 2, [[-14, 3], [-8, 4], [-5, 5], [-3.3, 6], [-1.6, 7], [-.8, 8], [0, 8.6]]) * .6 + egri(erg, [[0, 3.5], [1.5, 4.8], [3, 6], [4.5, 7.2], [6, 8.5]]) * .4;
    // kam gapirilgan bo'lsa, boshqa mezonlar ham yuqori bo'la olmaydi: dalil yetarli emas
    const ch = egri(n, [[5, 1.5], [25, 2.5], [60, 3.5], [120, 4.5], [220, 5.5], [400, 6.7], [600, 7.6], [800, 9]]); fl = Math.min(fl, ch + .3); lr = Math.min(lr, ch); gr = Math.min(gr, ch); const pr = tal == null ? null : Math.min(egri(tal, [[.2, 2], [.4, 3], [.6, 4], [.74, 5], [.87, 6], [.96, 7], [1, 7.4]]), ch + 1.5);
    const t = [fl, lr, gr, ...(pr == null ? [] : [pr])].map(x => cheg(x, 1, 9)), R = n < 5 ? { um: n ? 1 : 0, k: t.map(() => n ? 1 : 0) } : taqsim(t, 1);
    return { ...R, n, sek, tez: Math.round(tez), pz, tol, xt, erg, xil, bog, tak, mat: b.mat, X: b._xato, t };
  }
  const api = { bol, belgi, birik, cheg, darajaOl, model, taqsim, yoz, nutqYig, moslik, gap, egri };
  if (typeof module !== 'undefined') module.exports = api; else root.BALL = api;
})(this);
