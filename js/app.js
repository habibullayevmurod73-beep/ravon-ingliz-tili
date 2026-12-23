/* Sahifalar va yo'naltirish */
'use strict';
let KURS = null;
const DAR = { A1: ['Boshlangʻich', 'Tanishuv, oila, uy, kundalik hayot'], A2: ['Asosiy', 'Oʻtgan va kelasi zamon, xarid, sogʻliq'], B1: ['Oʻrta', 'Ish, fikr, shart, murakkab gaplar'], B2: ['Yuqori oʻrta', 'Ravon suhbat, bahs, tabiiy iboralar'] };
const darslarQ = dar => KURS.darslar.filter(d => d.dar === dar);
const keyingiDars = () => KURS.darslar.find(d => d.n >= (S.boshDars || 1) && !tugagan(d.n)) || KURS.darslar.find(d => !tugagan(d.n));
const orqa = (href, nom) => `<a class="orqa" href="${href}">${ik('orqa')}<span>${nom}</span></a>`;
const halqa = (f, ich, c = '') => `<div class="yulh ${c}" style="--f:${f}"><svg viewBox="0 0 100 100"><polygon points="${YUL}"/><polygon class="t" pathLength="100" points="${YUL}"/></svg><span>${ich}</span></div>`;
const YUL = Array.from({ length: 16 }, (_, i) => { const a = Math.PI / 8 * i - Math.PI / 2, r = i % 2 ? 36.7 : 47; return (50 + r * Math.cos(a)).toFixed(1) + ',' + (50 + r * Math.sin(a)).toFixed(1); }).join(' ');

