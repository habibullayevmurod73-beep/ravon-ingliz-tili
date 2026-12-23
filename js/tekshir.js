/* Javobni tekshirish va xato sababini o'zbekcha tushuntirish. DOMga bog'liq emas. */
(function (root) {
  const SON = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
  const ONLIK = { 30: 'thirty', 40: 'forty', 50: 'fifty', 60: 'sixty', 70: 'seventy', 80: 'eighty', 90: 'ninety', 100: 'hundred' };
  const IMLO = { color: 'colour', favorite: 'favourite', traveling: 'travelling', center: 'centre', practicing: 'practising', practice: 'practise', okay: 'ok', apologize: 'apologise', realized: 'realised', mom: 'mother', dad: 'father', mum: 'mother', neighbor: 'neighbour', neighbors: 'neighbours', tv: 'television', telly: 'television', favor: 'favour', flavor: 'flavour', honor: 'honour', humor: 'humour', labor: 'labour', rumor: 'rumour', harbor: 'harbour', behavior: 'behaviour', colors: 'colours', colorful: 'colourful', favorites: 'favourites', theater: 'theatre', meter: 'metre', meters: 'metres', liter: 'litre', liters: 'litres', kilometer: 'kilometre', kilometers: 'kilometres', centimeter: 'centimetre', traveled: 'travelled', traveler: 'traveller', travelers: 'travellers', canceled: 'cancelled', canceling: 'cancelling', jewelry: 'jewellery', practiced: 'practised', organize: 'organise', organized: 'organised', organization: 'organisation', realize: 'realise', recognize: 'recognise', recognized: 'recognised', apologized: 'apologised', memorize: 'memorise', analyze: 'analyse', defense: 'defence', license: 'licence', offense: 'offence', gray: 'grey', check: 'check', program: 'programme', programs: 'programmes', tire: 'tyre', tires: 'tyres', learnt: 'learned', spelt: 'spelled', dreamt: 'dreamed', burnt: 'burned', leant: 'leaned', spoilt: 'spoiled', smelt: 'smelled', gotten: 'got', alright: 'fine', yoghurt: 'yogurt', mould: 'mold', plough: 'plow', skillful: 'skilful', fulfill: 'fulfil', enroll: 'enrol', cosy: 'cozy', airplane: 'plane', aeroplane: 'plane', pajamas: 'pyjamas', movie: 'film', movies: 'films', refrigerator: 'fridge', sara: 'sarah' };
  const BE = ['am', 'is', 'are', 'was', 'were', 'be', 'been'];
  const YORDAM = ['do', 'does', 'did', 'have', 'has', 'had', 'will', 'would', 'can', 'could', 'should', 'must'];
  const ART = ['a', 'an', 'the'];
  const PRED = ['in', 'on', 'at', 'to', 'for', 'of', 'from', 'by', 'with', 'about', 'under', 'next', 'near', 'off', 'up', 'out', 'after', 'since'];
  const OLM = ['i', 'me', 'my', 'he', 'him', 'his', 'she', 'her', 'we', 'us', 'our', 'they', 'them', 'their', 'you', 'your', 'it', 'its'];

  function tozala(s) {
    return String(s).toLowerCase()
      .replace(/[’‘ʻʼ`´]/g, "'").replace(/o'clock/g, 'oclock')
      .replace(/[^a-z0-9'\s-]/g, ' ').replace(/-/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  // 'd → would/had va 's → is/has ikki xil bo'lishi mumkin
  function yoy(s, d, z) {
    return tozala(s)
      .replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not').replace(/\bshan't\b/g, 'shall not')
      .replace(/\blet's\b/g, 'let us').replace(/n't\b/g, ' not').replace(/\b(\w+)'m\b/g, '$1 am')
      .replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/'d\b/g, ' ' + d)
      .replace(/\b(it|he|she|that|what|where|who|how|there|here|when|why|everything|this)'s\b/g, '$1 ' + z);
  }
  function sozlar(s, d = 'would', z = 'is') {
    return yoy(s, d, z).split(' ').filter(Boolean).flatMap(w => {
      w = w.replace(/^'+|'+$/g, '');
      if (/^\d+$/.test(w)) { const n = +w; if (n <= 20) return [SON[n]]; if (ONLIK[n]) return [ONLIK[n]]; if (n < 100) return [ONLIK[n - n % 10] || 'twenty', SON[n % 10]]; }
      return w ? [IMLO[w] || w] : [];
    });
  }
  // Bir xil ma'noli so'zlar: tarjimada ikkalasi ham to'g'ri (birinchisi – umumiy ko'rinishi)
  const SINONIM = [['big', 'large'], ['begin', 'start'], ['began', 'started'], ['shop', 'store'], ['film', 'movie'], ['ill', 'sick'], ['quickly', 'fast'], ['difficult', 'hard'], ['maybe', 'perhaps'], ['many', 'lots'], ['flat', 'apartment'], ['bike', 'bicycle'], ['photo', 'picture'], ['phone', 'telephone'], ['holiday', 'vacation'], ['autumn', 'fall'], ['outside', 'outdoors'], ['inside', 'indoors'], ['built', 'constructed'], ['clever', 'smart'], ['cheap', 'inexpensive'], ['maybe', 'possibly'], ['rich', 'wealthy'], ['angry', 'cross'], ['also', 'too'], ['important', 'essential'], ['parents', 'folks'], ['colleagues', 'coworkers'], ['noisy', 'loud'], ['silent', 'quiet'], ['received', 'got'], ['forbidden', 'prohibited'], ['correct', 'right'], ['incorrect', 'wrong'], ['email', 'letter'], ['message', 'text'], ['yard', 'garden'], ['lift', 'elevator'], ['underground', 'metro'], ['sofa', 'couch'], ['terrible', 'awful'], ['great', 'wonderful'], ['excellent', 'great'], ['ended', 'finished'], ['clothes', 'clothing'], ['sentence', 'phrase'], ['repair', 'fix'], ['repaired', 'fixed'], ['speak', 'talk'], ['speaking', 'talking'], ['spoke', 'talked'], ['buy', 'purchase'], ['finish', 'end'], ['finished', 'ended'], ['help', 'assist'], ['truck', 'lorry'], ['cinema', 'theater'], ['pupil', 'student'], ['physician', 'doctor'], ['everyone', 'everybody'], ['someone', 'somebody'], ['nobody', 'none'], ['also', 'too'], ['learn', 'study'], ['learning', 'studying'], ['job', 'work'], ['answer', 'reply'], ['small', 'little'], ['beautiful', 'pretty'], ['happy', 'glad'], ['kids', 'children'], ['kid', 'child'], ['listening', 'hearing'], ['shall', 'will'], ['town', 'city'], ['road', 'street'], ['rubbish', 'trash'], ['petrol', 'gas'], ['petrol', 'fuel'], ['car', 'automobile'], ['very', 'really'], ['very', 'so'], ['recently', 'lately'], ['began', 'begun'], ['started', 'begun'], ['closed', 'shut'], ['close', 'shut'], ['bought', 'purchased'], ['reservation', 'booking'], ['book', 'reserve'], ['journey', 'trip'], ['luggage', 'baggage'], ['boss', 'manager'], ['factory', 'plant'], ['company', 'firm'], ['holiday', 'break'], ['football', 'soccer'], ['fridge', 'refrigerator'], ['cancelled', 'postponed'].slice(0, 0), ['pharmacy', 'drugstore'], ['taxi', 'cab'], ['chance', 'opportunity'], ['choose', 'select'], ['chose', 'selected'], ['error', 'mistake'], ['whole', 'entire'], ['main', 'major'], ['probably', 'likely'], ['famous', 'wellknown'], ['amazing', 'incredible'], ['fantastic', 'wonderful'], ['wonderful', 'lovely'], ['beautiful', 'lovely'], ['delicious', 'tasty'], ['tired', 'exhausted'], ['scared', 'afraid'], ['frightened', 'afraid'], ['immediately', 'straightaway'], ['often', 'frequently'], ['rarely', 'seldom'], ['need', 'require'], ['needs', 'requires'], ['allow', 'let'], ['ask', 'request'], ['shout', 'yell'], ['shouted', 'yelled'], ['happened', 'occurred'], ['mend', 'repair'], ['mended', 'repaired'], ['fell', 'dropped'].slice(0, 0), ['grandmother', 'grandma'], ['hurt', 'injured'], ['hurts', 'aches'], ['strange', 'weird'], ['huge', 'enormous'], ['tiny', 'small'], ['present', 'gift'], ['autumn', 'fall'], ['pay', 'salary'], ['salary', 'wage'], ['lorry', 'truck'], ['meal', 'food'], ['dish', 'food'], ['spare', 'free'], ['totally', 'completely'], ['nearly', 'almost'], ['simple', 'easy'], ['calm', 'quiet'], ['whether', 'if'], ['kept', 'continued'], ['obtain', 'get'], ['receive', 'get'], ['suddenly', 'unexpectedly'], ['eventually', 'finally'], ['lawyer', 'attorney'], ['shirt', 'dress']].filter(x => x.length);
  const sinonim = (a, b) => SINONIM.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  const PAYT = /^(?:every (?:day|morning|evening|week|month|year)|yesterday|today|tomorrow|tonight|now|last (?:night|week|month|year|summer|sunday)|next (?:week|month|year|summer)|in the (?:morning|evening|afternoon)|at the moment|at the weekend|on (?:monday|tuesday|wednesday|thursday|friday|saturday|sunday))$/;
  /** Payt so'zi gap boshida ham, oxirida ham to'g'ri: bir xil tartibga keltiramiz */
  function paytSur(w) {
    for (const n of [3, 2, 1]) { if (w.length > n + 2 && PAYT.test(w.slice(0, n).join(' '))) return [...w.slice(n), ...w.slice(0, n)]; }
    return w;
  }
  /* ---------- Bir xil ma'noli iboralar: ikkala gap ham umumiy ko'rinishga keltiriladi ---------- */
  const NEGIZ = v => v.replace(/ing$/, '').replace(/([bdgklmnprt])\1$/, '$1').replace(/e$/, '');
  const KUNLAR = 'monday|tuesday|wednesday|thursday|friday|saturday|sunday';
  const SORA = 'help|tell|give|open|close|show|say|repeat|speak|wait|bring|pass|explain|call|send|turn|switch|put|take|come|translate|write|do|lend|check|spell|hold|recommend|move|stop|let';
  const IBORA = [
    [/\bgonna\b/g, 'going to'], [/\bwanna\b/g, 'want to'], [/\bgotta\b/g, 'have to'], [/\b(mum|mama|mommy|mummy)\b/g, 'mother'], [/\b(grandma|granny)\b/g, 'grandmother'], [/\bgrandpa\b/g, 'grandfather'],
    [/\b(phoned|telephoned|rang)\b/g, 'called'], [/\bgave (me|him|her|us|them|you|my [a-z]+) a call\b/g, 'called $1'], [/\bgive (me|him|her|us|them|you|my [a-z]+) a call\b/g, 'call $1'], [/\b(phone|telephone) (me|him|her|us|them|you)\b/g, 'call $2'],
    [/\bswitch(ed|es|ing)? (on|off)\b/g, 'turn$1 $2'], [/\bswitch(ed|es|ing)? (the [a-z]+|it) (on|off)\b/g, 'turn$1 $3 $2'], [/\bturn(ed|s|es|ing)? (the [a-z]+|it) (on|off|down|up)\b/g, 'turn$1 $3 $2'], [/\bturnes\b/g, 'turns'], [/\b(pick|picked|put|take|took) (you|him|her|me|them|it|the [a-z]+) (up|on|off)\b/g, '$1 $3 $2'],
    [/\btake care of\b/g, 'look after'], [/\btakes care of\b/g, 'looks after'], [/\btook care of\b/g, 'looked after'], [/\btaking care of\b/g, 'looking after'],
    [/\beven though\b/g, 'although'], [/^though\b/g, 'although'], [/\bin spite of\b/g, 'despite'], [/\btill\b/g, 'until'], [/\bfor instance\b/g, 'for example'], [/\bin order to\b/g, 'to'], [/\bbeside\b/g, 'next to'], [/\bclose to\b/g, 'near'], [/\b(no one|none of us)\b/g, 'nobody'],
    [new RegExp(`\\b(?:can|could|would|will) you (?=(?:${SORA})\\b)`, 'g'), 'could you '], [/\bwould you mind ([a-z]+)ing\b/g, 'could you $1'], [/\b(?:can|could|may) i (?=(?:have|come|ask|use|help|sit|go|open|take|speak|see|borrow|pay|get)\b)/g, 'could i '],
    [/\b(?:in my view|in my opinion|from my point of view|to my mind|i believe|i suppose|i guess)\b/g, 'i think'], [/\b(?:honestly|frankly|to tell the truth|honestly speaking)\b/g, 'to be honest'],
    [/\b(am|is|are) able to\b/g, 'can'], [/\b(was|were) able to\b/g, 'could'], [/\btwo times\b/g, 'twice'], [/\bone time\b/g, 'once'], [/\bone hundred\b/g, 'a hundred'], [/\bone thousand\b/g, 'a thousand'], [/\bone hour\b/g, 'an hour'], [/\bone (year|month|week|day|minute|second)\b/g, 'a $1'],
    [/\bsince the morning\b/g, 'since morning'], [new RegExp(`\\b(?:on|every) (${KUNLAR})s?\\b`, 'g'), 'on $1'], [/\bin the (morning|evening|afternoon)s\b/g, 'in the $1'], [/\bevery (morning|evening|afternoon)\b/g, 'in the $1'], [/\b(?:at|on) weekends\b|\bon the weekend\b/g, 'at the weekend'], [/\btoday in the (morning|evening|afternoon)\b/g, 'this $1'], [/\btoday evening\b/g, 'this evening'],
    [/\b(speak|speaks|speaking|spoke|spoken|talk|talks|talking|talked) in (english|russian|uzbek|korean|turkish|german)\b/g, (m, v, t) => ({ talk: 'speak', talks: 'speaks', talking: 'speaking', talked: 'spoke' }[v] || v) + ' ' + t], [/\b(eat|eats|ate|eating|get|gets) (breakfast|lunch|dinner)\b/g, (m, v, o) => ({ eat: 'have', eats: 'has', ate: 'had', eating: 'having', get: 'have', gets: 'has' })[v] + ' ' + o], [/\b(drink|have) (tea|coffee)\b/g, 'have $2'], [/\b(drinks|has) (tea|coffee)\b/g, 'has $2'],
    [/\bwatched (this|that|the|a|it)\b/g, 'seen $1'], [/\bsaw (this|that|the|a) (film|movie|match|programme)\b/g, 'seen $1 $2'], [/\bsee (this|that|the|a) (film|movie|match|programme)\b/g, 'watch $1 $2'], [/\bmovie\b/g, 'film'], [/\bmovies\b/g, 'films'],
    [/\b(?:at )?what time\b(?! is it\b| it is\b)/g, 'when'], [/\bwhat is the time\b/g, 'what time is it'], [/\bsince when\b/g, 'how long'], [/\bfor how long\b/g, 'how long'], [/\bin my place\b|\bif you were in my (?:place|shoes|position)\b|\bif you were i\b/g, 'if you were me'], [/\bwhere do you come from\b/g, 'where are you from'], [/\bi come from\b/g, 'i am from'], [/\bwhat is your (?:job|profession|occupation)\b/g, 'what do you do'], [/\bwhat do you do for a living\b/g, 'what do you do'],
    [/\b(i|you|he|she|it|we|they|[a-z]+) (is|are|am) probably\b/g, '$1 must be'], [/\bprobably (i|you|he|she|it|we|they) (?:is|are|am)\b/g, '$1 must be'], [/\bmust be\b/g, 'must be'], [/\b(?:perhaps|maybe) (i|you|he|she|it|we|they) (?:is|are|am)\b/g, '$1 might be'], [/\b(?:perhaps|maybe) (i|you|he|she|it|we|they) will\b/g, '$1 might'], [/\bmay (be|not|come|go|rain|have|know|need)\b/g, 'might $1'],
    [/\b(he|she|it) must(?! not| be)\b/g, '$1 has to'], [/\b(i|you|we|they|people) must(?! not| be)\b/g, '$1 have to'], [/(?<!\bnot )(?<!\bto )\b(?:has got to|has to|needs to)\b/g, 'hasto'], [/(?<!\bnot )(?<!\bto )(?<!\bdid )\b(?:have got to|have to|need to)\b/g, 'haveto'], [/\b(have|has) got\b/g, '$1'], [/\bmust not\b|\bnot allowed to\b/g, 'mustnot'], [/\b(?:do|does) not (?:have|need) to\b/g, 'neednot'], [/\bneed not\b/g, 'neednot'],
    [/(?<!\bhow )(?<!\bso )(?<!\btoo )\b(?:a lot of|lots of|many|plenty of|a large number of|lots)\b/g, 'manyof'], [/\b(?:very much|a lot|so much)$/g, 'verymuch'], [/\bdo not have (?:any|a|an)\b/g, 'have no'], [/\bdoes not have (?:any|a|an)\b/g, 'has no'], [/\bdid not have (?:any|a|an)\b/g, 'had no'], [/\b(is|are|was|were) not (?:any|a|an)\b/g, '$1 no'], [/\b(?:around|approximately|roughly) (?=[a-z]+)/g, 'about '], [/\b(?:over) (?=(?:twenty|thirty|forty|fifty|a hundred|ten|five|two|three)\b)/g, 'more than '],
    [/\b(man|woman|person|people|friend|friends|teacher|boy|girl|doctor|someone|everyone|somebody|colleague|brother|sister|student|students) (?:who|that)\b/g, '$1 that'], [/\b(film|films|book|books|house|car|phone|city|town|place|thing|things|job|company|machine|letter|story|shop|restaurant|song|money|food|country|language|word|words|programme) (?:which|that)\b/g, '$1 that'], [/\bthat (?=(?:i|you|he|she|we|they|it) )/g, ''], [/\bwhom\b/g, 'that'],
    [/\b(?:came back|got back|went back)\b/g, 'returned'], [/\b(?:come back|get back|go back)\b/g, 'return'], [/\b(?:comes back|gets back|goes back)\b/g, 'returns'], [/\b(go|goes|went|going) by foot\b/g, '$1 on foot'], [/\bwalks? to\b/g, m => m.replace(/walk(s?) to/, (x, q) => (q ? 'goes' : 'go') + ' on foot to')], [/\bon foot (to (?:the )?[a-z]+)\b/g, '$1 on foot'], [/\b(have|has|had) fun\b/g, '$1 a good time'], [/\bgreat time\b/g, 'good time'],
    [/\b(?:it )?(?:is|was) necessary to\b/g, 'haveto'], [/\b(stay|stayed|staying|stays) home\b/g, '$1 at home'], [/\b(have|has) been (living|working|studying|learning|teaching)\b/g, (m, h, v) => `${h} ${({ living: 'lived', working: 'worked', studying: 'studied', learning: 'studied', teaching: 'taught' })[v]}`], [/\b(have|has) learned\b/g, '$1 studied'], [/\bany more\b/g, 'anymore'], [/\b(i|you|we|they) no longer ([a-z]+)\b(.*)$/g, '$1 do not $2$3 anymore'], [/\b(he|she|it) no longer ([a-z]+?)(?:es|s)\b(.*)$/g, '$1 does not $2$3 anymore'], [/\bsorry (?:for ([a-z]+)ing|to ([a-z]+))\b/g, (m, a, b) => `sorry ~${NEGIZ(a || b)}`], [/\bpeople say(?: that)?\b/g, 'it is said'], [/\bit is said that\b/g, 'it is said'], [/\bhello|\bhey\b|\bhi\b/g, 'hello'], [/\bgood ?bye\b|\bbye bye\b|\bbye\b/g, 'goodbye'], [/\byeah\b|\byep\b/g, 'yes'], [/\bthanks a lot\b|\bthank you very much\b|\bthanks very much\b|\bmany thanks\b/g, 'thanksmuch'], [/\bthanks\b/g, 'thank you'],
    [/\b(prefer|prefers) ([a-z]+) (?:rather than|over) ([a-z]+)\b/g, '$1 $2 to $3'], [/\bas well$/g, 'too'], [/\bright now\b|\bat the moment\b|\bat this moment\b|\bcurrently\b/g, 'now'], [/\b(?:nowadays|these days)\b/g, 'nowadays'], [/\beach\b/g, 'every'], [/\bevery one of\b/g, 'every of'], [/\bwill have to\b/g, 'will haveto'], [/\blike (?=(?:a|an)? ?(?:driver|teacher)\b)/g, 'like '], [/\bfinished working\b/g, 'finished work'], [/\bafter that\b|\bthen\b/g, 'then'], [/\bbig (?=(?:city|family|house|company|factory|problem))/g, 'large '], [/\ba few\b|\bseveral\b/g, 'some'], [/\ba bit\b/g, 'a little'], [/\bperhaps\b/g, 'maybe'], [/\bat (?=(?:the )?(?:market|bank|shop|supermarket)$)/g, 'in '],
    [/\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirty|fifteen) oclock\b/g, '$1'], [/\b(go|goes|went|going|come|comes|came|travel|travels|travelled|get|gets|got) (home|to [a-z]+|to the [a-z]+) (?:on|in) (?:the|a) (bus|train|tram|metro|car|taxi)\b/g, '$1 $2 by $3'],
    [/\btak(e|es|ing) (?:the|a) (bus|train|tram|metro|taxi) (home|to (?:the )?[a-z]+)\b/g, (m, q, t, j) => `${{ e: 'go', es: 'goes', ing: 'going' }[q]} ${j} by ${t}`], [/\btook (?:the|a) (bus|train|tram|metro|taxi) (home|to (?:the )?[a-z]+)\b/g, 'went $2 by $1'],
    [/^(?:i am )?(?:so |very |really )?sorry i am\b/g, 'sorry i am'], [/^excuse me i am\b/g, 'sorry i am'], [/\bthe (day|time|year|moment) (?:when|that)\b/g, 'the $1'], [/\bthe reason why\b/g, 'the reason'], [/^that depends\b/g, 'it depends'], [/\bmade (?:of|out of)\b/g, 'made from'], [/\bconsidered to be\b/g, 'considered'],
    [/\b(wish|if) (i|he|she|it) was\b/g, '$1 $2 were'], [/\bif only\b/g, 'i wish'], [/\b(?:due to|owing to|on account of)\b/g, 'because of'], [/\b(?:kept on|went on|carried on|kept) (?=[a-z]+ing\b)/g, 'continued '], [/\b(?:keep on|go on|carry on|keep) (?=[a-z]+ing\b)/g, 'continue '], [/\b(?:quit|stopped) (?=[a-z]+ing\b)/g, 'gave up '], [/\b(?:quit|stop) (?=[a-z]+ing\b)/g, 'give up '],
    [/\b(?:arrived|came|got here) (?=(?:late|early|on time)\b)/g, 'came '], [/\b(?:arrive|get here) (?=(?:late|early|on time)\b)/g, 'come '], [/\bwhen (i|we|he|she|they|you) (?:got there|arrived there|arrived|reached there)\b/g, 'when $1 arrived'], [/\b(?:would like|want) to\b/g, 'want to'], [/\bwould like (?=(?:a|an|some|the|two|three)\b)/g, 'want '],
    [/\bhow much (?:do|does) (.+?) cost\b/g, (m, x) => `how much ${/^(these|those)\b|s$/.test(x) && !/^(this|that)\b/.test(x) ? 'are' : 'is'} ${x}`], [/\bit costs\b/g, 'it is'], [/\b(have|has) (just|already|never|ever) ([a-z]+)/g, '$1 $2 $3'], [/\b(have|has|had) ([a-z]+(?:ed|en|ne|wn|nt|ught|ad|id|it|ft|st|pt|ld|et)|come|gone|done|made|run) ((?:[a-z]+ ){0,4}?[a-z]+) already$/g, '$1 already $2 $3'],
    [/\bnobody\b|\bno one\b|\bnoone\b/g, 'nobody'], [/\b(some|any|every)one\b/g, '$1body'], [/\bwon the (?:game|match)\b/g, 'won the game'], [/\bnext door to\b/g, 'next to'], [/\bget to know\b/g, 'meet'], [/\bfrom now on\b/g, 'from now'], [/\b(a|an|the) (lot|great deal|large amount) of\b/g, 'manyof'], [/\bthe whole (day|night|morning|week|year)\b/g, 'all $1'], [/\ball (day|night) long\b/g, 'all $1'], [/\bin the (?:meantime|meanwhile)\b/g, 'meanwhile']
  ];
  const BOSHLA = /\b(continue|continues|continued|start|starts|started|begin|begins|began|love|loves|hate|hates|like|likes|liked|prefer|prefers) (?:to ([a-z]+)|([a-z]{2,}ing))\b/g;
  const PAYT2 = /^(?:every (?:day|week|month|year)|yesterday|today|tomorrow|tonight|now|nowadays|usually|sometimes|recently|finally|then|this (?:morning|evening|week|month|year|summer|afternoon)|last (?:night|week|month|year|summer|winter|[a-z]+day)|next (?:week|month|year|summer|[a-z]+day)|in (?:the )?(?:morning|evening|afternoon|summer|winter|spring|autumn|future|past)|at (?:night|the weekend|home|work|first|seven|eight|nine|ten|six|five)|on (?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)|(?:some|two|three|four|five|six|seven|eight|nine|ten|an?) (?:minutes?|hours?|days?|weeks?|months?|years?) ago|in [a-z]+ (?:minutes|hours|days|weeks|months|years)|after (?:work|school|lunch|dinner|breakfast|that)|before (?:work|school|lunch|dinner|breakfast))$/;
  function kanon(w, uz) {
    let s = ' ' + w.join(' ') + ' '; s = s.trim();
    for (const [a, b] of IBORA) s = s.replace(a, b);
    s = s.replace(BOSHLA, (m, a, v, g, i, q) => /\b(would|do you)$/.test(q.slice(0, i).trim()) && /^like/.test(a) ? m : `${a} ~${NEGIZ(v || g)}`);
    // «-moqchi»: want to / be going to / hozirgi davom zamoni; kelasi zamon: will / be going to
    s = s.replace(/\b(am|is|are) going to (?!the\b|a\b|my\b|work$|school$|bed\b|england|london|[a-z]+ (?:and|with)$)([a-z]+)/g, (m, b, v) => /moqchi/i.test(uz) ? `istak ${v}` : `will ${v}`);
    if (/moqchi/i.test(uz)) { s = s.replace(/\b(?:want|wants|plan|plans) to\b/g, 'istak'); if (/\b(next|tomorrow|tonight|on [a-z]+day|soon|this)\b/.test(s)) s = s.replace(/\b(?:am|is|are) ([a-z]{2,}ing)\b/g, (m, v) => `istak ~${NEGIZ(v)}`).replace(/\bistak (?!~)([a-z]+)/g, (m, v) => `istak ~${NEGIZ(v)}`); }
    let q = s.split(' ').filter(Boolean);
    const p = []; // o'rni erkin so'zlar oxiriga
    q = q.filter(x => { if (x === 'please' || x === 'also' || x === 'usually' || x === 'sometimes') { p.push(x === 'also' ? 'too' : x); return false; } return true; });
    if (q[q.length - 1] === 'too' && q.length > 2) { q.pop(); p.push('too'); }
    for (let k = 0; k < 2; k++) for (const n of [4, 3, 2, 1]) if (q.length > n + 1 && PAYT2.test(q.slice(0, n).join(' '))) { p.push(q.splice(0, n).join(' ')); break; }
    for (let k = 0; k < 2; k++) for (const n of [4, 3, 2, 1]) if (q.length > n + 1 && PAYT2.test(q.slice(-n).join(' '))) { p.push(q.splice(-n).join(' ')); break; }
    const bir = o => SINONIM.reduce((r, [a, b]) => r === b ? a : r, o);
    return q.map(bir).join(' ').replace(/^and /, '') + ' | ' + p.map(bir).sort().join(' | ');
  }
  const BOGLA = 'as soon as|when|if|although|because|before|after|while|until|unless|despite|as long as';
  /** Bog'langan ikki bo'lak o'rni almashishi mumkin: When A, B = B when A */
  function almashTartib(x) {
    let m = x.match(new RegExp(`^((?:${BOGLA}|even though)\\b[^,]+), ([^,]+?)([.!?]?)$`, 'i'));
    if (m) return [m[2] + ' ' + m[1][0].toLowerCase() + m[1].slice(1) + m[3]];
    m = x.match(new RegExp(`^(.+?),? ((?:${BOGLA}|even though)\\b .+?)([.!]?)$`, 'i'));
    return m && !/\?$/.test(x) && !/\b(know|ask|asked|wonder|sure|remember|tell|day|time|the year)$/i.test(m[1]) && m[1].split(' ').length > 1 ? [m[2] + ', ' + m[1] + m[3]] : [];
  }
  function lev(a, b) {
    const m = a.length, n = b.length; let p = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
    return p[n];
  }
  const oxshash = (a, b) => a === b ? 0 : lev(a, b) <= Math.max(1, Math.floor(Math.max(a.length, b.length) / 3)) ? 0.7 : 1.1;
  function moslash(u, t) { // u – foydalanuvchi, t – to'g'ri
    const m = u.length, n = t.length, D = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) D[i][0] = i; for (let j = 1; j <= n; j++) D[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + oxshash(u[i - 1], t[j - 1]));
    const r = []; let i = m, j = n;
    while (i || j) {
      if (i && j && Math.abs(D[i][j] - D[i - 1][j - 1] - oxshash(u[i - 1], t[j - 1])) < 1e-9) { r.push(u[i - 1] === t[j - 1] ? { k: '=', u: u[i - 1], t: t[j - 1] } : { k: 'x', u: u[i - 1], t: t[j - 1] }); i--; j--; }
      else if (j && Math.abs(D[i][j] - D[i][j - 1] - 1) < 1e-9) { r.push({ k: '-', t: t[j - 1] }); j--; }
      else { r.push({ k: '+', u: u[i - 1] }); i--; }
    }
    return { narx: D[m][n], farq: r.reverse() };
  }
  // "U" jinsi noma'lum bo'lsa he ham, she ham to'g'ri
  function almash(s) {
    const q = m => s.replace(/\b(he|she|his|her|him|hers)\b/gi, w => { const r = m[w.toLowerCase()] || w; return /^[A-Z]/.test(w) ? r[0].toUpperCase() + r.slice(1) : r; });
    return [q({ he: 'she', his: 'her', him: 'her', she: 'he', her: 'his' }), q({ he: 'she', his: 'her', him: 'her', she: 'he', her: 'him' })];
  }
  function sabablar(farq, u, t, lugat, fel) {
    const r = [], qosh = (k, m) => { if (!r.some(x => x.m === m)) r.push({ k, m }); };
    if (u.length === t.length && [...u].sort().join() === [...t].sort().join())
      return [{ k: 'tartib', m: "Soʻzlar toʻgʻri, lekin tartibi boshqacha. Inglizchada: ega + feʼl + toʻldiruvchi + vaqt." }];
    for (const f of farq) {
      if (f.k === '-') {
        const w = f.t;
        if (ART.includes(w)) qosh('artikl', `«${w}» artikli tushib qolgan. Sanaladigan birlikdagi ot oldida a/an yoki the kerak.`);
        else if (BE.includes(w)) qosh('tobe', `«${w}» feʼli tushib qolgan. Inglizcha gap feʼlsiz boʻlmaydi.`);
        else if (YORDAM.includes(w)) qosh('yordam', `Yordamchi feʼl «${w}» tushib qolgan.`);
        else if (w === 'to') qosh('predlog', "«to» tushib qolgan.");
        else if (PRED.includes(w)) qosh('predlog', `«${w}» predlogi tushib qolgan.`);
        else if (w === 'not') qosh('yordam', "Gap inkor boʻlishi kerak: «not» tushib qolgan.");
        else qosh('tushgan', `«${w}» soʻzi tushib qolgan.`);
      } else if (f.k === '+') {
        const w = f.u;
        if (ART.includes(w)) qosh('artikl', `Bu yerda «${w}» artikli kerak emas.`);
        else if (BE.includes(w)) qosh('tobe', `«${w}» bu yerda ortiqcha.`);
        else if (PRED.includes(w)) qosh('predlog', `«${w}» bu yerda ortiqcha.`);
        else qosh('ortiqcha', `«${w}» soʻzi ortiqcha.`);
      } else if (f.k === 'x') {
        const a = f.u, b = f.t;
        if (ART.includes(a) && ART.includes(b)) qosh('artikl', b === 'an' ? "Unli tovush oldidan «an» keladi." : b === 'a' ? "Undosh tovush oldidan yoki birinchi marta aytilganda «a» keladi." : "Bu yerda aniq narsa haqida gap ketyapti: «the».");
        else if (BE.includes(a) && BE.includes(b)) qosh('tobe', `Bu ega va zamon bilan «${b}» ishlatiladi, «${a}» emas.`);
        else if (fel && felSabab(a, b, fel)) qosh('zamon', felSabab(a, b, fel));
        else if (YORDAM.includes(a) && YORDAM.includes(b)) qosh('yordam', `«${a}» emas, «${b}» kerak: ega va zamonga qarang.`);
        else if (PRED.includes(a) && PRED.includes(b)) qosh('predlog', `Bu yerda «${a}» emas, «${b}» ishlatiladi.`);
        else if (OLM.includes(a) && OLM.includes(b)) qosh('olmosh', `Olmosh shakli: «${a}» emas, «${b}».`);
        else if (b === a + 's' || b === a + 'es' || (a.endsWith('y') && b === a.slice(0, -1) + 'ies')) qosh('s', `«${b}»: oxiridagi -s tushib qolgan (he/she/it bilan feʼlda yoki koʻplikda).`);
        else if (a === b + 's' || a === b + 'es' || (b.endsWith('y') && a === b.slice(0, -1) + 'ies')) qosh('s', `«${b}»: bu yerda -s ortiqcha.`);
        else if (b === a + 'ed' || b === a + 'd' || b === a + a.slice(-1) + 'ed') qosh('zamon', `Oʻtgan zamon yoki 3-shakl kerak: «${b}».`);
        else if (/ing$/.test(b) && !/ing$/.test(a) && b.slice(0, 2) === a.slice(0, 2)) qosh('zamon', `Bu yerda -ing shakli kerak: «${b}».`);
        else if (/ing$/.test(a) && a.slice(0, 2) === b.slice(0, 2)) qosh('zamon', `Bu yerda -ing kerak emas: «${b}».`);
        else if (lev(a, b) <= 2 && b.length > 3 && !(lugat && lugat.has(a))) qosh('imlo', `Imlo: «${a}» emas, «${b}».`);
        else qosh('soz', `«${a}» emas, «${b}».`);
      }
    }
    return r.slice(0, 4);
  }
  /** Noto'g'ri fe'l shakllari adashtirilganmi: go / goed / gone o'rniga went */
  function felSabab(a, b, fel) {
    for (const f of fel) {
      const s = f.slice(0, 3).map(x => x.split('/')), i = s.findIndex(x => x.includes(b)); if (i < 0 || f[0] === 'be') continue;
      const boshqa = s.some((x, j) => j !== i && x.includes(a)), soxta = a === f[0] + 'ed' || a === f[0] + 'd' || a === f[0] + f[0].slice(-1) + 'ed';
      if (boshqa || soxta) return `Notoʻgʻri feʼl: ${f.slice(0, 3).join(' – ')}. Bu yerda ${['1', '2', '3'][i]}-shakl kerak: «${b}».`;
    }
    return '';
  }
  /** «I {like|love} tea ;; Tea is {good|nice}» → hamma variantlar (eng ko'pi CHEK ta) */
  const CHEK = 700, YOYIQ = new Map();
  function yoyish(andoza) {
    if (YOYIQ.has(andoza)) return YOYIQ.get(andoza);
    const bol = (s, belgi) => { const r = ['']; let d = 0; for (const c of s) { if (c === '{') d++; if (c === '}') d--; if (c === belgi && !d) r.push(''); else r[r.length - 1] += c; } return r; };
    const och = s => {
      const i = s.indexOf('{'); if (i < 0) return [s]; let d = 0, j = i; for (; j < s.length; j++) { if (s[j] === '{') d++; if (s[j] === '}' && !--d) break; }
      const ich = bol(s.slice(i + 1, j), '|').flatMap(och), dum = och(s.slice(j + 1)), bosh = s.slice(0, i), r = [];
      for (const a of ich) for (const b of dum) { if (r.length >= CHEK) return r; r.push(bosh + a + b); } return r;
    };
    const r = andoza.split(' ;; ').flatMap(x => och(x)).map(x => { x = x.replace(/ +/g, ' ').replace(/ ([,.?!])/g, '$1').trim(); return x[0].toUpperCase() + x.slice(1); }); YOYIQ.set(andoza, r); if (YOYIQ.size > 60) YOYIQ.delete(YOYIQ.keys().next().value); return r;
  }
  // o'zbekchada «u» jinsni bildirmaydi; «Bilganida…» kabi gapda ega fe'l ichida turadi
  const U_BOR = /(^|[\s"«(])(u|uning|uni|unga|undan|unda|usiz|ular|ularni|ularning)(?=[\s,.!?"»)]|$)/i, JINS = /(^|\s)(ota|ona|aka|uka|opa|singl|singil|xotin|er(i|im|ing)|qiz|oʻgʻ(il|l)|buvi|bobo|amaki|togʻa|xola|amma|ayol|erkak|dugona|kelin|kuyov)/i;
  const jinsErkin = uz => !!uz && !/\((ayol|erkak)/i.test(uz) && (U_BOR.test(uz) || !JINS.test(uz));
  /** javob, to'g'ri variantlar, {uz, v, lugat, fel} → {ok, deyarli, farq, sabab, togri} */
  function tekshir(javob, togri, q = {}) {
    let v = (Array.isArray(togri) ? togri : [togri]).flatMap(x => x.split(' / '));
    const asl = v[0];
    const je = jinsErkin(q.uz); if (je) v = v.concat(v.flatMap(almash));
    if (q.uz && !q.qattiq) v = v.concat(v.flatMap(almashTartib));
    let eng = null;
    for (const x of new Set(v)) for (const d of ['would', 'had']) for (const z of ['is', 'has']) {
      const u = sozlar(javob, d, z), t = sozlar(x, d, z), m = moslash(u, t);
      if (!eng || m.narx < eng.narx) eng = { ...m, u, t, togri: x };
      if (!m.narx) break;
    }
    if (!eng.narx) return { ok: true, farq: eng.farq, sabab: [], togri: eng.togri || asl };
    const BOSHQA = { ok: true, deyarli: true, farq: eng.farq, sabab: [{ k: 'artikl', m: 'Toʻgʻri! Buni shunday aytsa ham boʻladi. Darsdagi variantni ham koʻring.' }], togri: asl };
    const AL = q.v && !q.qattiq ? yoyish(q.v) : [];
    if (AL.length) { // oldindan yozilgan boshqa to'g'ri tarjimalar
      const J = new Set(), K = new Set(); for (const x of [javob, ...almashTartib(javob)].flatMap(x => je ? [x, ...almash(x)] : [x])) for (const d of ['would', 'had']) for (const z of ['is', 'has']) { const w = sozlar(x, d, z); J.add(w.join(' ')); K.add(kanon(w, q.uz || '')); }
      const A = AL.map(x => sozlar(x)); if (A.some(w => J.has(w.join(' '))) || A.slice(0, 80).some(w => K.has(kanon(w, q.uz || '')))) return BOSHQA;
      let e2 = null; for (let i = 0; i < Math.min(A.length, 240); i++) { const u = sozlar(javob), m = moslash(u, A[i]); if (!e2 || m.narx < e2.narx) e2 = { ...m, u, t: A[i], togri: AL[i] }; }
      if (e2 && e2.narx < eng.narx - .8) eng = e2; // izoh foydalanuvchi gapiga eng yaqin variantga qarab beriladi
    }
    const xt = eng.farq.filter(f => f.k !== '=');
    // o'zbekcha gap artiklni bildirmaydi: tarjimada a/an o'rniga the ham mumkin
    if (q.uz && !q.qattiq && xt.every(f => f.k === 'x' && f.u === 'the' && (f.t === 'a' || f.t === 'an')))
      return { ok: true, deyarli: true, farq: eng.farq, sabab: [{ k: 'artikl', m: `«the» ham mumkin, agar aniq narsa haqida gapirsangiz. Darsdagi variant: «${xt[0].t}».` }], togri: eng.togri };
    if (q.uz && !q.qattiq) {
      // payt so'zining o'rni
      if (paytSur(eng.u).join(' ') === paytSur(eng.t).join(' ')) return { ok: true, deyarli: true, farq: eng.farq, sabab: [{ k: 'artikl', m: 'Payt soʻzi gap boshida ham, oxirida ham kelishi mumkin.' }], togri: eng.togri };
      // tushirib qoldirsa bo'ladigan «that»
      if (xt.every(f => (f.k === '-' && f.t === 'that') || (f.k === '+' && f.u === 'that')) && eng.t.some(w => /^(think|thought|know|knew|said|say|hope|told|believe|sure|glad|sorry|afraid|person|man|film|book|thing)$/.test(w))) return { ok: true, deyarli: true, farq: eng.farq, sabab: [{ k: 'artikl', m: 'Bu yerda «that» ni qoʻysa ham, qoʻymasa ham boʻladi.' }], togri: eng.togri };
      for (const x of new Set(v)) for (const d of ['would', 'had']) for (const z of ['is', 'has']) if (kanon(sozlar(javob, d, z), q.uz) === kanon(sozlar(x, d, z), q.uz)) return BOSHQA;
      const sn = xt.filter(f => f.k === 'x' && sinonim(f.u, f.t));
      if (sn.length && sn.length === xt.length) return { ok: true, deyarli: true, farq: eng.farq, sabab: [{ k: 'artikl', m: `Maʼnosi toʻgʻri. Darsdagi soʻz: «${sn[0].t}», siz «${sn[0].u}» yozdingiz.` }], togri: eng.togri };
    }
    const uzoq = eng.t.length > 2 && eng.farq.filter(f => f.k === '=').length / eng.t.length < 0.4;
    const sabab = uzoq ? [{ k: 'soz', m: 'Javobingiz namunadan ancha farq qiladi. Namunani tinglab, ovoz chiqarib takrorlang.' }] : sabablar(eng.farq, eng.u, eng.t, q.lugat, q.fel);
    const xato = eng.farq.filter(f => f.k !== '=');
    const deyarli = !q.qattiq && xato.length === 1 && xato[0].k === 'x' && xato[0].t.length >= 4 && lev(xato[0].u, xato[0].t) === 1 && sabab.length > 0 && sabab.every(s => s.k === 'imlo');
    const shubha = !deyarli && !!q.uz && !q.qattiq && !!q.erkin && shubhali(javob, eng, sabab, q);
    return { ok: deyarli, deyarli, shubha, farq: eng.farq, sabab, togri: eng.togri, asl: eng.togri !== asl && !v.includes(eng.togri) ? asl : '', narx: eng.narx, uzoq };
  }
  /** Javob namunadan boshqa, ammo unda xato ham ko'rinmaydi: hukmni foydalanuvchining o'zi chiqaradi */
  const YORDAMCHI = new Set([...BE, ...YORDAM, ...ART, ...PRED, ...OLM, 'not', 'and', 'but', 'that', 'this', 'so', 'very', 'there', 'or', 'if', 'as', 'than']);
  function shubhali(javob, eng, sabab, q) {
    const u = eng.u, t = eng.t; if (u.length < 3 || t.length < 3) return false;
    if (u.some(w => /[a-z]{3}/.test(w) && q.lugat && !q.lugat.has(w) && !(q.bor && q.bor(w)))) return false;
    const xt = eng.farq.filter(f => f.k !== '='), ma = xt.filter(f => (f.t && !YORDAMCHI.has(f.t)) || (f.u && !YORDAMCHI.has(f.u)));
    if (ma.length < 1 || xt.some(f => f.k === 'x' && f.u.slice(0, 3) === f.t.slice(0, 3) && !YORDAMCHI.has(f.t))) return false;
    if ((u.includes('not')) !== (t.includes('not')) || sabab.some(x => /^(imlo|tartib|s|zamon|olmosh)$/.test(x.k))) return false;
    const mt = t.filter(w => !YORDAMCHI.has(w)), mos = mt.filter(w => u.includes(w) || u.some(x => sinonim(x, w))).length;
    return mos >= 1 && mos / mt.length >= .34 && !q.erkin(javob).xatolar.length;
  }
  /** Og'zaki nutq: qancha so'z to'g'ri aytilgan */
  // Yozuvda farq qilib, talaffuzi bir xil so'zlar xato hisoblanmaydi
  const OMO = 'to too two|there their|your youre|its it|for four|by buy bye|see sea|right write|here hear|no know|son sun|one won|eight ate|weak week|meet meat|our hour|new knew|be bee|i eye|mail male|whole hole|wait weight|read red|wear where|through threw|peace piece|which witch|would wood|flour flower|rode road|sale sail|break brake|nose knows|past passed|made maid|then than'.split('|').map(x => x.split(' '));
  const omofon = (a, b) => OMO.some(o => o.includes(a) && o.includes(b));
  /** ball – so'zlar ulushi; muhim – tushib qolgan yoki o'zgargan grammatik shakllar */
  function nutq(eshitilgan, togri) {
    let eng = null;
    for (const e of [].concat(eshitilgan)) for (const x of String(togri).split(' / ')) for (const d of ['would', 'had']) for (const z of ['is', 'has']) {
      const u = sozlar(e, d, z), t = sozlar(x, d, z), m = moslash(u, t);
      const farq = m.farq.map(f => f.k === 'x' && omofon(f.u, f.t) ? { k: '=', u: f.t, t: f.t } : f), teng = farq.filter(f => f.k === '=').length, ort = farq.filter(f => f.k === '+').length;
      const b = Math.max(0, teng - ort * .5) / Math.max(t.length, 1);
      const muhim = farq.filter(f => f.t && f.k !== '=' && (BE.includes(f.t) || YORDAM.includes(f.t) || f.t === 'not' || f.t === 'to' || (f.k === 'x' && f.u !== f.t && (f.u.startsWith(f.t.slice(0, -1)) || f.t.startsWith(f.u)) && /(s|ed|d|ing|t|n)$/.test(f.t.length > f.u.length ? f.t : f.u)))).map(f => f.t);
      if (!eng || b > eng.ball) eng = { ball: b, farq, matn: e, muhim };
    }
    return eng || { ball: 0, farq: [], matn: '', muhim: [] };
  }
  const api = { tekshir, nutq, sozlar, lev, kanon, yoyish };
  if (typeof module !== 'undefined') module.exports = api; else root.TEKSHIR = api;
})(this);
