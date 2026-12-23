// Brauzerda: Writing va Speaking ball sahifalari. Nutq tanish soxta bilan almashtiriladi.
(async () => {
  const N = {}, eski = JSON.stringify(S.ielts || {}), kut2 = ms => new Promise(r => setTimeout(r, ms)), bor = async (x, ms = 200) => { history.replaceState(null, '', x); chizSahifa(); await kut2(ms); }, keng = () => document.documentElement.scrollWidth - innerWidth, yomon = () => /undefined|NaN|\[object/.test($('#app').textContent) ? 'MATN XATO' : '';
  await IE.yukla(); S.ielts = {}; const T = [];
  for (const y of IELTS.yozish) {
    await bor('#/ielts/yozish/' + y.id, 80); const m = y.n.length ? y.n.join('\n') : 'I think this is a very important question and many people talk about it. In my opinion, we should do something because the problem is big.\nFor example, my friend have this problem last year and he solve it. However, not everyone can do this.\nIn conclusion, I agree with this idea.';
    // namunani bir oz o'zgartirib yozish: ko'chirma deb topilmasin
    $('.insho').value = y.n.length ? m.split(' ').map((w, i) => i % 5 === 4 ? w + ' also' : w).join(' ') : m; $('.insho').dispatchEvent(new Event('input')); $('[data-iy=tek]').click(); for (let i = 0; i < 60 && !$('.bnat,.iyn .ogoh'); i++) await kut2(50);
    T.push([y.id, $('.bbosh .yul')?.textContent, [...document.querySelectorAll('.bms strong')].map(x => x.textContent).join(''), keng() > 0 ? 'KENG ' + keng() : '', yomon()].filter(Boolean).join(' '));
    if (y.n.length) { $('.insho').value = m; $('[data-iy=tek]').click(); await kut2(120); if (!/namuna javobdan olingan/.test($('.iyn').textContent)) T.push(y.id + ' KOCHIRMA SEZILMADI'); }
  }
  N.yozish = T; N.tarix = IE.hol().yb.length;
  // gapirish: savolga soxta javob
  const bn = Nutq.bor, bt = Nutq.tingla, bx = Nutq.toxta, bk = Nutq.bekor, oa = Ovoz.ayt; let hal = null, soz = ''; const JV = ['I work in a paper factory as an electrician and I really enjoy it because every day is different', 'usually I drink green tea with my family in the evening but when I am tired I prefer coffee', 'I want to talk about my uncle who taught me how to repair old radios when I was a child he has a small workshop near his house and I go there every day after school because it was interesting', 'I think it depends on the person because some people learn faster when they can ask questions'];
  Nutq.bor = true; let k = 0; Ovoz.ayt = async () => true; Nutq.tingla = (j, uzoq) => new Promise(r => { soz = uzoq ? JV[k++ % JV.length] : ($('.oqg')?.textContent || ''); let i = 0; const W = soz.split(' '), t = setInterval(() => { j?.(W.slice(0, ++i).join(' ')); if (i >= W.length) clearInterval(t); }, 8); hal = () => { clearInterval(t); hal = null; r({ matnlar: [soz] }); }; if (!uzoq) setTimeout(() => hal?.(), 60); }); Nutq.toxta = () => hal?.(); Nutq.bekor = () => hal?.();
  const bosq = async s => { for (let i = 0; i < 60 && !$(s); i++) await kut2(30); $(s)?.click(); await kut2(s.includes('=k') ? 60 : 30); };
  await bor('#/ielts/gap/1/sim'); N.boshlash = $('#sim').textContent.slice(0, 80); await bosq('[data-is=s]'); await kut2(300); let q = 0, kn = 0;
  while ($('.simv') && q < 40) { q++; await kut2(260); kn = Math.max(kn, keng()); $('[data-is=k]').click(); await kut2(90); }
  for (let i = 0; i < 5; i++) { await bosq('.mikb[data-is=g]'); await kut2(150); kn = Math.max(kn, keng()); await bosq('[data-is=k]'); }
  await kut2(200); N.gap = [$('.bbosh .yul')?.textContent, [...document.querySelectorAll('.bms')].map(x => x.textContent).join(' | '), 'bosqich ' + q, 'keng ' + Math.max(kn, keng()), yomon()]; N.gapSon = [...document.querySelectorAll('.bson')].map(x => x.textContent);
  // suhbat o'rtasida sahifadan chiqish
  await bor('#/ielts/gap/2/sim'); await bosq('[data-is=s]'); await kut2(300); await bor('#/ielts', 300); N.chiqish = $('.ibal') ? 'ok' : 'XATO'; N.bosh = $('.ibal').textContent;
  // nutq tanilmaydigan qurilma: o'zi baholash
  Nutq.bor = false; await bor('#/ielts/gap/3/sim'); await bosq('[data-is=o]'); q = 0; while ($('.simv') && q++ < 40) { $('[data-is=k]').click(); await kut2(50); } [...document.querySelectorAll('.ozb fieldset')].forEach((f, i) => { f.querySelectorAll('input')[1 + i % 2].click(); }); N.ozbaho = $('.ozn')?.textContent + ' keng ' + keng(); N.oz = JSON.stringify(IE.hol().gb.at(-1));
  await bor('#/ielts/ball'); N.hisob = $('.ibnat').textContent; await bor('#/ielts/yozish'); N.royxat = document.querySelectorAll('.foiz').length + ' ball, keng ' + keng(); await bor('#/ielts/gap'); N.royxat2 = document.querySelectorAll('.foiz').length;
  Object.assign(Nutq, { bor: bn, tingla: bt, toxta: bx, bekor: bk }); Ovoz.ayt = oa; S.ielts = JSON.parse(eski); saqla(); return N;
})()