const SAHIFA = {
  '': () => {
    if (!S.tanishdi) return SAHIFA.salom();
    const k = keyingiDars(), b = bugun(), M = S.soz.maqsad, kb = k && bosqichlar(k).find(q => q[0] === 't' ? !tugagan(k.n) : !(S.dars[k.n] || {})[q[0]]), tk = kartalar().length;
    return `<header class="bosh"><div class="gir"></div><div class="bq"><div><small class="nomi0"><img src="img/tilmoch.svg" alt="" width="26" height="26">Tilmoch · ingliz tili</small><h1>${S.ism ? `Salom, ${h(S.ism)}` : 'Salom'}</h1></div><div class="olov" title="Ketma-ket kunlar">${ik('olov')}<b>${ketma()}</b><small>kun</small></div></div>
      ${k ? `<a class="davom" href="#/dars/${k.n}/${kb ? kb[0] : ''}"><div>${halqa(darsFoiz(k), k.n)}</div><div><small>Davom etish · ${k.dar}</small><b>${h(k.uz)}</b><span>${kb ? h(kb[1]) : 'Dars'}</span></div>${ik('play')}</a>` : `<a class="davom" href="#/gapirish"><div><b>Kurs tugadi. Tabriklaymiz!</b><span>Endi har kuni gapiring</span></div>${ik('ong')}</a>`}
      <div class="maq"><div><i style="width:${Math.min(100, b / M * 100)}%"></i></div><small>Bugun ${b} / ${M} ball</small></div></header>
      ${S.xp > 400 && kunRaqam() - (S.zaxira || S.boshlandi) > 21 ? `<button class="eslat" data-b="chiqar"><b>Natijangizni saqlab qoʻying</b><span>Telefon almashsa yoki tozalansa, yoʻqolmaydi</span>${ik('yukla')}</button>` : ''}${bugunKarta()}<a class="ieplit" href="#/ielts">${ik('test')}<div><b>IELTS tayyorgarlik</b><span>Sinov testlari, Writing va Speaking uchun ball</span></div>${ik('ong')}</a><h2 class="sar2">Hamma darslar</h2>
      ${Object.keys(DAR).map(D => { const q = darslarQ(D), t = q.filter(d => tugagan(d.n)).length; return `<section class="dar ${D}"><div class="db"><b>${D}</b><div><h2>${DAR[D][0]}</h2><p>${DAR[D][1]}</p></div><small>${t}/${q.length}</small></div>
        <div class="roy">${q.map(d => `<a href="#/dars/${d.n}" class="${tugagan(d.n) ? 'tug' : ''} ${k && d.n === k.n ? 'hoz' : ''}">${halqa(darsFoiz(d), tugagan(d.n) ? ik('ok') : d.n)}<div><b>${h(d.uz)}</b><span>${h(d.en)}</span></div></a>`).join('')}
        <a class="imt" href="#/imtihon/${D}">${ik('test')}<div><b>${D} imtihoni</b><span>${S.imt[D] ? `Eng yaxshi natija: ${S.imt[D]}%` : '30 savol, oʻtish 80%'}</span></div></a></div></section>`; }).join('')}`;
  },
  salom: () => `<div class="salom"><div class="gir"></div><img class="blg" src="img/tilmoch.svg" alt="" width="150" height="150"><h1>Tilmoch</h1><p>Ingliz tilini noldan boshlab, oʻzbek tilida tushuntirilgan 78 haftalik yoʻl: har kuni nima qilishni dastur aytadi.</p>
      <ul><li>${ik('video')} 96 ta ovozli film: 48 dars va 48 qismli hikoya</li><li>${ik('test')} Yozma va ogʻzaki xatoni topib, sababini aytadi</li><li>${ik('mik')} Gapingizni eshitib, talaffuzni tekshiradi</li><li>${ik('men')} IELTS Writing va Speaking uchun ball qoʻyadi</li></ul>
      <label>Ismingiz<input id="ism" class="maydon" maxlength="20" placeholder="Ixtiyoriy" autocomplete="given-name"></label>
      <button class="tug1" data-b="noldan">Noldan boshlayman</button><button class="tug2" data-b="daraja">Darajamni aniqlash (5 daqiqa)</button></div>`,
  dars: (n, b) => {
    const d = KURS.darslar[n - 1]; if (!d) return bosh404();
    if (b && BOSQICH[b]) return BOSQICH[b](d);
    const x = S.dars[n] || {}; let hoz = false;
    return `${orqa('#/', 'Darslar')}<header class="dh ${d.dar}"><small>${d.dar} · ${n}-dars</small><h1>${h(d.uz)}</h1><h2>${h(d.en)}</h2><p>${h(d.maqsad)}</p></header>
      <ol class="bos">${bosqichlar(d).map(q => { const t = q[0] === 't' ? tugagan(n) : x[q[0]], j = !t && !hoz; if (j) hoz = true; return `<li class="${t ? 'tug' : ''} ${j ? 'hoz' : ''}"><a href="#/dars/${n}/${q[0]}"><span class="bi">${ik(t ? 'ok' : q[2])}</span><div><b>${q[1]}</b><small>${h(q[0] === 't' && x.t ? `Natija: ${x.t}%. ${q[3]}` : q[3])}</small></div>${ik('ong')}</a></li>`; }).join('')}</ol>
      ${d.yt ? `<section><h3>Ona tili ingliz boʻlgan ustozdan</h3><p class="izoh">Shu mavzuga yaqin YouTube darsi, inglizcha. Internet kerak.</p><button class="yt" data-yt="${h(d.yt.id)}">${ik('play')}<div><b>${h(d.yt.nom)}</b><small>${h(d.yt.kanal)}</small></div></button></section>` : ''}
      <section><h3>Shu darsga qoʻshimcha</h3><a class="qator" href="#/hik/${n}">${ik('video')}<div><b>Hikoya filmi: ${h(KURS.hikoyalar[n - 1].uz)}</b><small>Temurning yoʻli, ${n}-qism</small></div>${ik('ong')}</a><a class="qator" href="#/sj/${n}">${ik('suhbat')}<div><b>Savol-javob</b><small>Oʻzingizdan javob bering, xatosini topaman</small></div>${ik('ong')}</a></section><section><h3>AI bilan ovozli suhbat</h3>${aiQadam('ai', n)}</section>
      <div class="nav2">${n > 1 ? `<a href="#/dars/${n - 1}">${ik('orqa')} ${n - 1}-dars</a>` : '<i></i>'}${n < 48 ? `<a href="#/dars/${+n + 1}">${+n + 1}-dars ${ik('ong')}</a>` : ''}</div>`;
  },
  mashq: () => {
    const t = kartalar().length, z = Object.entries(S.tur).filter(([k, v]) => v > 1 && !['test', 'soz'].includes(k)).sort((a, b) => b[1] - a[1]).slice(0, 4), mx = z[0]?.[1] || 1;
    return `<h1 class="sar">Mashq</h1><div class="kart2"><button data-b="takror" class="kat a"><b>${t}</b><span>soʻz takrorlashga tayyor</span><i>${t ? 'Boshlash' : 'Bugunga yoʻq'}</i></button><a href="#/xatolar" class="kat b"><b>${S.xato.length}</b><span>tuzatiladigan xato</span><i>Koʻrish</i></a></div>
      <button class="qator" data-b="aralash">${ik('mashq')}<div><b>Kunlik aralash mashq</b><small>Oʻtilgan darslardan 15 ta savol</small></div>${ik('ong')}</button>
      <button class="qator" data-b="tinglash">${ik('ovoz')}<div><b>Tinglab yozish</b><small>10 ta gapni eshitib yozasiz</small></div>${ik('ong')}</button>
      <button class="qator" data-b="fel">${ik('soz')}<div><b>Notoʻgʻri feʼllar mashqi</b><small>go – went – gone</small></div>${ik('ong')}</button>
      ${z.length ? `<section><h3>Zaif joylaringiz</h3><p class="izoh">Qaysi turdagi xato koʻproq boʻlganini koʻrsatadi. Bosib, tegishli darsni takrorlang.</p>${z.map(([k, v]) => `<a class="zaif" href="#/dars/${TURLAR[k][1]}/g"><span>${TURLAR[k][0]}</span><i><u style="width:${v / mx * 100}%"></u></i><b>${v}</b></a>`).join('')}</section>` : ''}
      <section><h3>Imtihonlar</h3><div class="imr">${Object.keys(DAR).map(D => `<a href="#/imtihon/${D}" class="${D}">${D}<small>${S.imt[D] ? S.imt[D] + '%' : '—'}</small></a>`).join('')}</div></section>
      <section><h3>IELTS</h3><a class="qator" href="#/ielts">${ik('test')}<div><b>IELTS tayyorgarlik</b><small>Strategiya, sinov testlari, Writing, Speaking</small></div>${ik('ong')}</a></section>
      <section><h3>Oʻqish va qoʻllanma</h3><a class="qator" href="#/matnlar">${ik('matn')}<div><b>Oʻqish matnlari</b><small>30 ta matn, ovozi va savollari bilan</small></div>${ik('ong')}</a><a class="qator" href="#/plus">${ik('gram')}<div><b>Grammatika plus</b><small>15 ta yuqori daraja mavzu</small></div>${ik('ong')}</a><a class="qator" href="#/grammatika">${ik('gram')}<div><b>Grammatika</b><small>48 mavzu bir joyda</small></div>${ik('ong')}</a><a class="qator" href="#/fellar">${ik('soz')}<div><b>Notoʻgʻri feʼllar jadvali</b><small>${FELLAR.length} ta feʼl</small></div>${ik('ong')}</a></section>`;
  },
  xatolar: () => `${orqa('#/mashq', 'Mashq')}<h1 class="sar">Xatolar daftari</h1>${S.xato.length ? `<p class="izoh">Har bir xato ikki marta toʻgʻri javob berganingizdan keyin daftardan oʻchadi.</p><button class="tug1" data-b="xatoi">Xatolar ustida ishlash (${Math.min(S.xato.length, 15)} ta)</button><div class="xr">${S.xato.slice(0, 60).map(y => `<div>${y.x.uz ? `<em>${h(y.x.uz)}</em>` : ''}<s>${h(y.j)}</s><b>${h(y.t)}</b>${y.s.map(s => `<small>${h(s)}</small>`).join('')}</div>`).join('')}</div>` : '<div class="bosh0"><p>Daftar toza. Mashqlarda xato qilsangiz, u shu yerga tushadi va birga tuzatamiz.</p><a class="tug1" href="#/">Darsga oʻtish</a></div>'}`,
  gapirish: () => {
    const m = keyingiDars()?.n || 48;
    return `<h1 class="sar">Gapirish</h1>${Nutq.bor ? '' : '<p class="ogoh">Bu brauzer nutqni tanimaydi. Android telefonda Chrome orqali oching. Baribir ovozingizni yozib, solishtirishingiz mumkin.</p>'}
      <div class="kat4"><a href="#/savollar">${ik('suhbat')}<b>Savol-javob</b><small>${KURS.savollar.reduce((a, x) => a + x.s.length, 0)} ta savol</small></a><a href="#/hikoyalar">${ik('video')}<b>Hikoyalar</b><small>48 qismli film</small></a><a href="#/talaffuz">${ik('mik')}<b>Talaffuz</b><small>20 ta qiyin nuqta</small></a><a href="#/vaziyatlar">${ik('men')}<b>Vaziyatlar</b><small>30 ta jonli sahna</small></a></div><button class="qator" data-b="tezkor">${ik('olov')}<div><b>Tezkor tarjima</b><small>Oʻzbekchani koʻrib, darrov inglizcha ayting</small></div>${ik('ong')}</button>
      <button class="qator kat3" data-b="soya">${ik('mik')}<div><b>Eshit va takrorla</b><small>10 ta gap. Har gapdan keyin bahosi chiqadi</small></div>${ik('ong')}</button>
      <section><h3>Erkin gapirish</h3><p class="izoh">Savolga 1–2 daqiqa toʻxtamay javob bering. Xatodan qoʻrqmang, avval ravonlik.</p>${Object.entries(GAPLAR).map(([D, q]) => `<details ${D === (KURS.darslar[m - 1].dar) ? 'open' : ''}><summary><b class="dbel ${D}">${D}</b> ${DAR[D][0]}</summary>${q.map((g, i) => `<a class="qator" href="#/gap/${D}/${i}"><div><b>${h(g[0])}</b><small>${h(g[1])}</small></div>${ik('ong')}</a>`).join('')}</details>`).join('')}</section>
      <section><h3>Rolli suhbatlar</h3><div class="suhr">${KURS.darslar.map(d => `<a href="#/dars/${d.n}/s" class="${S.dars[d.n]?.s ? 'tug' : ''}"><i>${d.n}</i>${h(d.uz)}</a>`).join('')}</div></section>`;
  },
  gap: (D, i) => { const g = GAPLAR[D]?.[i]; if (!g) return bosh404(); return `${orqa('#/gapirish', 'Gapirish')}<div class="gapk"><small>${D} · erkin gapirish</small><h1>${h(g[0])}</h1>${ovozT(g[0])}<p>${h(g[1])}</p><h3>Shu iboralar bilan boshlang</h3><div class="ibr">${g[2].split(' | ').map(x => `<span>${h(x)}</span>`).join('')}</div><div class="qoi usul"><b>3 – 2 – 1 usuli</b><p>Bir mavzuda uch marta gapiring: avval 3 daqiqa, keyin 2, keyin 1. Har safar tezroq va ravonroq chiqadi.</p></div>${gapirKutisi('gap')}</div>`; },
  mavzu: id => { const m = KURS.mavzular[id - 1]; if (!m) return bosh404(); const mid = 'm' + String(id).padStart(2, '0'); return `${orqa('#/lugat', 'Lugʻat')}<h1 class="sar">${m.em} ${h(m.nom)}</h1><button class="tug1" data-b="mavzum" data-n="${id}">Yodlash mashqi</button><p class="izoh">Mashqda 10 tadan soʻz beriladi. Yodlanmaganlari avval chiqadi.</p>${sozRoyxat(m.w, mid)}`; },
  grammatika: () => `${orqa('#/mashq', 'Mashq')}<h1 class="sar">Grammatika</h1>${Object.keys(DAR).map(D => `<section><h3>${D}</h3>${darslarQ(D).map(d => `<a class="qator" href="#/dars/${d.n}/g"><div><b>${h(d.g)}</b><small>${d.n}-dars · ${h(d.uz)}</small></div>${ik('ong')}</a>`).join('')}</section>`).join('')}`,
  fellar: () => `${orqa('#/mashq', 'Mashq')}<h1 class="sar">Notoʻgʻri feʼllar</h1><button class="tug1" data-b="fel">Mashq qilish</button><div class="jad"><table><thead><tr><th>1-shakl</th><th>2-shakl</th><th>3-shakl</th><th>Maʼnosi</th></tr></thead><tbody>${FELLAR.map(f => `<tr data-ayt="${h(f.slice(0, 3).join(', ').replace(/\//g, ', '))}"><td>${f[0]}</td><td>${f[1]}</td><td>${f[2]}</td><td>${h(f[3])}</td></tr>`).join('')}</tbody></table></div><p class="izoh">Qatorni bossangiz, talaffuzi eshitiladi.</p>`,
  imtihon: D => { if (!DAR[D]) return bosh404(); const t = darslarQ(D).filter(d => tugagan(d.n)).length, j = darslarQ(D).length; return `${orqa('#/', 'Darslar')}<div class="gapk"><small>${D} · ${DAR[D][0]}</small><h1>${D} imtihoni</h1><p>30 ta savol: grammatika, tinglash, oʻqish, yozish. Savollar darslardagidan boshqa. Oʻtish uchun 80% kerak. Javoblar tahlili oxirida chiqadi.</p>${t < j ? `<p class="ogoh">Bu darajada ${t}/${j} dars tugallangan. Avval hammasini tugatgan maʼqul, lekin hozir ham sinab koʻrishingiz mumkin.</p>` : ''}${S.imt[D] ? `<p>Eng yaxshi natijangiz: <b>${S.imt[D]}%</b></p>` : ''}<button class="tug1" data-b="imt" data-n="${D}">Imtihonni boshlash</button></div>`; },
  men: () => {
    const t = KURS.darslar.filter(d => tugagan(d.n)).length, yod = Object.values(S.srs).filter(c => c.b >= 4).length, b = kunRaqam(), kn = Array.from({ length: 14 }, (_, i) => b - 13 + i), mx = Math.max(S.soz.maqsad, ...kn.map(k => S.kun[k] || 0));
    const otgan = Object.keys(DAR).filter(D => S.imt[D] >= 80);
    return `<h1 class="sar">${S.ism ? h(S.ism) : 'Natijalarim'}</h1><div class="stat"><div><b>${t}<small>/48</small></b><span>dars</span></div><div><b>${Object.keys(S.srs).length}</b><span>oʻrganilgan soʻz</span></div><div><b>${yod}</b><span>mustahkam yodda</span></div><div><b>${ketma()}</b><span>kun ketma-ket</span></div><div><b>${Math.round((S.gap?.sek || 0) / 60)}</b><span>daqiqa gapirdingiz</span></div><div><b>${Object.keys(S.hik || {}).length}<small>/48</small></b><span>hikoya</span></div></div>${tezlikT()}
      <section><h3>Oxirgi 14 kun</h3><div class="ust" role="img" aria-label="Kunlik ballar">${kn.map(k => { const v = S.kun[k] || 0, s = new Date(k * 864e5).getUTCDate(); return `<div title="${v} ball"><i class="${v >= S.soz.maqsad ? 'tola' : ''}" style="height:${v / mx * 100}%"></i><small>${s}</small></div>`; }).join('')}</div></section>
      ${otgan.length ? `<section><h3>Oʻtilgan imtihonlar</h3><div class="imr">${otgan.map(D => `<a class="${D}" href="#/imtihon/${D}">${D}<small>${S.imt[D]}%</small></a>`).join('')}</div></section>` : ''}
      <section><h3>Sozlamalar</h3><div class="soz"><label>Ism<input id="s-ism" value="${h(S.ism)}" maxlength="20"></label><label>Kunlik maqsad<select id="s-maq">${[[30, 'Yengil · 30 ball'], [50, 'Oʻrtacha · 50 ball'], [100, 'Jiddiy · 100 ball'], [150, 'Shiddatli · 150 ball']].map(q => `<option value="${q[0]}" ${S.soz.maqsad === q[0] ? 'selected' : ''}>${q[1]}</option>`).join('')}</select></label><label>Koʻrinish<select id="s-tema">${[['auto', 'Telefondagidek'], ['light', 'Yorugʻ'], ['dark', 'Tungi']].map(q => `<option value="${q[0]}" ${S.soz.tema === q[0] ? 'selected' : ''}>${q[1]}</option>`).join('')}</select></label></div></section>
      <section id="orn"><h3>Telefonga oʻrnatish</h3>${matchMedia('(display-mode: standalone)').matches ? '<p class="izoh">Dastur oʻrnatilgan.</p>' : `${ornat ? '<button class="tug1" data-b="ornat">Oʻrnatish</button>' : ''}<p class="izoh"><b>Android (Chrome):</b> yuqoridagi uch nuqta → «Ilovani oʻrnatish» yoki «Bosh ekranga qoʻshish».<br><b>iPhone (Safari):</b> «Ulashish» → «Ekranga qoʻshish».</p>`}</section>
      <section><h3>Internetsiz ishlash</h3><p class="izoh">Darajani yuklab olsangiz, video va ovozlar internetsiz ishlaydi. Yozma mashqlar shundoq ham ishlaydi.</p><div class="ofl">${Object.keys(DAR).map(D => `<button data-b="ofl" data-n="${D}">${ik('yukla')} ${D}<small></small></button>`).join('')}<button data-b="ofl" data-n="L">${ik('yukla')} Lugʻat<small></small></button></div></section>
      <section><h3>Natijani saqlash</h3><p class="izoh">Natijalar faqat shu telefonda turadi. Telefon almashtirsangiz, faylga saqlab, yangisida oching.</p><div class="ikki"><button class="tug2" data-b="chiqar">Faylga saqlash</button><button class="tug2" data-b="kirit">Fayldan tiklash</button></div></section>
      <section><h3>Qanday oʻqish kerak</h3><ol class="masl"><li>Har kuni «Bugungi reja»ni bajaring: 30–40 daqiqa. Haftada bir marta uch soatdan foydasi koʻp.</li><li>Har darsda videoni koʻrib, ovoz chiqarib takrorlang.</li><li>Yangi darsdan oldin soʻzlarni takrorlang va xatolar daftarini oching.</li><li>Haftada 3–4 marta erkin gapirib, ovozingizni eshiting.</li><li>B1 dan boshlab jonli odam yoki AI bilan suhbatlashing, inglizcha film koʻring.</li></ol><p class="izoh">Kurs B2 darajasigacha boʻlgan asosni beradi. Ravon gapirish esa shu asos ustiga jonli suhbat bilan quriladi, buni hech qaysi dastur oʻrnini bosa olmaydi.</p><button class="tug2 xavf" data-b="tozala">Hamma natijani oʻchirish</button></section>`;
  }
};
const bosh404 = () => `<div class="bosh0"><h1>Sahifa topilmadi</h1><a class="tug1" href="#/">Darslarga qaytish</a></div>`;
const sozRoyxat = (ws, id) => `<div class="sozr">${ws.map(w => { const c = S.srs[w[0]]; return `<div data-ayt="${h(w[0])}" data-id="${id}">${w[2] ? `<i>${w[2]}</i>` : ''}<div><b>${h(w[0])}</b><span>${h(w[1])}</span></div>${c ? `<em class="kuch" title="Yodlash darajasi">${[1, 2, 3, 4].map(i => `<u class="${c.b >= i ? 'on' : ''}"></u>`).join('')}</em>` : ''}${ik('ovoz')}</div>`; }).join('')}</div>`;
const grammatika = (d, id) => d.p.map(p => `<div class="qoi"><p>${boyoq(p.t)}</p>${p.b.map(b => b.f ? `<div class="form">${b.f.map(x => `<span>${h(x)}</span>`).join('')}</div>` : `<div class="mis" data-ayt="${h(b.x)}" data-id="${id || dId(d.n)}"><div><b>${h(b.x)}</b><small>${h(b.u)}</small></div>${ik('ovoz')}</div>`).join('')}</div>`).join('');

