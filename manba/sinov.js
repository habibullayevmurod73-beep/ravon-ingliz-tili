// node manba/sinov.js — xato tahlilini tekshirish
const {tekshir,nutq}=require('../js/tekshir.js'), as=require('assert');
const L=new Set('book books like house home bag big work works'.split(' '));
const T=(j,t,q)=>tekshir(j,t,{lugat:L,...q}); const k=r=>r.sabab.map(x=>x.k).join();
as(T("i'm a student","I am a student.").ok); as(T("I dont work","I don't work").ok===false);
as(T("I would like tea","I'd like tea").ok); as(T("If I had known","If I'd known").ok); as(T("He has gone","He's gone").ok);
as(T("She has a car","He has a car.",{uz:"U mashinaga ega"}).ok); as(!T("She is a doctor","He is a doctor.",{uz:"U (erkak) shifokor."}).ok);
as(!T("She has a car","He has a car.").ok);
as.equal(k(T("I am student","I am a student.")),'artikl'); as.equal(k(T("I a student","I am a student.")),'tobe');
as.equal(k(T("He work here","He works here")),'s'); as.equal(k(T("I every day work","I work every day")),'tartib');
as.equal(k(T("She walk home yesterday","She walked home yesterday")),'zamon'); as.equal(k(T("I go in school","I go to school")),'predlog');
let r=T("It is beautifull","It is beautiful"); as(r.ok&&r.deyarli); as(!T("I like the bag","I like the big").ok); as(!T("","Hello").ok);
as(T('He works in the factory','He works in a factory.',{uz:'U zavodda ishlaydi.'}).ok); as(!T('A sun is hot','The sun is hot.',{uz:'Quyosh issiq.'}).ok); as(!T('He works in the factory','He works in a factory.').ok);
as(T("I wake up at 7 oclock","I wake up at seven o'clock.").ok); as(T("twenty five","25").ok);
// yangi: ma'nodosh so'z, payt o'rni, that, noto'g'ri fe'llar
as(T('I like large cities','I like big cities.',{uz:'Katta shaharlarni yoqtiraman.'}).ok); as(!T('I like large cities','I like big cities.').ok);
as(T('Yesterday I went home','I went home yesterday.',{uz:'Kecha uyga ketdim.'}).ok); as(T('I think he is right','I think that he is right.',{uz:'Menimcha u haq.'}).ok);
as(!T('Yesterday I home went','I went home yesterday.',{uz:'Kecha uyga ketdim.'}).ok);
{const fel=[['go','went','gone','bormoq'],['buy','bought','bought','olmoq']];const r=T('I goed home','I went home',{fel});as.equal(k(r),'zamon');as(/go – went – gone/.test(r.sabab[0].m));as(/1-shakl/.test(T("I didn't bought it","I didn't buy it",{fel}).sabab[0].m));}
as.equal(T('I goes home yesterday','English is easier than Chinese.').sabab.length,1);
as(nutq(["I am a student","I'm the student"],"I am a student.").ball===1); as(nutq("hello","I am a student").ball===0);
const f=require('fs'),p=__dirname+'/../data/kurs.json';
if(f.existsSync(p)){const K=JSON.parse(f.readFileSync(p));let n=0;for(const d of K.darslar){for(const s of d.s){as(T(s.en,s.en,{uz:s.uz}).ok,s.en);as(s.en.includes(s.g));n++}
for(const e of d.e)if(tekshir(e.x,e.t,{qattiq:1}).ok)console.log('xato gap toʻgʻri deb topildi:',d.n,e.x);
for(const t of [...d.w.map(w=>w[0]),...d.s.map(s=>s.en),...d.d.map(s=>s.en)])as(d.a[t],d.n+t)}console.log(n,'gap tekshirildi')}
console.log('hammasi joyida');
