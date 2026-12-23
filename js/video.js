/* Video dars pleyeri: sahna = vaqtning sof funksiyasi, ovoz yo'li mp3 */
'use strict';
const Video = {
  och(d, joy, tugadi) {
    this.yop(); const V = d.v, el = new Audio(); let sah = -1, sub = -1, url = null, hisob = 0, raf = 0, yopiq = false, qulf = null;
    joy.innerHTML = `<div class="ekran" tabindex="0" aria-label="Video dars">
      <div class="gir"></div><div class="sahna"></div><div class="subt"></div>
      <button class="katta-play" aria-label="Boshlash">${ik('play')}</button>
      <div class="boshq"><div class="yolak"><div class="toldi"></div>${V.sahna.filter(s => s.bob).map(s => `<i style="left:${s.t / V.dav * 100}%"></i>`).join('')}<input type="range" min="0" max="${V.dav}" step="0.1" value="0" aria-label="Vaqt"></div>
      <div class="tug"><button data-v="play" aria-label="Boshlash yoki toʻxtatish">${ik('play')}</button><button data-v="-10" aria-label="10 soniya orqaga">−10</button><button data-v="+10" aria-label="10 soniya oldinga">+10</button><span class="vaqt"></span><button data-v="tez">1×</button><button data-v="sub" aria-label="Subtitr">CC</button><button data-v="full" aria-label="Toʻliq ekran">${ik('katta')}</button></div></div></div>
      <div class="boblar">${V.sahna.filter(s => s.bob).map(s => `<button data-t="${s.t}">${h(s.nom)}</button>`).join('')}</div>`;
    const E = $('.ekran', joy), Sx = $('.sahna', joy), R = $('input', joy), vaqtF = t => `${t / 60 | 0}:${String(t % 60 | 0).padStart(2, '0')}`;
    const html = s => {
      const it = (x, i) => `<div data-c="${i}">${x}</div>`;
      if (s.k === 'bosh') return `<div class="s-bosh"><div class="yul">${d.n}</div><small>${d.dar} · ${d.n}-${d.film ? 'qism' : 'dars'}</small><h2>${h(d.en)}</h2><h3>${h(d.uz)}</h3><p>${h(d.maqsad)}</p></div>`;
      if (s.k === 'bolim') return `<div class="s-bolim"><div class="yul">${ik({ 'Yangi soʻzlar': 'soz', Suhbat: 'suhbat', Hikoya: 'matn', 'Ortidan takrorlang': 'mik', 'Toʻliq tinglash': 'ovoz', 'Koʻp uchraydigan xatolar': 'x' }[s.nom] || 'gram')}</div><h2>${h(s.nom)}</h2></div>`;
      if (s.k === 'soz') { const w = d.w[s.i]; return `<div class="s-soz">${w[2] ? `<div class="em">${w[2]}</div>` : ''}<div data-c="0" class="ens">${h(w[0])}</div><div data-c="1" class="uzs">${h(w[1])}</div><div data-c="2" class="tak">${ik('mik')} Takrorlang</div><div class="nuq">${d.w.map((_, i) => `<i class="${i <= s.i ? 'on' : ''}"></i>`).join('')}</div></div>`; }
      if (s.k === 'gap' || s.k === 'soya' || s.k === 'tinch') { const g = d.g[s.i]; return `<div class="s-gap"><div class="em">${g[2]}</div><div data-c="0" class="ens">${h(g[0])}</div>${s.k === 'gap' ? `<div data-c="1" class="uzs">${h(g[1])}</div>` : s.k === 'soya' ? `<div data-c="1" class="tak">${ik('mik')} Siz ayting</div>` : ''}<div class="nuq">${d.g.map((_, i) => `<i class="${i <= s.i ? 'on' : ''}"></i>`).join('')}</div></div>`; }
      if (s.k === 'qoida') { const p = d.p[s.i]; return `<div class="s-qoida">${s.i === 0 ? chizma(d.n) : ''}<p>${boyoq(p.t)}</p>${p.b.map((b, i) => it(b.f ? `<div class="form">${b.f.map(x => `<span>${h(x)}</span>`).join('')}</div>` : `<div class="mis"><b>${h(b.x)}</b><small>${h(b.u)}</small></div>`, i)).join('')}</div>`; }
      if (s.k === 'xato') { const e = d.e[s.i]; return `<div class="s-xato">${it(`<div class="yom">${ik('x')}<span>${h(e.x)}</span></div>`, 0)}${it(`<div class="yax">${ik('ok')}<span>${h(e.t)}</span></div>`, 1)}${it(`<p>${boyoq(e.i)}</p>`, 2)}</div>`; }
      if (s.k === 'suhbat') return `<div class="s-suh">${d.d.map((g, i) => `<div data-c="${i}" class="puf ${g.k}"><b>${h(g.en)}</b><small>${h(g.uz)}</small></div>`).join('')}</div>`;
      return `<div class="s-bosh"><div class="yul">${ik('ok')}</div><h2>Well done!</h2><h3>Barakalla!</h3><p>${d.film ? 'Endi oʻzingiz aytib bering.' : 'Endi mashqlarga oʻting.'}</p></div>`;
    };
    const moslash = () => { let k = 1; Sx.style.setProperty('--k', 1); const I0 = Sx.firstElementChild; while (I0 && k > .5 && I0.offsetHeight > Sx.clientHeight + 1) { k -= .06; Sx.style.setProperty('--k', k); } };
    const chiz = t => {
      let i = V.sahna.length - 1; while (i > 0 && V.sahna[i].t > t + .02) i--;
      if (i !== sah) { sah = i; Sx.dataset.o = ''; E.dataset.s = V.sahna[i].k; Sx.innerHTML = `<div class="ich">${html(V.sahna[i])}</div>`; moslash(); }
      const c = V.sahna[i].c || []; $$('[data-c]', Sx).forEach(e => { const j = +e.dataset.c, on = c[j] <= t + .05; e.classList.toggle('on', on); e.classList.toggle('joriy', on && !(c[j + 1] <= t)); });
      if (V.sahna[i].k === 'suhbat') { // faqat oxirgi 4 gap ko'rinadi
        const o = Math.max(0, c.filter(x => x <= t + .05).length - 1);
        if (Sx.dataset.o !== i + '.' + o) { Sx.dataset.o = i + '.' + o; $$('[data-c]', Sx).forEach(e => { e.hidden = +e.dataset.c < o - 3 || +e.dataset.c > Math.max(o, 3); }); moslash(); }
      }
      let j = V.sub.length - 1; while (j >= 0 && V.sub[j][0] > t + .02) j--;
      if (j !== sub) { sub = j; $('.subt', joy).innerHTML = j < 0 ? '' : `<span>${boyoq(V.sub[j][1])}</span>`; }
      R.value = t; $('.toldi', joy).style.width = t / V.dav * 100 + '%'; $('.vaqt', joy).textContent = `${vaqtF(t)} / ${vaqtF(V.dav)}`;
    };
    const hal = () => { chiz(el.currentTime); if (!el.paused && !yopiq) raf = requestAnimationFrame(hal); };
    const holat = () => { const p = el.paused; E.classList.toggle('yuradi', !p); $('[data-v=play]', joy).innerHTML = ik(p ? 'play' : 'pauza'); };
    const yukla = async () => { if (url) return; E.classList.add('yuk'); try { const r = await fetch(ovozManzil(d.id || 'v' + String(d.n).padStart(2, '0'))); if (!r.ok) throw 0; url = URL.createObjectURL(new Blob([await r.arrayBuffer()], { type: 'audio/mpeg' })); if (!yopiq) el.src = url; } finally { E.classList.remove('yuk'); } };
    const yur = async () => {
      if (!el.paused) return el.pause();
      Ovoz.toxta(); try { const t = +R.value; await yukla(); if (yopiq) return; if (Math.abs(el.currentTime - t) > .5 && t < V.dav - .5) el.currentTime = t; el.playbackRate = +($('[data-v=tez]', joy).textContent.replace('×', '')); await el.play(); } catch (e) { if (e?.name !== 'AbortError') xabar('Video yuklanmadi. Internetni tekshiring.'); }
    };
    const sakra = async t => { t = Math.max(0, Math.min(V.dav, t)); if (url) el.currentTime = t; chiz(t); };
    el.onplay = async () => { E.classList.add('bosl'); holat(); cancelAnimationFrame(raf); hal(); try { qulf = await navigator.wakeLock?.request('screen'); } catch { } };
    el.onpause = () => { holat(); qulf?.release?.(); qulf = null; };
    let oldT = 0; el.ontimeupdate = () => { const t = el.currentTime; if (document.hidden) chiz(t); if (t > oldT && t - oldT < 2) hisob += t - oldT; oldT = t; };
    el.onended = () => { chiz(V.dav); tugadi?.(hisob / V.dav); };
    $('.katta-play', joy).onclick = yur; Sx.onclick = yur; $('.gir', joy).onclick = yur;
    R.oninput = () => sakra(+R.value);
    E.onkeydown = e => { if (e.target === R) return; if (e.key === ' ' && e.target === E) { e.preventDefault(); yur(); } if (e.key === 'ArrowLeft') sakra(+R.value - 5); if (e.key === 'ArrowRight') sakra(+R.value + 5); };
    joy.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.t) { sakra(+b.dataset.t); if (el.paused) yur(); }
      const v = b.dataset.v; if (v === 'play') yur(); if (v === '-10' || v === '+10') sakra(+R.value + +v);
      if (v === 'tez') { const q = [1, 1.25, .75]; const t = q[(q.indexOf(parseFloat(b.textContent)) + 1) % 3]; b.textContent = t + '×'; el.playbackRate = t; }
      if (v === 'sub') { S.soz.sub ^= 1; saqla(); E.classList.toggle('subsiz', !S.soz.sub); moslash(); }
      if (v === 'full') document.fullscreenElement ? document.exitFullscreen() : E.requestFullscreen ? E.requestFullscreen().catch(() => { }) : E.classList.toggle('soxta-full');
    };
    const olcham = () => moslash(); addEventListener('resize', olcham);
    E.classList.toggle('subsiz', !S.soz.sub); chiz(0);
    this.yop = () => { yopiq = true; cancelAnimationFrame(raf); el.pause(); el.removeAttribute('src'); if (url) URL.revokeObjectURL(url); removeEventListener('resize', olcham); this.yop = () => { }; };
    this.sinov = { chiz, sakra, V };
  },
  yop() { }
};