/* Dars bosqichlari sahifalari */
const BOSQICH = {
  v: d => { setTimeout(() => Video.och(d, $('#vid'), f => { if (f > .5) belgila(d.n, 'v', 10); $('#vk')?.classList.add('yon'); })); return `${orqa('#/dars/' + d.n, h(d.uz))}<h1 class="sar">Video dars</h1><div id="vid" class="vid"></div><p class="izoh">Mikrofon belgisi chiqqanda soʻzni ovoz chiqarib takrorlang.</p><button id="vk" class="tug1" data-b="bk" data-n="${d.n}" data-k="v">Koʻrdim, keyingisi: soʻzlar</button>`; },
  w: d => `${orqa('#/dars/' + d.n, h(d.uz))}<h1 class="sar">Yangi soʻzlar</h1><p class="izoh">Soʻzni bosib eshiting, takrorlang. Keyin mashqni boshlang.</p>${sozRoyxat(d.w, dId(d.n))}<div class="past"><button class="tug1" data-b="sozm" data-n="${d.n}">Soʻzlar mashqi</button></div>`,
  g: d => `${orqa('#/dars/' + d.n, h(d.uz))}<h1 class="sar">${h(d.g)}</h1>${CHIZ[d.n] ? `<div class="qoi">${chizma(d.n)}</div>` : ''}${grammatika(d)}<section><h3>Koʻp uchraydigan xatolar</h3>${d.e.map(e => `<div class="xat"><s>${h(e.x)}</s><b>${h(e.t)}</b><p>${boyoq(e.i)}</p></div>`).join('')}</section><div class="past"><button class="tug1" data-b="bk" data-n="${d.n}" data-k="g">Tushundim, mashqqa oʻtamiz</button></div>`,
  m: d => `${orqa('#/dars/' + d.n, h(d.uz))}<h1 class="sar">Mashqlar</h1><p>Boʻsh joyni toʻldirish, gap tuzish, eshitib yozish, tarjima${Nutq.bor ? ' va gapirish' : ''}. Xato qilsangiz, sababi tushuntiriladi va savol yana qaytadi.</p><button class="tug1" data-b="mashqm" data-n="${d.n}">Boshlash</button><h3>Darsdagi gaplar</h3><div class="sozr">${d.s.map(s => `<div data-ayt="${h(s.en)}" data-id="${dId(d.n)}"><div><b>${h(s.en)}</b><span>${h(s.uz)}</span></div>${ik('ovoz')}</div>`).join('')}</div>`,
  s: d => { setTimeout(() => suhbat(d)); return `${orqa('#/dars/' + d.n, h(d.uz))}<h1 class="sar">Suhbat</h1><div id="suh"></div>`; },
  r: d => { if (!d.t) return bosh404(); return `${orqa('#/dars/' + d.n, h(d.uz))}<h1 class="sar">Oʻqish va tinglash</h1><p class="izoh">Avval matnga qaramay tinglang, keyin oʻqing. Notanish soʻzni bossangiz, maʼnosi chiqadi.</p><div class="matnt">${ovozT(d.t, dId(d.n), 1)}<button class="kich" data-b="yash">Matnni yashirish</button></div><article class="mat" lang="en">${bosma(d.t)}</article><div class="past"><button class="tug1" data-b="matnq" data-n="${d.n}">Savollarga javob berish</button></div>`; },
  t: d => `${orqa('#/dars/' + d.n, h(d.uz))}<div class="gapk"><small>${d.n}-dars</small><h1>Dars testi</h1><p>${Math.min(d.q.length, 9) + 4 + 3} ta savol. 80% va undan yuqori natija bilan dars tugallangan hisoblanadi.</p>${S.dars[d.n]?.t ? `<p>Eng yaxshi natijangiz: <b>${S.dars[d.n].t}%</b></p>` : ''}<button class="tug1" data-b="testm" data-n="${d.n}">Testni boshlash</button></div>`
};
function belgila(n, k, ball) { const x = dh(n); if (!x[k]) { x[k] = 1; if (ball) xp(ball); } saqla(); }
const keyingiBosqich = n => { const d = KURS.darslar[n - 1], x = S.dars[n] || {}, q = bosqichlar(d).find(b => b[0] === 't' ? !tugagan(n) : !x[b[0]]); return q ? `#/dars/${n}/${q[0]}` : `#/dars/${n}`; };

