// Tabiiy xatolar, bitta gapning turli to'g'ri tarjimalari va turli darajadagi xatlar
const M = require('./ball/muhit.js'), { ERKIN, FELLAR, BALL, P } = M, fs = require('fs'), T = require(P + 'js/tekshir.js'), K = JSON.parse(fs.readFileSync(P + 'data/kurs.json', 'utf8')); let yomon = 0;
const n = s => s.toLowerCase().replace(/[^a-z0-9' ]/g, '').replace(/\s+/g, ' ');
// xato gap | to'g'ri variantda bo'lishi kerak bo'lgan bo'lak (/ – yoki)
const X = `Last summer we have gone to the mountains and it was beautiful|went
In my village people grows a lot of apples|grow
My boss always shout at the workers|shouts
I didn't know what should I say to him|what i should say/what to say
After I finished school I work in a shop for two years|worked
The weather in Bukhara more hot than in Tashkent|hotter/is
My daughter afraid of dogs|is afraid
We usually eating dinner at eight|usually eat
I have a lot of works to do today|work
He is the most tall man in our team|tallest
It was first time I saw the sea|the first time
Yesterday was raining all day|it was raining/it rained
In the morning I drink tea and going to work|go to
She has very long black hairs|hair
I am agree with my wife about this|i agree
My son want to become doctor|wants
When he was young he can run very fast|could
I bought this phone two years before|two years ago
Our factory produce paper and cardboard|produces
I am thinking that English is difficult|i think
If I would have more time I would learn German|if i had
We didn't had enough money for hotel|didn't have
The film was very interested|interesting
You should to see a doctor|should see
I have been working here from 2018|since 2018
There wasn't nobody at home|anybody/anyone/was nobody
He told that he will come later|said/told me
My mother cooks very tasty foods|food
I need a advice about my job|some advice/advice
How long time do you work here|how long have
I must to finish this before Monday|must finish
Both my brother is married|brothers are
Me and my friend goes to gym together|go
The train leave at half past nine|leaves
I make my homework after dinner|do my homework
He lives alone since his wife died|has lived/has been living
Please close the light when you leave|turn off/switch off
I opened the TV and watched football|turned on/switched on
She is working as a teacher since ten years|for ten years
We can't go because the car it is broken|the car is broken
My grandfather live alone in a small village|lives
I have worked yesterday until midnight|i worked
Can you borrow me your pen|lend me
She is more smarter than her brother|is smarter
We must be respect our parents|must respect
I didn't went nowhere last weekend|didn't go anywhere
The shop close at nine every evening|closes
If I was rich I will travel around the world|i would
How many money do you spend on food|how much money
My friends is very funny|friends are
I have went to Samarkand three times|have been/have gone
It is depend on the weather|it depends/depends
My salary is more less than yours|is less/is lower
He speak English very good|speaks english very well
I am born in 1985|was born
Our neighbours has a big dog|have
I want to say you something important|tell you
There are many informations on this site|much information/a lot of information
He is working here since five years|has been working here for/has worked here for
I like very much this song|like this song very much/really like this song
We go every summer in the mountains|to the mountains
I can't to understand him when he speak fast|can't understand/speaks
My mother is cooking the best plov in our street|cooks
The water in this river is very colder|very cold/much colder
We was waiting you for two hours|were waiting for you/waited for you
I was very tired so I go to bed early|went
He asked me do I have a car|if i have/if i had/whether
Tomorrow I going to visit my sister|am going to
My phone is not work|does not work/doesn't work/is not working
I need to go to doctor|to the doctor/to a doctor
Let me to explain you the situation|let me explain
When I am free I am reading books|i read
The most of people here speak Russian|most people/most of the people
She has twenty years old|is twenty
What does mean this word|what does this word mean
I am not agree with you|don't agree
I forgot to bought milk|to buy
All my family live in Bukhara since 1990|has lived/have lived
Your car is same as mine|the same
I bought a new trousers|new trousers/a new pair of trousers
I am going to home by foot|home on foot/go home on foot/going home on foot
My son is five years|five years old
The children is playing in the yard|are playing
He never don't help me|never helps
I hope you will to come|will come
She works very hardly|works very hard
It's long time I didn't see you|a long time
Every day I am wake up at six|i wake up
I didn't understood your question|didn't understand
In winter is very cold here|it is very cold`.split('\n').map(l => l.split('|'));
let t = 0; for (const [a, b] of X) { const r = ERKIN.tekshir(a, FELLAR), z = n(r.tuzatilgan); if (r.xatolar.length && b.split('/').some(q => z.includes(n(q)))) t++; else console.log('XATO:', a, '→', r.tuzatilgan); }
console.log(`tabiiy xato: ${t}/${X.length} tuzatildi`); if (t < X.length - 3) yomon++;
// kursdagi gap | boshqacha, to'g'ri javob
const G = `I need to have my hair cut.|I need to get my hair cut.
I need to have my hair cut.|I need a haircut.
He fell while he was walking home.|He fell when he was going home.
He fell while he was walking home.|She fell down on the way home.
If you had asked, I would have helped you.|I would have helped if you had asked.
I see them every day.|Every day I see them.
The weather was beautiful.|The weather was wonderful.
The water is very good.|The water is really good.
The film had started when we arrived.|When we arrived, the movie had already started.
The film had started when we arrived.|The film had begun when we got there.
I didn't buy the tickets.|I didn't buy tickets.
I have a headache.|My head hurts.
I have a headache.|I've got a headache.
The match was cancelled due to the weather.|The game was cancelled because of the weather.
Have you ever flown in a plane?|Have you ever been on a plane?
Have you ever flown in a plane?|Have you ever flown on a plane?
Do you remember the day when we met?|Do you remember the day we met?
We wouldn't live here if we were rich.|If we were rich, we wouldn't live here.
He hasn't been sleeping well recently.|She hasn't been sleeping well lately.
He set up his own company.|He started his own company.
He set up his own company.|She opened her own business.
We have lived here for ten years.|We've been living here for ten years.
Don't worry, take your time.|Don't worry, don't hurry.
I asked him where he was going.|I asked her where she was going.
These shoes are expensive.|This footwear is expensive.
Although he was tired, he continued working.|Even though he was tired, he kept working.
Although he was tired, he continued working.|Although she was tired, she went on working.
She looks after her grandmother.|She takes care of her grandma.
To be honest, I don't like it.|Honestly, I don't like it.
She doesn't have to cook today.|She doesn't need to cook today.
I was at home yesterday.|Yesterday I was home.
He has a good job.|His job is good.
We sometimes watch TV.|Sometimes we watch television.
The office is cleaned every evening.|They clean the office every evening.
I wish it weren't so expensive.|I wish it wasn't so expensive.
It is twenty dollars.|It's 20 dollars.
It is twenty dollars.|It costs twenty dollars.
I think so.|I believe so.
She might be at work.|Maybe she is at work.
We live near the river.|We live close to the river.
There are too many people here.|It's too crowded here.
Eventually we found the hotel.|In the end, we found the hotel.
Eventually we found the hotel.|Finally we found the hotel.
I was wondering if you could help me.|Could you possibly help me?
We saw an interesting film.|We watched an interesting movie.
Would it be possible to change my reservation?|Could I change my booking?
Would it be possible to change my reservation?|Is it possible to change my reservation?
He isn't sleeping.|She's not sleeping.
I come home at six.|I get home at six o'clock.
The main advantage is the price.|Its main advantage is the price.
I like reading books.|I like to read books.
The office opens at nine.|The office opens at 9 o'clock.
He isn't married.|She's single.
She didn't come to work yesterday.|He wasn't at work yesterday.
If I drink coffee at night, I can't sleep.|If I drink coffee in the evening, I can't sleep.
If I drink coffee at night, I can't sleep.|I can't sleep if I have coffee at night.
I studied English for two hours.|I learned English for two hours.
I don't know him.|I do not know him.`.split('\n').map(l => l.split('|'));
// kursdagi gap | noto'g'ri javob
const N = `I need to have my hair cut.|I need to have cut my hair.
He fell while he was walking home.|He fell while he walking home.
If you had asked, I would have helped you.|If you asked, I would have helped you.
I see them every day.|I am seeing them every day.
The film had started when we arrived.|The film has started when we arrived.
I didn't buy the tickets.|I didn't bought the tickets.
I have a headache.|I have headache.
Have you ever flown in a plane?|Did you ever flown in a plane?
Do you remember the day when we met?|Do you remember the day when we meet?
We wouldn't live here if we were rich.|We won't live here if we were rich.
He hasn't been sleeping well recently.|He isn't sleeping good recently.
We have lived here for ten years.|We live here for ten years.
We have lived here for ten years.|We have lived here since ten years.
These shoes are expensive.|This shoes are expensive.
Although he was tired, he continued working.|Although he was tired, but he continued working.
She looks after her grandmother.|She looks at her grandmother.
She doesn't have to cook today.|She mustn't cook today.
I was at home yesterday.|I am at home yesterday.
The office is cleaned every evening.|The office cleans every evening.
Are they engineers?|They are engineers?
She might be at work.|She might is at work.
There are too many people here.|There are too much people here.
We saw an interesting film.|We saw an interested film.
He isn't sleeping.|He doesn't sleeping.
I like reading books.|I like read books.
The office opens at nine.|The office open at nine.
He isn't married.|He doesn't married.
She didn't come to work yesterday.|She didn't came to work yesterday.
If I drink coffee at night, I can't sleep.|If I will drink coffee at night, I can't sleep.
I studied English for two hours.|I studied English since two hours.`.split('\n').map(l => l.split('|'));
const S = Object.fromEntries(K.darslar.flatMap(d => d.s.map(s => [s.en, s]))), LUG = new Set(); for (const d of K.darslar) for (const x of [...d.s, ...d.d]) T.sozlar(x.en).forEach(w => LUG.add(w));
const f = (a, b) => T.tekshir(b, a, { uz: S[a].uz, v: S[a].v, lugat: LUG, fel: FELLAR, bor: w => !!M.Lugat.ol(w), erkin: m => ERKIN.tekshir(m, FELLAR) });
let q = 0, r = 0; for (const [a, b] of G) if (f(a, b).ok) q++; else console.log('RAD ETILDI:', b); for (const [a, b] of N) if (f(a, b).ok) console.log('QABUL QILINDI:', b); else r++;
console.log(`javob: ${q}/${G.length} toʻgʻri variant qabul qilindi, ${r}/${N.length} xato javob rad etildi`); if (q < G.length - 1 || r < N.length) yomon++;
// xatlar: [taxminiy ball, matn]
const L = [[8,`Dear Sir or Madam,
I am writing to complain about a washing machine that I bought from your store on Chilonzor Street on 3 March.
The machine worked perfectly for the first two weeks. Since then, however, it has stopped in the middle of the cycle at least five times, leaving my clothes soaking wet and the kitchen floor covered in water. Last Friday the leak was so bad that it damaged the wooden cupboard next to it.
I have already contacted your service department twice. On both occasions I was promised that an engineer would visit within three days, but nobody has turned up, and nobody has rung to apologise either.
As the machine is still under guarantee, I would like you to replace it with a new one rather than attempt a repair. I would also expect you to cover the cost of the damaged cupboard, for which I have enclosed a photograph and a bill.
I trust you will deal with this matter promptly, and I look forward to your reply.
Yours faithfully,
Rustam Olimov`],[6.5,`Dear Anna,
How are you? I hope everything is going well with your new job. I am writing because I have some good news. My wife and I have bought a house in the country and we want to invite you to visit us this summer.
The house is not very big, but it has a beautiful garden with apple trees and a small river behind it. It is much quieter than the city, so I sleep better now. The only problem is that I have to drive forty minutes to work every morning.
If you come in July, we can go swimming in the lake and have a barbecue with our neighbours, who are very friendly. I would also like to show you the old town, which is about ten kilometres away and has an interesting market.
Please let me know which dates are best for you, because my brother is planning to come too and we have only one guest room. You don't need to bring anything, just yourself.
I'm looking forward to seeing you.
Best wishes,
Timur`],[5,`Dear Mr Smith,
I am write to you because I have a problem with my job. I work in your company since two years and I like my work, but now I can not come at 8 o'clock in the morning.
The problem is my mother is ill and I must to go with her to hospital every day in the morning. My sister can not help because she live in another city. The doctor said that she need help for two months.
I want ask you, can I start my work at 10 o'clock and finish at 7 in the evening? I will do all my work and I can also work on Saturday if it is necessary. My colleague Bobur is agree to help me in the morning when I am not there.
I hope you understand my situation. If you want to speak with me about this problem you can call me or I can come in your office. I am very sorry for this problem.
Yours sincerely,
Karim`],[3.5,`Dear friend,
I am fine. How are you. I want say you about my holiday. I go to sea with my family in last summer. It was very good. We was in hotel. Hotel is big and have swimming pool.
Every day we go to beach and swim. My son very like sea. He is swim all day. Food was very tasty. I eat many fish. In evening we walk in city and buy souvenir.
One day we go to mountain. It was very beautiful but very hot. My wife was tired and she want go home. We take taxi, it was expensive.
I want go there next year too. You must go with me. Please write me when you have time. I wait your letter.
Goodbye,
Aziz`]];
const J = JSON.parse(fs.readFileSync(P + 'data/ball.json')), D = { daraja: BALL.darajaOl(M.Lugat), xato: g => ERKIN.tahlil(g.replace(/[.!?"”]+$/, ''), 0, FELLAR).xatolar };
const B = L.map(([b, m]) => [b, BALL.yoz(m, { tur: 'gt', savol: '' }, D, J).um]); console.log('xatlar (taxmin → dastur):', B.map(x => x.join(' → ')).join(', ')); if (B.some(([a, b]) => Math.abs(a - b) > 1)) yomon++;
process.exit(yomon ? 1 : 0);
