/* Umumiy qism: holat, saqlash, ovoz, nutqni tanish */
'use strict';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const h = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const boyoq = s => h(s).replace(/\*(.+?)\*/g, '<b class="en">$1</b>');
const aral = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const kunRaqam = (d = new Date()) => Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5);
const kut = ms => new Promise(r => setTimeout(r, ms));

const I = { // ikonkalar (24x24, chiziqli)
  yol: '<path d="M4 19V6a2 2 0 0 1 2-2h13v14H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13"/>', mashq: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="1.5"/>',
  mik: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', lugat: '<path d="m4 18 5-12 5 12M6 14h6M15 18a3 3 0 1 0 5-2.2V18M20 12v6"/>', men: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
  ovoz: '<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>', sekin: '<path d="M4 9v6h4l5 4V5L8 9zM17 9v6"/>', play: '<path d="M7 4v16l13-8z" fill="currentColor"/>', pauza: '<path d="M8 5v14M16 5v14" stroke-width="4"/>',
  orqa: '<path d="m14 5-7 7 7 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', ok: '<path d="m5 13 5 5 9-11"/>', savol: '<circle cx="12" cy="12" r="9"/><path d="M9.3 9.3a2.8 2.8 0 1 1 4 2.6c-.9.4-1.3 1-1.3 1.9M12 17v.1"/>', ong: '<path d="m9 5 7 7-7 7"/>', katta: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', qidir: '<circle cx="11" cy="11" r="6"/><path d="m16 16 5 5"/>',
  soz: '<path d="M4 6h16M4 12h10M4 18h7"/>', video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>', gram: '<path d="M5 4h14v16H5zM9 9h6M9 13h6"/>', suhbat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>', matn: '<path d="M6 3h9l4 4v14H6zM9 12h7M9 16h5"/>', test: '<path d="M4 7l2 2 3-4M4 16l2 2 3-4M13 7h7M13 17h7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', yukla: '<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>', olov: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-5 1-9z"/>', yozuv: '<circle cx="12" cy="12" r="5" fill="currentColor"/><circle cx="12" cy="12" r="9"/>'
};
const ik = (n, c = '') => `<svg class="ik ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

/* ---------- holat ---------- */
const KALIT = 'ravon-v1';
const BOSH = { ism: '', xp: 0, kun: {}, dars: {}, srs: {}, xato: [], tur: {}, imt: {}, soz: { maqsad: 50, tema: 'auto', sub: 0 }, boshlandi: kunRaqam() };
let S = (() => { try { const s = JSON.parse(localStorage.getItem(KALIT)); return s ? { ...BOSH, ...s, soz: { ...BOSH.soz, ...s.soz } } : structuredClone(BOSH); } catch { return structuredClone(BOSH); } })();
const saqla = () => { try { localStorage.setItem(KALIT, JSON.stringify(S)); } catch (e) { xabar('Natijani saqlab boʻlmadi: telefon xotirasi toʻla'); } };
const bugun = () => S.kun[kunRaqam()] || 0;
function xp(n) { S.xp += n; const k = kunRaqam(), old = S.kun[k] || 0; S.kun[k] = old + n; saqla(); if (old < S.soz.maqsad && old + n >= S.soz.maqsad) setTimeout(() => xabar('Bugungi maqsad bajarildi. Zoʻr!'), 600); }
function ketma() { let k = kunRaqam(), n = 0; if (!S.kun[k]) k--; while (S.kun[k]) { n++; k--; } return n; }
const dh = n => S.dars[n] || (S.dars[n] = {});

/* Darsning bosqichlari */
function bosqichlar(d) {
  return [['v', 'Video dars', 'video', 'Tomosha qiling va takrorlang'], ['w', 'Yangi soʻzlar', 'soz', `${d.w.length} ta soʻz`], ['g', 'Grammatika', 'gram', d.g], ['m', 'Mashqlar', 'mashq', 'Yozish, tinglash, tuzish'],
  ['s', 'Suhbat', 'suhbat', 'Rolni ovoz chiqarib ayting'], ...(d.t ? [['r', 'Oʻqish va tinglash', 'matn', 'Matn va savollar']] : []), ['t', 'Dars testi', 'test', 'Oʻtish uchun 80%']];
}
const darsFoiz = d => { const b = bosqichlar(d), x = S.dars[d.n] || {}; return b.filter(k => k[0] === 't' ? x.t >= 80 : x[k[0]]).length / b.length; };
const tugagan = n => (S.dars[n]?.t || 0) >= 80;

/* ---------- takrorlash (Leitner) ---------- */
const ORALIQ = [0, 1, 2, 4, 8, 16, 35, 80];
function kartaQosh(k, m) { if (!S.srs[k]) S.srs[k] = { b: 1, d: kunRaqam() + 1, ...m }; }
function kartaBaho(k, ok) { const c = S.srs[k]; if (!c) return; c.b = ok ? Math.min(c.b + 1, 7) : 1; c.d = kunRaqam() + ORALIQ[c.b]; c.o = (c.o || 0) + 1; }
const kartalar = () => { const b = kunRaqam(); return Object.entries(S.srs).filter(([, c]) => c.d <= b).map(([k]) => k); };

/* ---------- ovoz ---------- */
const Ovoz = {
  el: new Audio(), buf: new Map(), url: null, joriy: 0,
  async sprayt(id) {
    if (!this.buf.has(id)) this.buf.set(id, fetch(ovozManzil(id)).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).catch(e => { this.buf.delete(id); throw e; }));
    const p = this.buf.get(id); if (this.buf.size > 8) this.buf.delete(this.buf.keys().next().value); return p;
  },
  /** id: 'd05' yoki 'm03' */
  async ayt(matn, id, tezlik = 1) {
    this.toxta(); const men = ++this.joriy, o = id && ovozManba(id)?.a?.[matn];
    if (o) try {
      const b = await this.sprayt(id); if (men !== this.joriy) return false;
      if (this.url) URL.revokeObjectURL(this.url);
      this.url = URL.createObjectURL(new Blob([b.slice(o[0] * 144, (o[0] + o[1]) * 144)], { type: 'audio/mpeg' }));
      const e = this.el; e.src = this.url; e.defaultPlaybackRate = e.playbackRate = tezlik; e.preservesPitch = true;
      await e.play();
      await new Promise(r => { this.tugat = r; e.onended = e.onerror = r; });
      return men === this.joriy;
    } catch (e) { if (e.name === 'NotAllowedError' || e.name === 'AbortError') return false; }
    return this.robot(matn, tezlik, men);
  },
  robot(matn, tezlik, men) { // yozilgan ovoz bo'lmasa, telefonning o'z ovozi
    if (!window.speechSynthesis) return false;
    return new Promise(r => { const u = new SpeechSynthesisUtterance(matn); u.lang = 'en-US'; u.rate = .9 * tezlik; const v = speechSynthesis.getVoices().find(v => /^en[-_]US/i.test(v.lang)); if (v) u.voice = v; u.onend = u.onerror = () => r(men === this.joriy); this.tugat = () => r(false); speechSynthesis.speak(u); });
  },
  toxta() { this.joriy++; this.el.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); this.tugat?.(); this.tugat = null; }
};
const ovozManba = id => id[0] === 'i' ? IELTS?.ov[id] : ({ d: KURS.darslar, m: KURS.mavzular, h: KURS.hikoyalar, q: KURS.savollar, t: KURS.talaffuz, z: KURS.vaziyatlar, p: KURS.plus, r: KURS.matnlar }[id[0]])[+id.slice(1) - 1];
const ovozManzil = id => id[0] === 'v' ? `audio/${id}.mp3?v=${KURS.darslar[+id.slice(1) - 1].vv}` : id[0] === 'f' ? `audio/${id}.mp3?v=${KURS.hikoyalar[+id.slice(1) - 1].vv}` : `audio/${id}.mp3?v=${ovozManba(id).av}`;
const dId = n => 'd' + String(n).padStart(2, '0');
const ovozT = (matn, id, sekin) => `<button class="ovoz" data-ayt="${h(matn)}" data-id="${id || ''}" aria-label="Eshitish">${ik('ovoz')}</button>${sekin ? `<button class="ovoz sek" data-ayt="${h(matn)}" data-id="${id || ''}" data-tez=".7" aria-label="Sekin eshitish">${ik('sekin')}<i>0.7×</i></button>` : ''}`;
document.addEventListener('click', e => { const b = e.target.closest('[data-ayt]'); if (b) { e.stopPropagation(); b.classList.add('chal'); Ovoz.ayt(b.dataset.ayt, b.dataset.id, +b.dataset.tez || 1).finally(() => b.classList.remove('chal')); } }, true);

/* qisqa signal: to'g'ri / noto'g'ri */
let actx; function signal(ok) { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); (ok ? [660, 880] : [220, 180]).forEach((f, i) => { const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * .09; o.frequency.value = f; o.type = ok ? 'sine' : 'triangle'; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g).connect(actx.destination); o.start(t); o.stop(t + .24); }); } catch { } if (!ok) navigator.vibrate?.(60); }

/* ---------- nutqni tanish va yozib olish ---------- */
const Nutq = {
  bor: !!(window.SpeechRecognition || window.webkitSpeechRecognition),
  /** Tinglaydi → {matnlar:[…]} yoki {xato} */
  tingla(jonli, uzoq) {
    Ovoz.toxta(); this.bekor();
    return new Promise(hal => {
      const R = window.SpeechRecognition || window.webkitSpeechRecognition, r = new R(); this.r = r; let m = [], tayyor = '', xato = '';
      r.lang = 'en-US'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = !!uzoq;
      r.onresult = e => { let t = ''; tayyor = ''; for (const x of e.results) { if (x.isFinal) tayyor += x[0].transcript + ' '; else t += x[0].transcript; } const s = e.results[e.results.length - 1]; m = uzoq ? [tayyor + t] : [...s].map(a => a.transcript); jonli?.(uzoq ? tayyor + t : s[0].transcript); };
      r.onerror = e => { xato = e.error; };
      r.onend = () => { if (this.r === r) this.r = null; hal(m.length && m[0].trim() ? { matnlar: m } : { xato: xato || 'no-speech' }); };
      try { r.start(); } catch (e) { hal({ xato: 'start' }); }
    });
  },
  toxta() { this.r?.stop(); }, bekor() { this.r?.abort(); this.r = null; },
  sabab(x) { return { 'no-speech': 'Ovoz eshitilmadi. Mikrofonga yaqinroq gapiring.', 'not-allowed': 'Mikrofonga ruxsat berilmagan. Brauzer sozlamalarida ruxsat bering.', 'service-not-allowed': 'Bu brauzer nutqni tanimaydi. Chrome orqali oching.', network: 'Nutqni tanish uchun internet kerak.', 'audio-capture': 'Mikrofon topilmadi.', aborted: 'Toʻxtatildi.' }[x] || 'Tushunib boʻlmadi, yana urinib koʻring.'; }
};
const Yozgich = {
  async boshla() { Nutq.bekor(); const s = await navigator.mediaDevices.getUserMedia({ audio: true }), q = []; this.m = new MediaRecorder(s); this.m.ondataavailable = e => q.push(e.data); this.tayyor = new Promise(r => this.m.onstop = () => { s.getTracks().forEach(t => t.stop()); r(URL.createObjectURL(new Blob(q, { type: this.m.mimeType }))); }); this.m.start(); },
  async tugat() { if (!this.m) return null; if (this.m.state !== 'inactive') this.m.stop(); const u = await this.tayyor; this.m = null; return u; }
};

/* ---------- kichik xabar ---------- */
function xabar(m) { const e = document.createElement('div'); e.className = 'xabar'; e.setAttribute('role', 'status'); e.textContent = m; document.body.append(e); setTimeout(() => e.classList.add('ket'), 2800); setTimeout(() => e.remove(), 3200); }