/* Rolli suhbat */
function suhbat(d) {
  const J = $('#suh'); if (!J) return; const id = dId(d.n); let rol = null;
  const royx = q => `<div class="pufr">${d.d.map((g, i) => `<div class="puf ${g.k} ${q !== undefined && i > q ? 'yop' : ''} ${i === q ? 'hoz' : ''}" data-i="${i}" ${q === undefined ? `data-ayt="${h(g.en)}" data-id="${id}"` : ''}><b>${h(g.en)}</b><small>${h(g.uz)}</small><div class="bh"></div></div>`).join('')}</div>`;
  const bosh = () => { rol = null; J.innerHTML = `<p class="izoh">Avval butun suhbatni tinglang. Keyin bitta rolni oling: dastur sherigingiz boʻladi.</p>${royx()}<div class="past uch"><button class="tug2" data-u="hammasi">${ik('ovoz')} Tinglash</button><button class="tug1" data-u="A">Men A</button><button class="tug1" data-u="B">Men B</button></div>`; };
  const boshla = async r => {
    rol = r; const men = rol + Math.random(); J.dataset.s = men; let ball = 0, soni = 0;
    for (let i = 0; i < d.d.length; i++) {
      if (J.dataset.s !== String(men) || !J.isConnected) return; const g = d.d[i]; J.innerHTML = `${royx(i)}<div class="past" id="sp"></div>`; $(`[data-i="${i}"]`, J).scrollIntoView({ block: 'center', behavior: 'smooth' });
      if (g.k !== rol) { await Ovoz.ayt(g.en, id); await kut(250); continue; }
      const P = $('#sp', J); const natija = await new Promise(hal => {
        P.innerHTML = `<div class="jonli"></div><div class="ikki">${Nutq.bor ? `<button class="mikb" data-m>${ik('mik')}<span>Sizning navbatingiz</span></button>` : ''}<button class="tug2" data-k>${Nutq.bor ? 'Oʻtkazish' : 'Aytdim, davom'}</button></div>`; let n = 0, oxir = 0;
        $('[data-k]', P).onclick = () => { Nutq.bekor(); hal(oxir || (Nutq.bor ? null : 1)); };
        const m = $('[data-m]', P); if (m) m.onclick = async () => { if (Nutq.r) return Nutq.toxta(); m.classList.add('yoz'); const x = await Nutq.tingla(t => { $('.jonli', P).textContent = t; }); m.classList.remove('yoz'); if (!P.isConnected) return; if (x.xato) return $('.jonli', P).textContent = Nutq.sabab(x.xato); const q = TEKSHIR.nutq(x.matnlar, g.en); oxir = Math.max(oxir, q.ball); $('.jonli', P).innerHTML = `<div class="nut">${q.farq.filter(f => f.k !== '+').map(f => `<span class="${f.k === '=' ? 'ok' : 'no'}">${h(f.t)}</span>`).join(' ')}</div><small>${Math.round(q.ball * 100)}%</small>`; if (q.ball >= .9 || q.ball >= .8 && !q.muhim.length) { signal(true); setTimeout(() => hal(oxir), 900); } else { signal(false); $('span', m).textContent = 'Yana ayting'; if (++n >= 2) { $('[data-k]', P).textContent = 'Davom etish'; } } };
      });
      if (natija !== null) { ball += natija; soni++; }
    }
    if (soni) belgila(d.n, 's', 15); J.innerHTML = `<div class="yakun"><div class="yul katta">${soni ? Math.round(ball / soni * 100) + '%' : ik('ok')}</div><h2>${soni ? 'Suhbat yakunlandi' : 'Hali gapirmadingiz'}</h2><p>${soni ? 'Endi ikkinchi rolni ham sinab koʻring.' : 'Bosqich hisoblanishi uchun kamida bitta gapni ovoz chiqarib ayting.'}</p></div><div class="past uch"><button class="tug2" data-u="bosh">Boshidan</button><button class="tug2" data-u="${r === 'A' ? 'B' : 'A'}">Men ${r === 'A' ? 'B' : 'A'}</button><a class="tug1" href="${keyingiBosqich(d.n)}">Keyingisi</a></div>`;
  };
  J.onclick = async e => { const u = e.target.closest('[data-u]')?.dataset.u; if (!u) return; if (u === 'bosh') return bosh(); if (u === 'hammasi') { for (let i = 0; i < d.d.length; i++) { if (!J.isConnected || rol) return; $$('.puf', J).forEach((p, j) => p.classList.toggle('hoz', i === j)); if (!await Ovoz.ayt(d.d[i].en, id)) return; await kut(300); } return $$('.puf', J).forEach(p => p.classList.remove('hoz')); } boshla(u); };
  bosh();
}

