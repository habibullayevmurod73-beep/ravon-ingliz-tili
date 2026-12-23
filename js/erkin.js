/* Erkin gapdagi xatolarni topish: o'zbek o'rganuvchilar ko'p qiladigan xatolar qoidalari. DOMga bog'liq emas. */
(function (root) {
  const R = (...a) => new RegExp(a.map(x => x.source || x).join(''), 'g');
  const FEL1 = 'go|work|like|want|need|live|know|think|make|take|come|get|say|see|play|study|speak|eat|drink|read|write|help|love|hate|start|finish|give|buy|cook|sleep|teach|learn|watch|drive|run|feel|look|use|try|call|ask|tell|understand|remember|have|do';
  const uch = v => ({ go: 'goes', do: 'does', have: 'has', study: 'studies', try: 'tries', watch: 'watches', teach: 'teaches', finish: 'finishes' }[v] || v + 's');
  const UCHQ = Object.fromEntries(FEL1.split('|').map(v => [uch(v), v]));
  const UCH = Object.keys(UCHQ).join('|');
  const ing = v => /ie$/.test(v) ? v.slice(0, -2) + 'ying' : /[^e]e$/.test(v) ? v.slice(0, -1) + 'ing' : /^(stop|get|run|swim|sit|put|cut|win|shop|plan|begin|forget|give up)$/.test(v) ? v + v.slice(-1) + 'ing' : v + 'ing';
  const MODAL = "can|could|will|would|should|must|may|might|can't|cannot|couldn't|won't|wouldn't|shouldn't|mustn't";
  const KASB = 'student|teacher|driver|doctor|nurse|manager|engineer|electrician|worker|cook|waiter|lawyer|programmer|farmer|builder|director|mechanic|pupil|businessman|designer|journalist|technician';
  const BIRLIK = 'book|year|day|friend|brother|sister|son|daughter|child|hour|minute|room|car|month|week|language|word|question|lesson|student|kilometer|kilometre|dollar|apple|phone|cat|time';
  const kop = w => w === 'child' ? 'children' : w + 's';
  const KUN = 'monday|tuesday|wednesday|thursday|friday|saturday|sunday', OY = 'january|february|march|april|june|july|august|september|october|november|december', FASL = 'summer|winter|spring|autumn';
  const SANALMAS = 'money|water|information|homework|advice|furniture|work|traffic|help|sugar|bread|rice|milk|news|knowledge|experience';
  const SANAL = 'people|friends|books|cars|days|years|things|words|children|students|hours|problems|questions|countries|languages|cities';
  const QIYOS = 'better|worse|bigger|smaller|easier|faster|cheaper|older|younger|taller|stronger|happier|longer|shorter|hotter|colder|nicer|richer|warmer|cleaner|safer|healthier';

  // [andoza, tuzatish(m, guruhlar…), izoh, tur]
  const Q = [
    [/\bi (?:is|be|(?<!\band i )are)\b/, () => 'i am', '*I* bilan faqat *am* ishlatiladi.', 'tobe'],
    [R(`(?<!\\b(?:does|did|do|can|could|will|would|should|must|may|might|let|make|makes|made|help|helps|see|saw|hear|watch|to|have|had) )\\b(he|she) (${FEL1}|don't|(?<!\\band (?:he|she) )are|am)\\b(?! been\\b)`), (m, a, v) => a + ' ' + (v === "don't" ? "doesn't" : v === 'are' || v === 'am' ? 'is' : uch(v)), '*He/she* bilan hozirgi zamonda fe’lga *-s* qo‘shiladi, inkorda *doesn’t*.', 's'],
    [/\bit (don't|have|are)\b(?! to be)/, (m, v) => 'it ' + { "don't": "doesn't", have: 'has', are: 'is' }[v], '*It* birlik: *is, has, doesn’t*.', 's'],
    [/(?<!\b(?:of|called|with|for|to|about|like|than|told|gave|helped|loves) )\b(you|we|they) (is|was|has|doesn't|am)\b/, (m, a, v) => a + ' ' + { is: 'are', was: 'were', has: 'have', "doesn't": "don't", am: 'are' }[v], '*You/we/they* bilan *are, were, have, don’t* keladi.', 'tobe'],
    [R(`\\bi (${UCH}|doesn't|were)\\b(?<!if i were|wish i were)`), (m, v) => 'i ' + (v === "doesn't" ? "don't" : v === 'were' ? 'was' : UCHQ[v]), '*I* bilan fe’lga *-s* qo‘shilmaydi.', 's'],
    [/(?<!\bof )(?<!\bof my )(?<!\bof the )\b(people|children|parents|friends) (is|was|has|doesn't)\b/, (m, a, v) => a + ' ' + { is: 'are', was: 'were', has: 'have', "doesn't": "don't" }[v], 'Bu so‘z ko‘plikda, shuning uchun *are, were, have* kerak.', 'tobe'],
    [R(`\\b(doesn't|does (?:he|she|it)) (${UCH})\\b`), (m, a, v) => a + ' ' + UCHQ[v], '*Does* bor joyda fe’l *-s* siz keladi.', 's'],
    [R(`\\b(${MODAL}) to (?=[a-z])`), (m, a) => a + ' ', '*Can, must, should, will* dan keyin *to* qo‘yilmaydi.', 'yordam'],
    [R(`\\b(${MODAL}) (${UCH}|is|am|are|went|was)\\b`), (m, a, v) => a + ' ' + (UCHQ[v] || (v === 'went' ? 'go' : 'be')), 'Modal fe’ldan keyin fe’lning birinchi shakli keladi.', 'yordam'],
    [/\b(don't|not) can\b/, () => "can't", '*Can* ning inkori *can’t*.', 'yordam'],
    [/\b(am|is|are) (not )?agree\b/, (m, b, n) => n ? "don't agree" : 'agree', '*Agree* fe’l: *I agree*, *I am agree* emas.', 'tobe'],
    [/\bi am (not )?(work|go|live|want|think|know|have|study|speak|need|understand|come|play|love|read)\b/, (m, n, v) => 'i ' + (n ? "don't " : '') + v, 'Oddiy fe’l oldiga *am* qo‘yilmaydi: *I work* yoki *I am working*.', 'tobe'],
    [/\byesterday (i|we|they|he|she) (go|goes|work|works|see|sees|eat|eats|buy|buys|meet|come|comes|play|plays|do|does|have|has|am|is)\b/, (m, a, v) => `yesterday ${a} ` + { go: 'went', work: 'worked', see: 'saw', eat: 'ate', buy: 'bought', meet: 'met', come: 'came', play: 'played', do: 'did', have: 'had', am: 'was', is: 'was' }[UCHQ[v] || v], '*Yesterday* o‘tgan zamonni talab qiladi.', 'zamon'],
    [/\b(go|went|going|goes|come|came|coming|get|got) to home\b/, (m, v) => v + ' home', '*Home* dan oldin *to* qo‘yilmaydi: *go home*.', 'predlog'],
    [/\blisten(s|ed|ing)? (music|radio|songs|english|podcasts|him|her|me|them)\b/, (m, s, o) => `listen${s || ''} to ${o}`, '*Listen* dan keyin *to* kerak: *listen to music*.', 'predlog'],
    [/\bdepend(s|ed)? (from|of)\b/, (m, s) => `depend${s || ''} on`, '*Depend on* deyiladi, *from* emas.', 'predlog'],
    [/\bmarried with\b/, () => 'married to', '*Married to* deyiladi, *with* emas.', 'predlog'],
    [/\bgood in (english|maths|math|football|cooking|sport|languages|speaking|swimming|chess)\b/, (m, o) => 'good at ' + o, '*Good at* deyiladi.', 'predlog'],
    [/\binterested (about|for|at|on|to)\b(?! (see|know|hear|learn))/, () => 'interested in', '*Interested in* deyiladi.', 'predlog'],
    [/\bi am (very |really |so )?(interesting|boring) (in|of|with|at|by)\b/, (m, a, v) => `i am ${a || ''}${v === 'boring' ? 'bored with' : 'interested in'}`, 'His-tuyg‘u uchun *-ed*: *I am interested*. *Interesting* narsaga aytiladi.', 'soz'],
    [/\bexplain (me|him|her|us|them)\b/, (m, o) => 'explain to ' + o, '*Explain to me* deyiladi.', 'predlog'],
    [/\b(say|says|said) (me|him|us|them)\b/, (m, v, o) => ({ say: 'tell', says: 'tells', said: 'told' })[v] + ' ' + o, 'Kimga aytilgani bo‘lsa, *tell* ishlating: *tell me*.', 'soz'],
    [/\b(tell|told|ask|asked|call|called|answer|answered) to (me|him|her|us|them)\b/, (m, v, o) => v + ' ' + o, 'Bu fe’ldan keyin *to* kerak emas.', 'predlog'],
    [/\bdiscuss(ed|ing)? about\b/, (m, s) => 'discuss' + (s || ''), '*Discuss* dan keyin *about* qo‘yilmaydi.', 'predlog'],
    [R(`\\bmore (${QIYOS})\\b`), (m, a) => a, '*-er* bor joyda *more* kerak emas.', 'ortiqcha'],
    [R(`\\b(${QIYOS}) (from|as|then) (?=me|him|her|you|my|your|his|the|other|i)\\b`), (m, a) => a + ' than ', 'Taqqoslashda *than* ishlatiladi.', 'soz'],
    [/\b(i|he|she) (have|has) ([a-z]+|[a-z]+ [a-z]+) years( old)?\b(?! (of|experience|in|at|to|left|ago|here))/, (m, a, v, n) => `${a} ${a === 'i' ? 'am' : 'is'} ${n} years old`, 'Yosh *to be* bilan aytiladi: *I am twenty years old*.', 'tobe'],
    [/\ba (apple|hour|engineer|egg|umbrella|orange|idea|honest|english|electrician|old|interesting|important|easy|office|accident|animal|artist|actor|expensive|exam|email|excellent|amazing|island|uncle|aunt|ambulance)\b/, (m, w) => 'an ' + w, 'Unli tovush oldidan *an* keladi.', 'artikl'],
    [/\ban (university|useful|one|european|used|uniform|book|car|big|new|good|teacher|driver|doctor|student|house|phone|job|small)\b/, (m, w) => 'a ' + w, 'Undosh tovush oldidan *a* keladi.', 'artikl'],
    [R(`\\b(i am|he is|she is|i'm|he's|she's|i was|he was|she was|work as|works as|worked as) (${KASB})\\b`), (m, a, k) => `${a} ${/^[aeiou]/.test(k) ? 'an' : 'a'} ${k}`, 'Kasb oldidan *a/an* kerak: *I am a driver*.', 'artikl'],
    [R(`\\b(how )?many (${SANALMAS})\\b(?! (places|people|days))`), (m, a, w) => `${a || ''}much ${w}`, 'Sanalmaydigan ot bilan *much* yoki *a lot of*.', 'soz'],
    [R(`\\b(how )?much (${SANAL})\\b`), (m, a, w) => `${a || ''}many ${w}`, 'Sanaladigan ot bilan *many*.', 'soz'],
    [/\b(informations|advices|homeworks|furnitures|equipments|knowledges|moneys|luggages|breads)\b/, (m, w) => w.slice(0, -1), 'Bu ot ko‘plik *-s* olmaydi.', 's'],
    [/\b(peoples|childrens|childs|mans|womans|persons)\b/, (m, w) => ({ peoples: 'people', childrens: 'children', childs: 'children', mans: 'men', womans: 'women', persons: 'people' })[w], 'Bu otning ko‘pligi maxsus: *man–men, child–children, person–people*.', 's'],
    [R(`\\b(two|three|four|five|six|seven|eight|nine|ten|many|several|few|these|those) (${BIRLIK})\\b(?! (old|walk|break|contract|course|period|trip|drive|holiday|meeting|flight|delay))(?!-)`), (m, a, w) => a + ' ' + kop(w), 'Birdan ko‘p bo‘lsa, *-s* qo‘shiladi.', 's'],
    [R(`\\b(in|at) (${KUN})\\b`), (m, a, k) => 'on ' + k, 'Hafta kunlari bilan *on*.', 'predlog'],
    [R(`\\b(on|at) (${OY}|${FASL})\\b(?! (first|second|third|\\d|holiday|day|fifth))`), (m, a, k) => 'in ' + k, 'Oy va fasllar bilan *in*.', 'predlog'],
    [/\b(on|at) the (morning|evening|afternoon)\b(?! (of|bus|train|news))/, (m, a, k) => 'in the ' + k, '*In the morning / evening*.', 'predlog'],
    [/\bin (the )?night\b/, () => 'at night', '*At night* deyiladi.', 'predlog'],
    [/\b(in|on) ([a-z]+) o'?clock\b/, (m, a, n) => `at ${n} o'clock`, 'Soat bilan *at*.', 'predlog'],
    [/\bsince (two|three|four|five|six|seven|eight|nine|ten|many|a) (years?|months?|days?|weeks?|hours?|minutes?)\b(?! ago)/, (m, a, b) => `for ${a} ${b}`, 'Davomiylik uchun *for*, boshlanish vaqti uchun *since*.', 'predlog'],
    [/\bi am (living|working|learning|studying)((?: [a-z]+){0,4}) (since|for) (\w+ (?:years?|months?)|\d{4}|last|two|childhood)/, (m, v, o, f, t) => `i have been ${v}${o} ${f} ${t}`, 'Avval boshlanib, hozir ham davom etsa: *have been + -ing*.', 'zamon'],
    [/\bwant that (i|you|he|she|we|they)\b/, (m, a) => 'want ' + { i: 'me', you: 'you', he: 'him', she: 'her', we: 'us', they: 'them' }[a] + ' to', '*I want you to…* deyiladi, *that* bilan emas.', 'tartib'],
    [/\b(want|wants|need|needs|decided|hope|hopes|would like|plan) (go|buy|learn|see|eat|speak|become|live|travel|study|know|say|make|take|come|be|find|get|visit)\b/, (m, a, v) => `${a} to ${v}`, 'Bu fe’ldan keyin *to + fe’l* keladi.', 'predlog'],
    [/\b(enjoy|enjoys|enjoyed|avoid|avoided|finish|finished|suggest|suggested) to ([a-z]+)\b/, (m, a, v) => `${a} ${ing(v)}`, 'Bu fe’ldan keyin *-ing* keladi.', 'zamon'],
    [/\blooking forward to (see|meet|hear|go|visit|work|start|be|travel)\b/, (m, v) => 'looking forward to ' + ing(v), '*Look forward to* dan keyin *-ing* keladi.', 'zamon'],
    [/\b(am|get|got) used to (live|get|wake|work|eat|drink|drive|speak|sleep)\b/, (m, a, v) => `${a} used to ${ing(v)}`, 'O‘rganib qolmoq: *be/get used to + -ing*.', 'zamon'],
    [/\bhow (do|does) ((?:[a-z]+ ){1,3})look like\b/, (m, a, b) => `what ${a} ${b}look like`, '*What … look like?* yoki *How … look?*', 'soz'],
    [/\bhow (is|do you call) (it|this|that) called( in english)?$/, (m, a, b, d) => `what is ${b} called${d || ''}`, '*What is it called?* deb so‘raladi.', 'soz'],
    [/\bwhat means ([a-z]+)\b/, (m, w) => `what does ${w} mean`, 'Savolda *does* kerak: *What does … mean?*', 'yordam'],
    [/\b(is|are|it's) depends?\b/, () => 'depends', '*Depend* fe’l: *it depends*.', 'tobe'],
    [/\bthere is (many|two|three|four|five|six|seven|eight|nine|ten|several|some people|a lot of people)\b/, (m, a) => 'there are ' + a, 'Ko‘plikda *there are*.', 'tobe'],
    [/\b(don't|didn't|doesn't|can't|couldn't|won't) ([a-z]+ )?(nothing|nobody|nowhere|no one)\b/, (m, a, b, c) => `${a} ${b || ''}` + { nothing: 'anything', nobody: 'anybody', nowhere: 'anywhere', 'no one': 'anyone' }[c], 'Inglizchada bitta inkor yetadi.', 'ortiqcha'],
    [/(?<!\b(?:know|wonder|sure|see|ask|asked|not) )\b(if|when|as soon as) (i|he|she|it|we|they) will\b/, (m, a, b) => `${a} ${b}`, '*If / when* bo‘lagida *will* ishlatilmaydi, hozirgi zamon qo‘yiladi.', 'zamon'],
    [/\bif (i|he|she|we|they) would\b(?! like)/, (m, a) => `if ${a} (had / did)`, '*If* bo‘lagida *would* bo‘lmaydi: *If I had…, I would…*', 'zamon'],
    [/\bi very (like|love|want|miss|hope)\b/, (m, v) => 'i really ' + v, '*Very* fe’l bilan ishlatilmaydi: *I really like* yoki *I like it very much*.', 'soz'],
    [/\b(make|makes|made) (a )?(photo|photos|picture|pictures)\b/, (m, v, a, o) => ({ make: 'take', makes: 'takes', made: 'took' })[v] + ' ' + (a || '') + o, 'Rasmga olish: *take a photo*.', 'soz'],
    [/\b(make|makes|made) (my |the |his |her )?(homework|shopping|exercises|sport)\b/, (m, v, a, o) => ({ make: 'do', makes: 'does', made: 'did' })[v] + ' ' + (a || '') + o, '*Do homework, do the shopping* deyiladi.', 'soz'],
    [/\b(do|does|did) (a |many |some )?(mistakes?|decisions?)\b/, (m, v, a, o) => ({ do: 'make', does: 'makes', did: 'made' })[v] + ' ' + (a || '') + o, '*Make a mistake, make a decision* deyiladi.', 'soz'],
    [/\b(open|close|opened|closed) the (light|lights|tv|computer|radio)\b/, (m, v, o) => ({ open: 'turn on', opened: 'turned on', close: 'turn off', closed: 'turned off' })[v] + ' the ' + o, 'Jihoz uchun *turn on / turn off*.', 'soz'],
    [/\banother (people|things|books|words|countries|friends|days)\b/, (m, o) => 'other ' + o, 'Ko‘plik bilan *other*.', 'soz'],
    [/\bevery (days|weeks|years|months|students|times|mornings|evenings)\b/, (m, o) => 'every ' + o.slice(0, -1), '*Every* dan keyin birlik keladi.', 's'],
    [/\baccording to me\b/, () => 'in my opinion', 'O‘z fikringiz uchun *in my opinion*.', 'soz'],
    [/\b(learn|learned) (me|him|us)\b/, (m, v, o) => ({ learn: 'teach', learned: 'taught' })[v] + ' ' + o, 'O‘rgatmoq *teach*, o‘rganmoq *learn*.', 'soz'],
    [/\b(feel|felt) (myself|himself|herself)\b/, (m, v) => v, '*I feel good* deyiladi, *myself* kerak emas.', 'ortiqcha'],
    [/\b(by|with) (foot|feet)\b/, () => 'on foot', 'Piyoda: *on foot*.', 'predlog'],
    [/\bin (the )?internet\b/, () => 'on the internet', '*On the internet* deyiladi.', 'predlog'],
    [/\b(am|was|is) (on|in) (the )?(work)\b/, (m, a) => a + ' at work', 'Ishda: *at work*.', 'predlog'],
    [/(?<!\bfar )\bas i know\b/, () => 'as far as i know', 'Bilishimcha: *as far as I know*.', 'soz'],
    [/\bfor (learn|buy|go|see|study|get|improve|speak|find|become|meet|visit)\b/, (m, v) => 'to ' + v, 'Maqsad *to + fe’l* bilan aytiladi: *to learn*.', 'predlog'],
    [/\b(without|after|before) (go|eat|say|speak|buy|finish|sleep|make|take)\b/, (m, a, v) => `${a} ${ing(v)}`, 'Predlogdan keyin *-ing* keladi.', 'zamon'],
    [/\bin (last|next) (week|year|month|monday|summer|sunday)\b/, (m, a, b) => `${a} ${b}`, '*Last / next* oldidan *in* qo‘yilmaydi.', 'predlog'],
    [/\b(more|very) (many|much) better\b/, () => 'much better', '*Much better* deyiladi.', 'ortiqcha'],
    [/\bthe my\b/, () => 'my', '*My* bor joyda *the* kerak emas.', 'artikl'],
    [/\b(most) (best|biggest|oldest|easiest|fastest)\b/, (m, a, b) => b, '*-est* bor joyda *most* kerak emas.', 'ortiqcha'],
    [/\bmy name (are|am)\b/, () => 'my name is', '*My name is…*', 'tobe'],
    [/^my name (?!is\b|was\b|and\b|in\b|on\b|with\b)([a-z]+)$/, (m, a) => 'my name is ' + a, 'Gapda fe’l yo‘q: *My name is…*', 'tobe'],
    [/^(i|we|they|he|she) (from|tired|happy|busy|hungry|married|ready|sorry|ill|sick|sure)\b/, (m, a, b) => `${a} ${{ i: 'am', we: 'are', they: 'are' }[a] || 'is'} ${b}`, 'Fe’l tushib qolgan: *I am tired*.', 'tobe']
  ];

  let fel = null;
  function felQoida(F) {
    const m2 = {}, m3 = {}, soxta = {};
    for (const [a, b, c] of F) {
      if (a === 'be') continue;
      const B = b.split('/'), C = c.split('/');
      if (a !== 'be') B.filter(x => x !== a).forEach(x => { m2[x] = a; });
      if (a !== 'be' && !C.includes(B[0]) && B[0] !== a) m3[B[0]] = C[0];
      const r = /e$/.test(a) ? a + 'd' : /[^aeiou]y$/.test(a) ? a.slice(0, -1) + 'ied' : /^(get|run|cut|sit|put|win|swim|begin|forget|hit|let)$/.test(a) ? a + a.slice(-1) + 'ed' : a + 'ed';
      if (!B.includes(r) && !['seed', 'lied', 'winded', 'ringed', 'costed', 'letted'].includes(r)) soxta[r] = [B[0], a];
    }
    const or = o => Object.keys(o).sort((a, b) => b.length - a.length).join('|');
    delete m2.found; delete m2.felt;
    fel = [
      [R(`\\bdidn't (${or(m2)}|had)\\b`), (m, v) => "didn't " + (v === 'had' ? 'have' : m2[v]), '*Didn’t* dan keyin fe’l birinchi shaklda: *didn’t go*.', 'zamon'],
      [R(`\\bdid (i|you|he|she|it|we|they) (${or(m2)}|had)\\b`), (m, a, v) => `did ${a} ` + (v === 'had' ? 'have' : m2[v]), '*Did* bor savolda fe’l birinchi shaklda keladi.', 'zamon'],
      [/\b(didn't|did (?:i|you|he|she|we|they)) ([a-z]{2,})ed\b(?<!need|feed|succeed|proceed)/, (m, a, v) => `${a} ${/^(liv|lik|lov|us|clos|arriv|decid|mov|chang|smil|danc|hop|mak)$/.test(v) ? v + 'e' : /i$/.test(v) ? v.slice(0, -1) + 'y' : /(.)\1$/.test(v) && !/(ll|ss)$/.test(v) ? v.slice(0, -1) : v}`, '*Did* bor joyda *-ed* qo‘shilmaydi.', 'zamon'],
      [R(`\\b(have|has|had|i've|we've|you've|they've) (never |already |just |ever )?(${or(m3)})\\b`), (m, a, b, v) => `${a} ${b || ''}${m3[v]}`, '*Have / has* dan keyin fe’lning uchinchi shakli keladi.', 'zamon'],
      [R(`\\b(${or(soxta)})\\b`), (m, v) => soxta[v][0], 'Bu noto‘g‘ri fe’l, *-ed* olmaydi.', 'zamon']
    ];
    return fel;
  }
  const uzT = s => s.replace(/([oOgG])[‘’'](?=[a-z\s]|$)/g, '$1ʻ').replace(/(?<=[a-z])’(?=[a-z])/g, 'ʼ');
  // *…* ichidagi inglizcha apostrofga tegmaymiz
  const izohT = s => s.split('*').map((q, i) => i % 2 ? q.replace(/’/g, "'") : uzT(q)).join('*');
  const KATTA = /\b(i|i'm|i've|i'll|i'd|english|uzbek|russian|uzbekistan|tashkent|samarkand|london|england|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|august|september|october|november|december)\b/g;
  const chiroy = (s, nom) => { s = s.replace(/[a-z']+/g, w => nom.has(w) ? w[0].toUpperCase() + w.slice(1) : w).replace(KATTA, w => w[0].toUpperCase() + w.slice(1)).trim(); return s ? s[0].toUpperCase() + s.slice(1) : s; };

  /** matn → {xatolar:[{a, b, izoh, tur}], tuzatilgan} */
  function tekshir(matn, FELLAR) {
    if (FELLAR && !fel) felQoida(FELLAR);
    const gaplar = String(matn).replace(/[’‘ʼ`]/g, "'").split(/[.!?\n]+/), xatolar = [], tuz = [], nom = new Set((String(matn).match(/(?<=[a-z,] )[A-Z][a-z]+/g) || []).map(w => w.toLowerCase()));
    for (let g of gaplar) {
      g = g.toLowerCase().replace(/[^a-z0-9' -]/g, ' ').replace(/\s+/g, ' ').trim(); if (!g) continue;
      for (const [re, fix, izoh, tur] of [...Q, ...(fel || [])]) {
        const r = re.global ? re : new RegExp(re.source, 'g'); r.lastIndex = 0;
        g = g.replace(r, (m, ...a) => {
          const b = String(fix(m, ...a)); if (b.trim() === m.trim()) return m;
          if (!xatolar.some(x => x.a === m.trim())) xatolar.push({ a: m.trim(), b: b.trim(), izoh: izohT(izoh), tur }); return b;
        });
      }
      tuz.push(chiroy(g, nom));
    }
    return { xatolar, tuzatilgan: tuz.join('. ') };
  }
  const BAND = 'um uh er hmm like well so actually basically'.split(' ');
  /** Ravonlik ko'rsatkichlari */
  function tahlil(matn, sek, FELLAR) {
    const w = String(matn).toLowerCase().match(/[a-z']+/g) || [];
    return { soz: w.length, xil: new Set(w).size, tezlik: sek > 3 ? Math.round(w.length / sek * 60) : 0, toldirma: w.filter(x => BAND.slice(0, 4).includes(x)).length, ...tekshir(matn, FELLAR) };
  }
  const api = { tekshir, tahlil };
  if (typeof module !== 'undefined') module.exports = api; else root.ERKIN = api;
})(this);
