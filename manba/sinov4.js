// IELTS insho xatolari (topilishi kerak) va hamma IELTS matnlari (bekorga tegilmasligi kerak)
const fs = require('fs'), path = require('path'), P = path.join(__dirname, '..') + '/', E = require(P + 'js/erkin.js'), w = {}; new Function('window', fs.readFileSync(P + 'js/qoshimcha.js', 'utf8'))(w);
const X = `The graph show the number of visitors.|The graph shows the number of visitors.
The number of students were increased.|The number of students increased.
In 2010 the price is higher than now.|In 2010 the price was higher than now.
This problem can to be solved easily.|This problem can be solved easily.
Every students should learn a foreign language.|Every student should learn a foreign language.
Government must to invest more money in schools.|The government must invest more money in schools.
There are a lot of traffic in big cities.|There is a lot of traffic in big cities.
Children which play computer games sleep badly.|Children who play computer games sleep badly.
It is more easier to study at home.|It is easier to study at home.
People should be aware about the danger.|People should be aware of the danger.
Technology has a big influence in our lives.|Technology has a big influence on our lives.
One of the main reason is pollution.|One of the main reasons is pollution.
Young people prefers to work in an office.|Young people prefer to work in an office.
I am agree with this statement.|I agree with this statement.
In my opinion, I think it depends from the person.|In my opinion, it depends on the person.
Parents should spend more time to talk with their children.|Parents should spend more time talking with their children.
The most of people have a smartphone.|Most people have a smartphone.
Despite of the cost, many families travel.|Despite the cost, many families travel.
If people will use buses, the air will be cleaner.|If people use buses, the air will be cleaner.
Many worker lost their jobs last year.|Many workers lost their jobs last year.
This is lead to serious health problems.|This leads to serious health problems.
Nowadays peoples are using internet every day.|Nowadays people are using the internet every day.
The amount of cars has increased.|The number of cars has increased.
Schools should learn children how to cook.|Schools should teach children how to cook.
It has many advantage and disadvantages.|It has many advantages and disadvantages.
In the other hand, living in a city is expensive.|On the other hand, living in a city is expensive.
We need to do a decision quickly.|We need to make a decision quickly.
Both of this ideas are useful.|Both of these ideas are useful.
Students have not enough time for sport.|Students do not have enough time for sport.
The percentage rose to 20% in 2015 and then falls.|The percentage rose to 20% in 2015 and then fell.
Because of people drive too much, the air is dirty.|Because people drive too much, the air is dirty.
Without a education it is hard to find a job.|Without an education it is hard to find a job.
Teachers must explain the pupils the rules.|Teachers must explain the rules to the pupils.
More and more people moves to the capital.|More and more people move to the capital.
This helps to people to save money.|This helps people to save money.
Working at home is give people freedom.|Working at home gives people freedom.
The figure for women was twice high as for men.|The figure for women was twice as high as for men.
I would like to complain about a informations in your letter.|I would like to complain about the information in your letter.
There is no doubt that computers makes life easier.|There is no doubt that computers make life easier.
Fast food is bad for the healthy.|Fast food is bad for the health.
The number of visitors were 500 in May.|The number of visitors was 500 in May.
It is important to children to play outside.|It is important for children to play outside.
Some people thinks that money brings happiness.|Some people think that money brings happiness.
Another reasons is the high price.|Another reason is the high price.
There is many reasons for this problem.|There are many reasons for this problem.
Government should to help poor families.|The government should help poor families.
If we would plant more trees, the air will be better.|If we plant more trees, the air will be better.
Cities are become bigger every year.|Cities are becoming bigger every year.
Many people prefer living in village.|Many people prefer living in a village.
Sales of tea was higher than coffee.|Sales of tea were higher than those of coffee.
He suggested me to take a course.|He suggested that I take a course.
Doctors recommends to walk every day.|Doctors recommend walking every day.
Advertising make people buy things.|Advertising makes people buy things.
Children spend too much time with playing games.|Children spend too much time playing games.
It is a very big problem in the all world.|It is a very big problem all over the world.
The population grew up from 2 to 4 million.|The population grew from 2 to 4 million.
We must protect environment.|We must protect the environment.
I am writing for complain about the hotel.|I am writing to complain about the hotel.
Internet gives us a lot of informations.|The internet gives us a lot of information.
Learning languages are useful for career.|Learning languages is useful for a career.
Life in cities is more cheaper than before.|Life in cities is cheaper than before.
Old people feels lonely.|Old people feel lonely.
The price decreased on 10%.|The price decreased by 10%.
Everyone have the right to study.|Everyone has the right to study.
Because the weather was bad, so we stayed home.|Because the weather was bad, we stayed home.
Cars produce many pollution.|Cars produce a lot of pollution.
A good teacher have patience.|A good teacher has patience.
This advice are very helpful.|This advice is very helpful.
People who works at night sleep less.|People who work at night sleep less.
You can to find books in every library.|You can find books in every library.`.split('\n').map(l => l.split('|'));
let t = 0, s = 0, n = 0; const p = g => g.match(/[^.!?]+/g).flatMap(z => E.tahlil(z.trim(), 0, w.FELLAR).xatolar);
for (const [a, b] of X) { if (p(a).length) t++; else console.log('TOPILMADI:', a); const q = p(b); n++; if (q.length) { s++; console.log('SOXTA:', b, q.map(x => x.a + '→' + x.b).join(' | ')); } }
for (const m of fs.readFileSync(P + 'manba/matnlar.txt', 'utf8').matchAll(/^t (.+)/gm)) for (const g of m[1].match(/[^.!?]+[.!?]+/g) || []) { n++; const r = E.tahlil(g.trim(), 0, w.FELLAR).xatolar; if (r.length) { s++; console.log('SOXTA matn:', g.trim(), r.map(x => x.a + '→' + x.b).join(' | ')); } }
for (const f of ['yozish', 'gapirish', 'gt_reading', ...[1, 2, 3, 4, 5, 6].flatMap(t => [`t${t}_reading`, `t${t}_listening`])]) for (const q of fs.readFileSync(P + `manba/ielts/${f}.txt`, 'utf8').split('\n')) {
  const m = f === 'yozish' ? q.match(/^n (.+)/) : f === 'gapirish' ? q.match(/^n[123] (?:.*> )?(.+)/) : /listening/.test(f) ? q.match(/^[A-C]: (.+)/) : q.match(/^[PA-H] (.+)/); if (!m) continue;
  for (const g of m[1].match(/[^.!?]+[.!?]+/g) || []) { n++; const r = E.tahlil(g.trim(), 0, w.FELLAR).xatolar; if (r.length) { s++; console.log('SOXTA:', g.trim(), r.map(x => x.a + '→' + x.b).join(' | ')); } }
}
console.log(`${t}/${X.length} insho xatosi topildi; ${n} toʻgʻri gapdan ${s} tasiga bekorga tegildi`); process.exit(t < X.length - 3 || s > 4 ? 1 : 0);