/* Tugmalar */
let ornat = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); ornat = e; if (location.hash === '#/men') chizSahifa(); });
const otilgan = () => { const q = KURS.darslar.filter(d => S.dars[d.n]?.m || tugagan(d.n)); return q.length ? q : KURS.darslar.slice(0, 2); };
const BOS = {
  noldan() { S.ism = $('#ism').value.trim(); S.tanishdi = 1; saqla(); location.hash = '#/dars/1'; chizSahifa(); },
  daraja() { S.ism = $('#ism').value.trim(); saqla(); darajaTest(); },
  bk(e) { belgila(+e.dataset.n, e.dataset.k, 5); location.hash = keyingiBosqich(+e.dataset.n); },
  sozm(e) { const d = KURS.darslar[e.dataset.n - 1]; Seans.och({ nom: 'Soʻzlar', savollar: sozMashq(d.w.map(w => ({ en: w[0], uz: w[1], em: w[2], id: dId(d.n) }))), tugadi: () => { belgila(d.n, 'w'); keyin(d.n); } }); },
  mashqm(e) { const d = KURS.darslar[e.dataset.n - 1]; Seans.och({ nom: 'Mashqlar', savollar: darsMashq(d), tugadi: () => { belgila(d.n, 'm'); keyin(d.n); } }); },
  matnq(e) { const d = KURS.darslar[e.dataset.n - 1]; const g = d.t.match(/[^.!?]+[.!?]+["”]?/g).map(s => s.trim()).filter(s => { const n = s.split(' ').length; return n >= 5 && n <= 11 && !/["“”]/.test(s); }); Seans.och({ nom: 'Matn', savollar: [...d.c.map(q => ({ ...Q.test(q), id: dId(d.n) })), ...aral(g).slice(0, 2).map(s => ({ k: 'tuz', n: d.n, uz: 'Matndagi gapni tiklang', togri: s }))], tugadi: () => { belgila(d.n, 'r'); keyin(d.n); } }); },
  testm(e) { const d = KURS.darslar[e.dataset.n - 1]; Seans.och({ nom: 'Test', imtihon: true, savollar: darsTest(d), tugadi: f => { const x = dh(d.n), old = tugagan(d.n); x.t = Math.max(x.t || 0, f); if (f >= 80) { if (!old) xp(30); Seans.href = d.n < 48 ? `#/dars/${d.n + 1}` : '#/'; return old ? '' : 'Dars tugallandi! Keyingi dars ochiq.'; } return 'Oʻtish uchun 80% kerak. Xatolarni qayta ishlab, yana urinib koʻring.'; } }); },
  takror() { const q = kartalar(); if (!q.length) return xabar('Bugunga takrorlash yoʻq. Yangi dars oʻting.'); Seans.och({ nom: 'Takrorlash', key: 'takror', savollar: aral(q).slice(0, 25).map(k => { const w = sozTop(k); if (!w) return null; const b = S.srs[k].b; return { ...(b < 2 ? Q.soz(w, 0) : b < 3 ? Q.soz(w, 1) : b === 4 ? Q.soz(w, 2) : Q.sozyoz(w)), takror: 1 }; }) }); },
  aralash() { const o = otilgan(), g = aral(o.flatMap(d => d.s.map(s => [s, d.n]))), t = aral(o.flatMap(d => d.q.map(q => [q, d.n]))); Seans.och({ nom: 'Aralash', key: 'aralash', savollar: aral([...t.slice(0, 5).map(x => Q.test(...x)), ...g.slice(0, 3).map(x => Q.yoz(...x)), ...g.slice(3, 5).map(x => Q.eshit(...x)), ...g.slice(5, 7).map(x => Q.tuz(...x)), ...g.slice(7, 10).map(x => Q.bosh(...x))]) }); },
  tinglash() { Seans.och({ nom: 'Tinglash', key: 'tinglash', savollar: aral(otilgan().flatMap(d => d.s.map(s => Q.eshit(s, d.n)))).slice(0, 10) }); },
  fel() { Seans.och({ nom: 'Feʼllar', savollar: aral(FELLAR).slice(0, 12).map((f, i) => { const s = 1 + i % 2, t = f[s].split('/')[0], v = aral([...new Set([t, f[0], f[3 - s].split('/')[0], f[0] + (f[0].endsWith('e') ? 'd' : 'ed'), f[0] + 'en'])].filter(x => x !== t)).slice(0, 3); return i % 3 === 2 ? { k: 'bosh', savol: `${f[0]} → ___`, uz: `${f[3]} · ${s + 1}-shakli`, togri: t, toliq: null, izoh: f.slice(0, 3).join(' – ') } : { k: 'tanla', savol: `${f[0]} → ___`, uz: `${f[3]} · ${s + 1}-shakli`, v: [t, ...v], t: 0, izoh: f.slice(0, 3).join(' – '), tur: 'zamon' }; }) }); },
  xatoi() { Seans.och({ nom: 'Xatolar', savollar: S.xato.slice(0, 15).map(y => ({ ...y.x })) }); },
  soya() { if (!Nutq.bor) return xabar('Bu brauzer nutqni tanimaydi. Chrome orqali oching.'); Seans.och({ nom: 'Takrorlash', key: 'soya', savollar: aral(otilgan().flatMap(d => [...d.s, ...d.d].map(s => Q.gapir(s, d.n)))).slice(0, 10) }); },
  mavzum(e) { const m = KURS.mavzular[e.dataset.n - 1], id = 'm' + String(m.id).padStart(2, '0'); const w = aral(m.w).sort((a, b) => (S.srs[a[0]]?.b || 0) - (S.srs[b[0]]?.b || 0)).slice(0, 10).map(w => ({ en: w[0], uz: w[1], em: '', id })); Seans.och({ nom: m.nom, key: 'mavzu', savollar: sozMashq(w) }); },
  yash(e) { const m = $('.mat'); m.classList.toggle('xira'); e.textContent = m.classList.contains('xira') ? 'Matnni koʻrsatish' : 'Matnni yashirish'; },
  async ornat() { ornat.prompt(); await ornat.userChoice; ornat = null; chizSahifa(); },
  async ofl(b) { if (b.disabled) return; const D = b.dataset.n, s = $('small', b); b.disabled = true; const f = D === 'L' ? KURS.mavzular.map(m => 'm' + String(m.id).padStart(2, '0')) : darslarQ(D).flatMap(d => [dId(d.n), 'v' + dId(d.n).slice(1)]); let n = 0; try { for (const x of f) { const r = await fetch(ovozManzil(x)); if (!r.ok) throw 0; await r.arrayBuffer(); s.textContent = `${Math.round(++n / f.length * 100)}%`; } s.textContent = 'Tayyor'; b.classList.add('tayyor'); } catch { s.textContent = 'Uzildi, qayta bosing'; } b.disabled = false; },
  chiqar() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); S.zaxira = kunRaqam(); saqla(); a.download = `tilmoch-natija-${new Date().toISOString().slice(0, 10)}.json`; a.click(); },
  kirit() { const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.onchange = async () => { try { const s = JSON.parse(await i.files[0].text()); if (typeof s.xp !== 'number' || !s.dars || !s.srs) throw 0; if (!confirm('Hozirgi natijalar fayldagisi bilan almashtiriladi. Davom etasizmi?')) return; S = { ...structuredClone(BOSH), ...s }; saqla(); tema(); chizSahifa(); xabar('Natijalar tiklandi'); } catch { xabar('Bu fayl mos emas'); } }; i.click(); },
  tozala() { if (confirm('Hamma natija, soʻzlar va xatolar daftari oʻchadi. Qaytarib boʻlmaydi. Oʻchirilsinmi?')) { S = structuredClone(BOSH); saqla(); tema(); location.hash = '#/'; chizSahifa(); } }
};
function tezlikT() {
  const r = S.gap?.r || []; if (r.length < 2) return ''; const q = r.slice(-20), mx = Math.max(130, ...q.map(x => x[1]));
  return `<section><h3>Gapirish tezligi</h3><p class="izoh">Daqiqasiga nechta soʻz aytganingiz. 100 dan oshsa, ravon eshitiladi.</p><div class="ust">${q.map(x => `<div title="${x[1]}"><i class="${x[1] >= 100 ? 'tola' : ''}" style="height:${x[1] / mx * 100}%"></i><small>${x[1]}</small></div>`).join('')}</div></section>`;
}
function keyin(n) { Seans.href = keyingiBosqich(n); }
function darajaTest() {
  const D = Object.keys(DAR), blok = x => aral(darslarQ(x).flatMap(d => d.q.map(q => Q.test(q, d.n)))).slice(0, 6); let i = 0;
  const yakun = b => { S.tanishdi = 1; S.boshDars = b; S.reja = { k: (b - 1) * 7, b: {} }; saqla(); return `Tavsiya: ${b}-darsdan boshlang (${KURS.darslar[b - 1].dar}). Boshqa darslar ham ochiq.`; };
  const yur = () => Seans.och({ nom: D[i], imtihon: true, savollar: blok(D[i]), tugadi: f => { const xq = S.xato.length; const ilk = darslarQ(D[i])[0].n; if (f >= 80 && i < 3) { i++; setTimeout(() => { Seans.yop(); setTimeout(yur, 120); }, 1800); return `${D[i - 1]} joyida. Hozir ${D[i]} savollari ochiladi…`; } return yakun(f >= 80 ? 41 : f >= 50 ? darslarQ(D[i])[darslarQ(D[i]).length / 2 | 0].n : ilk); } });
  yur();
}

