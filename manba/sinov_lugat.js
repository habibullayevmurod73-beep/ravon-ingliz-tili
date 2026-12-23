/* Lug'at qidiruvi sinovi: node manba/sinov_lugat.js */
const fs = require('fs'), vm = require('vm'), B = __dirname + '/..';
global.window = global; global.document = { addEventListener() { }, body: {} }; global.navigator = {}; global.SAHIFA = {}; global.BOS = {}; global.S = {}; global.SOZLAR = [];
global.$ = () => ({ addEventListener() { } }); global.$$ = () => []; global.TEKSHIR = require(B + '/js/tekshir.js'); global.setTimeout = () => 0;
const q = f => fs.readFileSync(B + '/js/' + f, 'utf8');
vm.runInThisContext(q('qoshimcha.js')); vm.runInThisContext(q('lugat.js') + ';global.Lugat=Lugat;');
global.fetch = async () => ({ ok: true, text: async () => fs.readFileSync(B + '/data/lugat.txt', 'utf8') });
(async () => {
  await Lugat.yukla(); console.log(Lugat.S.length, 'soʻz');
  const K = [['went', 'go'], ['children', 'child'], ['bigger', 'big'], ['running', 'run'], ['stopped', 'stop'], ['cities', 'city'], ['happily', 'happy'], ['studying', 'study'], ['bought', 'buy'], ['olma', 'apple'], ["o'qituvchi", 'teacher'], ['oʻqituvchi', 'teacher'], ['oqituvchi', 'teacher'], ['китоб', 'book'], ['ўқитувчи', 'teacher'], ['environment', 'environment'], ['enviroment', 'environment'], ['beatiful', 'beautiful'], ['look after', 'look after'], ['qaramoq', 'look after'], ['the house', 'house'], ['tirbandlik', 'traffic jam'], ['sotib olmoq', 'buy'], ['iqlim', 'climate'], ['laptop', 'laptop'], ['don’t', "don't"], ['muzlatgich', 'fridge'], ['kasalxona', 'hospital'], ['yaxshi', 'good'], ['suv', 'water'], ['ota', 'father'], ['daraxt', 'tree'], ['necha', 'how many'], ['recieve', 'receive'], ['accomodation', 'accommodation']];
  let x = 0; for (const [s, t] of K) { const t0 = performance.now(), r = Lugat.qidir(s), i = r.findIndex(y => y.w.en.toLowerCase() === t), ms = performance.now() - t0; if (i < 0 || i > 4) { x++; console.log('✗', s, '→', t, i, r.slice(0, 6).map(y => y.w.en).join(', ')); } if (ms > 250) console.log('sekin', s, ms | 0); }
  console.log(K.length - x, '/', K.length); for (const s of process.argv.slice(2)) console.log(s, Lugat.qidir(s).slice(0, 12).map(y => y.w.en + ' = ' + Lugat.qisqa(y.w) + (y.izoh ? ' (' + y.izoh + ')' : '')));
})();
