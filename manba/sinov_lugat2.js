/* O'zbekcha -> inglizcha qidiruv sinovi (manba/lugat/teskari.txt): kutilgan so'z birinchi 3 tada chiqishi kerak. node manba/sinov_lugat2.js */
const fs = require('fs'), vm = require('vm'), B = __dirname + '/..';
global.window = global; global.document = { addEventListener() { }, body: {} }; global.navigator = {}; global.SAHIFA = {}; global.BOS = {}; global.S = {}; global.SOZLAR = [];
global.$ = () => ({ addEventListener() { } }); global.$$ = () => []; global.TEKSHIR = require(B + '/js/tekshir.js'); global.setTimeout = () => 0;
const q = f => fs.readFileSync(B + '/js/' + f, 'utf8');
vm.runInThisContext(q('qoshimcha.js')); vm.runInThisContext(q('lugat.js') + ';global.Lugat=Lugat;');
global.fetch = async () => ({ ok: true, text: async () => fs.readFileSync(B + '/data/lugat.txt', 'utf8') });
(async () => {
  await Lugat.yukla(); console.log(Lugat.S.length, 'soʻz');
  const K = fs.readFileSync(process.argv[2] || B + '/manba/lugat/teskari.txt', 'utf8').split(/[;\n]/).map(x => x.trim()).filter(Boolean).map(x => { const [a, b] = x.split('='); return [a.trim(), b.split(',').map(y => y.trim())]; });
  let x = 0; const E = []; for (const [s, T] of K) { const r = Lugat.qidir(s).slice(0, 3).map(y => y.w.en.toLowerCase()); if (!T.some(t => r.includes(t))) { x++; E.push(`${s} → ${T.join('/')} | ${r.join(', ')}`); } }
  console.log(E.join('\n')); console.log(K.length - x, '/', K.length); process.exit(x > K.length * .02 ? 1 : 0);
})();