/* Yo'naltirish */
function tema() { const t = S.soz.tema; if (t === 'auto') delete document.documentElement.dataset.tema; else document.documentElement.dataset.tema = t; }
function chizSahifa() {
  if (!KURS || Seans.faol) return; Video.yop(); Ovoz.toxta(); Nutq.bekor(); if (Yozgich.m) Yozgich.tugat(); ieToxta();
  const q = location.hash.replace(/^#\/?/, '').split('/'), k = q[0] in SAHIFA && q[0] !== 'salom' ? q[0] : q[0] ? null : '';
  $('#app').innerHTML = `<main class="sah s-${k || 'uy'}">${k === null ? bosh404() : SAHIFA[k](...(['dars', 'mavzu', 'hik', 'tal', 'sj', 'vaz', 'matn', 'gp'].includes(k) ? [+q[1], q[2]] : q.slice(1)))}</main>`;
  const t = { '': 0, dars: 0, imtihon: 0, mashq: 1, xatolar: 1, grammatika: 1, fellar: 1, matnlar: 1, matn: 1, plus: 1, gp: 1, ielts: 1, reja: 0, hikoyalar: 2, hik: 2, talaffuz: 2, tal: 2, savollar: 2, sj: 2, vaziyatlar: 2, vaz: 2, gapirish: 2, gap: 2, lugat: 3, mavzu: 3, sozi: 3, mening: 3, men: 4 }[k];
  $('#nav').innerHTML = S.tanishdi ? [['', 'yol', 'Darslar'], ['mashq', 'mashq', 'Mashq'], ['gapirish', 'mik', 'Gapirish'], ['lugat', 'lugat', 'Lugʻat'], ['men', 'men', 'Men']].map((n, i) => `<a href="#/${n[0]}" ${i === t ? 'aria-current="page"' : ''}>${ik(n[1])}<span>${n[2]}</span>${i === 1 && kartalar().length ? '<u></u>' : ''}</a>`).join('') : ''; document.body.classList.toggle('navsiz', !S.tanishdi);
}
let joyi = {}; addEventListener('hashchange', e => { const o = new URL(e.oldURL).hash; joyi[o] = scrollY; chizSahifa(); scrollTo(0, ['', '#/'].includes(location.hash) ? joyi[location.hash] || 0 : 0); });
// Seans tugagach ochiladigan sahifa: natija oynasi yopilganda o'tamiz, undan oldin emas
addEventListener('popstate', () => { if (Seans.faol) Seans.yop(true); if (Seans.href) { const u = Seans.href; Seans.href = null; location.replace(u); } });
$('#app').addEventListener('click', e => {
  const b = e.target.closest('[data-b]'); if (b) return BOS[b.dataset.b]?.(b);
  const y = e.target.closest('[data-yt]'); if (y) { if (!navigator.onLine) return xabar('YouTube uchun internet kerak'); const f = document.createElement('div'); f.className = 'ytf'; f.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${y.dataset.yt}?autoplay=1&rel=0" title="YouTube darsi" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><a href="https://www.youtube.com/watch?v=${y.dataset.yt}" target="_blank" rel="noopener">YouTubeʼda ochish</a>`; y.replaceWith(f); return; }
});
$('#app').addEventListener('input', e => {
  if (e.target.id === 's-ism') { S.ism = e.target.value.trim(); saqla(); }
});
$('#app').addEventListener('change', e => { if (e.target.id === 's-maq') { S.soz.maqsad = +e.target.value; saqla(); } if (e.target.id === 's-tema') { S.soz.tema = e.target.value; saqla(); tema(); } });

