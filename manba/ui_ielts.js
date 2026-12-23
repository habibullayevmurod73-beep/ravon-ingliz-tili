// Brauzerda: IELTS testlarini to'g'ri va xato javoblar bilan to'ldirib, ball, tahlil va kenglikni tekshiradi
(async () => {
  const N = {}, eski = JSON.stringify(S.ielts || {}), conf = window.confirm; window.confirm = () => true; await IE.yukla(); await Lugat.yukla();
  const bor = async (h, ms = 250) => { history.replaceState(null, '', h); chizSahifa(); await kut(ms); };
  for (const k of ['1L', '1R', '2L', '2R', '3R']) for (const rej of ['togri', 'xato']) {
    IE.hol().q = undefined; await bor(`#/ielts/test/${k}/mashq`); let keng = 0;
    for (let i = 0; i < ieQismlar(k).length; i++) {
      $$('.itq button')[i].click(); await kut(40); IeT.kor('q');
      for (const q of ieSavollar(ieQismlar(k)).filter(q => q.p === i)) {
        const j = q.son === 2 ? q.j : [q.j[0]], e = $(`#itest input[data-n="${q.n}"], #itest select[data-n="${q.n}"]`);
        if (e) {
          const inp = e.tagName === 'INPUT';
          e.value = rej === 'togri' ? (inp ? ` ${j[0].toUpperCase()}. ` : j[0]) : inp ? 'zzz' : j[0] === 'A' ? 'B' : 'A';
          e.dispatchEvent(new Event(inp ? 'input' : 'change', { bubbles: true }));
        } else for (const v of rej === 'togri' ? j : [$$(`[data-iv="${q.n}"]`).map(b => b.dataset.v).find(v => !q.j.includes(v))]) $(`[data-iv="${q.n}"][data-v="${v}"]`).click();
      }
      keng = Math.max(keng, document.documentElement.scrollWidth - innerWidth);
    }
    const bo = $$('.itr .bor').length; IeT.tugat(); await kut(250);
    const t = $('#app').textContent;
    N[k + ' ' + rej] = [ieHisob(k, IE.hol().t[k].j).r, bo, t.match(/Taxminan ([\d.]+) ball/)?.[1], keng, /undefined|NaN/.test(t) ? 'XATO' : 'ok', $$('.itj').length, k[1] === 'L' ? $$('.itj .ovoz').length + ' ovozli' : ''].join(' | ');
  }
  const Y = IELTS.yozish.filter(y => y.n.length).map(y => { const t = ieYozTahlil(y.n.join('\n\n'), y); return [y.id, t.n, t.R.filter(x => !x.ok).map(x => x.m), t.X.map(x => x.a + '→' + x.b), t.imlo.join(' ')]; });
  window.confirm = conf; S.ielts = JSON.parse(eski); saqla(); return { N, Y };
})()
