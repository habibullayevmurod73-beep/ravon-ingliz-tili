// dastur kodini node ichida yuklash: lug'at, xato topuvchi
const fs = require('fs'), path = require('path'), P = path.join(__dirname, '../..') + '/', w = {}; new Function('window', fs.readFileSync(P + 'js/qoshimcha.js', 'utf8'))(w);
const src = fs.readFileSync(P + 'js/lugat.js', 'utf8'), Lugat = new Function('FELLAR', 'h', 'S', 'SAHIFA', 'BOS', '$', 'document', 'addEventListener', src.slice(0, src.indexOf('const bosma')) + '; return Lugat;')(w.FELLAR, x => x, {}, {}, {}, () => ({ addEventListener() { } }), { addEventListener() { } }, () => { });
Lugat.S = fs.readFileSync(P + 'data/lugat.txt', 'utf8').split('\n').map(l => { const q = l.split('\t'); return { en: q[0], a: q[1] || '', b: q[2] || '' }; }); Lugat.S.forEach((x, i) => { const k = x.en.toLowerCase(); if (!Lugat.M.has(k)) Lugat.M.set(k, i); });
const BALL = require(P + 'js/ball.js'), ERKIN = require(P + 'js/erkin.js');
module.exports = { P, Lugat, BALL, ERKIN, FELLAR: w.FELLAR };
