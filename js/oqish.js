/* Darajali matnlar, Grammatika plus, daraja imtihonlari */
'use strict';
const pId = n => 'p' + ik2(n), rId = n => 'r' + ik2(n);
/** Matnli savol: matn ochiladigan qismda turadi */
const matnSavol = (m, n = 9) => m.q.slice(0, n).map((q, i) => ({ ...Q.test(q), id: rId(m.id), matn: m.id, sar: i ? '' : 'Matnni oʻqib, javob bering' }));
Object.assign(SAHIFA, {
  matnlar: () => `${orqa('#/mashq', 'Mashq')}<h1 class="sar">Oʻqish matnlari</h1><p class="izoh">${KURS.matnlar.length} ta matn, osonidan qiyiniga. Har birining ovozi va savollari bor. Notanish soʻzni bossangiz, tarjimasi chiqadi.</p>${['A2', 'B1', 'B2', 'C1'].map(D => `<section><h3>${D}</h3>${KURS.matnlar.filter(m => m.dar === D).map(m => `<a class="qator" href="#/matn/${m.id}"><span class="ra">${m.id}</span><div><b>${h(m.en)}</b><small>${h(m.uz)}</small></div>${S.matn?.[m.id] !== undefined ? `<em class="foiz">${S.matn[m.id]}%</em>` : ''}${ik('ong')}</a>`).join('')}</section>`).join('')}`,
  matn: n => {
    const m = KURS.matnlar[n - 1]; if (!m) return bosh404(); const son = m.t.join(' ').split(/\s+/).length;
    return `${orqa('#/matnlar', 'Matnlar')}<h1 class="sar" lang="en">${h(m.en)}</h1><p class="izoh">${h(m.uz)} · ${m.dar} · ${son} soʻz</p><div class="matnt"><button class="tug2" data-b="matnayt" data-n="${m.id}">${ik('ovoz')} <span>Tinglash</span></button><button class="kich" data-b="yash">Matnni yashirish</button></div>
      <article class="mat uzunm" lang="en">${m.t.map((p, i) => `<p data-p="${i}">${bosma(p)}</p>`).join('')}</article>
      <div class="past"><button class="tug1" data-b="matnsav" data-n="${m.id}">Savollarga javob berish</button></div>
      <section><h3>Oʻzingiz aytib bering</h3><p class="izoh">Matnga qaramay, eng muhim 4–5 fikrni inglizcha gapirib bering.</p>${gapirKutisi('mhayta')}</section>
      <div class="nav2">${n > 1 ? `<a href="#/matn/${n - 1}">${ik('orqa')} Oldingisi</a>` : '<i></i>'}${n < KURS.matnlar.length ? `<a href="#/matn/${+n + 1}">Keyingisi ${ik('ong')}</a>` : ''}</div>`;
  },
  plus: () => `${orqa('#/mashq', 'Mashq')}<h1 class="sar">Grammatika plus</h1><p class="izoh">48 darsdan keyingi 15 ta mavzu. Ular nutqingizni tabiiy va boy qiladi.</p>${KURS.plus.map(d => `<a class="qator" href="#/gp/${d.id}"><b class="dbel ${d.dar}">${d.dar}</b><div><b>${h(d.uz)}</b><small>${h(d.en)}</small></div>${S.plus?.[d.id] !== undefined ? `<em class="foiz">${S.plus[d.id]}%</em>` : ''}${ik('ong')}</a>`).join('')}`,
  gp: n => {
    const d = KURS.plus[n - 1]; if (!d) return bosh404();
    return `${orqa('#/plus', 'Grammatika plus')}<h1 class="sar">${h(d.uz)}</h1><p class="izoh">${h(d.maqsad)}</p>${grammatika(d, pId(d.id))}<section><h3>Koʻp uchraydigan xatolar</h3>${d.e.map(e => `<div class="xat"><s>${h(e.x)}</s><b>${h(e.t)}</b><p>${boyoq(e.i)}</p></div>`).join('')}</section><div class="past"><button class="tug1" data-b="plusm" data-n="${d.id}">Mashq qilish</button></div>`;
  }
});
let matnJoriy = 0;
Object.assign(BOS, {
  async matnayt(b) {
    const m = KURS.matnlar[b.dataset.n - 1], men = ++matnJoriy, sp = $('span', b);
    if (b.dataset.on) { delete b.dataset.on; sp.textContent = 'Tinglash'; $$('.mat p').forEach(p => p.classList.remove('oq')); return Ovoz.toxta(); }
    b.dataset.on = 1; sp.textContent = 'Toʻxtatish';
    for (let i = 0; i < m.t.length; i++) { if (men !== matnJoriy || !b.isConnected) return; $$('.mat p').forEach((p, j) => p.classList.toggle('oq', i === j)); if (!await Ovoz.ayt(m.t[i], rId(m.id))) break; }
    if (b.isConnected && men === matnJoriy) { delete b.dataset.on; sp.textContent = 'Tinglash'; $$('.mat p').forEach(p => p.classList.remove('oq')); }
  },
  matnsav(b) { const m = KURS.matnlar[b.dataset.n - 1]; Seans.och({ nom: m.en, savollar: matnSavol(m), tugadi: f => { (S.matn = S.matn || {})[m.id] = Math.max(S.matn[m.id] || 0, f); bajar('matn'); } }); },
  plusm(b) {
    const d = KURS.plus[b.dataset.n - 1], id = pId(d.id), s = aral(d.s), i = x => ({ ...x, n: 0, id });
    Seans.och({ nom: d.uz, savollar: [...aral(d.q).map(q => i(Q.test(q))), ...s.slice(0, 2).map(x => i(Q.bosh(x))), ...s.slice(2, 4).map(x => i(Q.tuz(x))), i(Q.tuzat(aral(d.e)[0])), ...s.slice(4, 6).map(x => i(Q.yoz(x))), ...(Nutq.bor ? [i(Q.gapir(s[0]))] : [])], tugadi: f => { (S.plus = S.plus || {})[d.id] = Math.max(S.plus[d.id] || 0, f); bajar('plus'); } });
  },
  /** Daraja imtihoni: savollar darslardagidan boshqa bankdan olinadi */
  imt(e) {
    const D = e.dataset.n, t = aral(KURS.imtihon[D]).slice(0, D === 'A1' ? 20 : 16).map(q => Q.test(q)), dq = darslarQ(D), or = new Set(dq.map(d => d.n));
    const eshit = aral(KURS.hikoyalar.filter(x => or.has(x.n)).flatMap(x => x.g.filter(g => { const n = g[0].split(' ').length; return n > 4 && n < 12 && !/["“”]/.test(g[0]); }).map(g => ({ k: 'eshit', id: hId(x.n), uz: g[1], togri: g[0] })))).slice(0, 5);
    const yoz = aral(dq.flatMap(d => d.s.map(s => Q.yoz(s, d.n)))).slice(0, 5), M = D === 'A1' ? [] : matnSavol(aral(KURS.matnlar.filter(m => m.dar === D))[0], 4);
    Seans.och({ nom: D, imtihon: true, savollar: [...t, ...eshit, ...M, ...yoz], tugadi: f => { S.imt[D] = Math.max(S.imt[D] || 0, f); bajar('imt:' + D); return f >= 80 ? `${D} imtihonidan oʻtdingiz!` : 'Oʻtish uchun 80% kerak. Zaif mavzularni takrorlab, yana topshiring.'; } });
  }
});
