"""Katta lug'atni yig'ish: qo'lda yozilgan asosiy ro'yxat + kurs so'zlari + ochiq lug'atlar -> data/lugat.json
Manbalar (manba/_kesh/lugat/, omborga qo'shilmaydi):
  uzwordnet.json - UzWordnet (LDKR-Group, CC BY-SA)      wn30.zip - Princeton WordNet 3.0
  uzbek.jsonl    - Wiktionary, kaikki.org (CC BY-SA)     en_50k.txt - FrequencyWords (CC BY-SA)
Ishga tushirish: python -X utf8 manba/lugat/yasash_lugat.py"""
import json,html,collections,re,zipfile,glob,os,sys
B=os.path.dirname(os.path.abspath(__file__)); L=os.path.dirname(os.path.dirname(B)); D=L+'/manba/_kesh/lugat/'
T=str.maketrans({'`':"'",'‘':"'",'’':"'",'ʻ':"'",'ʼ':"'",'´':"'",'“':'"','”':'"'})
def toza(s): return re.sub(r'\s+',' ',html.unescape(html.unescape(s)).translate(T)).strip(' .,;:')
tok=lambda s:re.findall(r"[a-z']+",s.lower())
def oqi(f): return open(f,encoding='utf-8').read()

# ---------- qo'lda yozilgan ro'yxat
AS={}; TASH=set() # !so'z=tarjima: ochiq lug'atdagi xato tarjima olib tashlanadi
for f in sorted(glob.glob(B+'/asosiy*.txt'),key=lambda x:int(re.search(r'(\d+)\.txt',x)[1])): # keyingi fayl oldingisini to'g'rilaydi
    for x in oqi(f).replace('\n',';').split(';'):
        if '=' in x:
            a,b=x.split('=',1); a=a.strip(); b=toza(b)
            if a[0]=='!': TASH.add((a[1:],b))
            else: AS[a]=b
# ---------- ishonchli o'zbekcha so'zlar
g=json.loads(oqi(D+'uzwordnet.json'))['@graph'][0]
wk=[json.loads(x) for x in open(D+'uzbek.jsonl',encoding='utf-8')]
V=collections.Counter(); wik=set()
for s in g['synset']:
    for d in s.get('definition',[]): V.update(tok(toza(d['gloss'])))
for x in wk: wik.add(toza(x['word']).lower()); V.update(tok(toza(x['word']))*5)
for f in glob.glob(L+'/manba/*.txt'): V.update([t for t in tok(toza(oqi(f)))]*3)
for v in AS.values(): V.update(tok(v)*5)
lem=collections.Counter()
for e in g['entry']: lem.update(set(tok(toza(e['lemma']['writtenForm']))))
# faqat skaner adashtiradigan harflar
CH=[('l','t'),('nn','m'),('rn','m'),('m','rn'),('cl','d'),('ii','li'),('ii','n'),('ii','il'),('b','h'),('h','b'),('i','l'),('l','i'),('u','n'),('n','u'),('c','e'),('e','c'),('ln','in'),('lm','im'),('il','ll'),('f','t'),('vv','v'),('n','m'),('m','n'),('o"',"o'"),('j','i')]
QO=('lashtirmoq','lashmoq','tirmoq','lanmoq','lamoq','ilmoq','inmoq','ishmoq','moq','chilik','lik','li','siz','chi','lar','lari','ish','gan','ning','dagi','da','ga','dan','ni','i','si','cha','iy','viy','lovchi','uvchi','vchi','may','mas','ma')
def stem(w):
    for q in QO:
        if w.endswith(q) and len(w)-len(q)>=3: yield w[:-len(q)]
def ish(w): return V[w]>=1 or lem[w]>=2 or any(V[x]>=1 or lem[x]>=2 for x in stem(w))
fix={}
def tuz(w):
    if w in fix: return fix[w]
    r=w
    if len(w)>3 and not ish(w):
        b=[]
        for a,c in CH:
            i=w.find(a)
            while i>=0:
                q=w[:i]+c+w[i+len(a):]
                kuch=V[q]*2+lem[q]+(4 if any(V[x]>=3 for x in stem(q)) else 0)
                if kuch>=(6 if (a,c) in(('b','h'),('h','b'),('l','i'),('n','m'),('m','n'),('u','n'),('n','u'),('j','i')) else 3): b.append((kuch,q))
                i=w.find(a,i+1)
        if b: r=max(b)[1]
    fix[w]=r; return r
def soz(s):
    s=toza(s); s=re.sub(r"(?<=[a-z'])[I1](?=[a-z])",'l',s)
    def bir(m):
        w=m[0]
        if '-' in w:
            j=w.replace('-','').lower(); a=w.lower().split('-')
            if (V[j] or lem[j]>1) or not all(ish(x) for x in a): return j if (V[j] or lem[j] or len(a[0])<3) else w
            return w
        q=tuz(w.lower()); return q if q!=w.lower() else w
    return re.sub(r"[A-Za-z']+(?:-[A-Za-z']+)*",bir,s)
W={e['@id']:soz(e['lemma']['writtenForm']) for e in g['entry']}
Z=zipfile.ZipFile(D+'wn30.zip'); ORD={}; EN={}
for p,f in (('n','noun'),('v','verb'),('a','adj'),('r','adv')):
    ich=[x for x in Z.namelist() if x.endswith('index.'+f)][0]
    for l in Z.read(ich).decode().split('\n'):
        if l and l[0]!=' ': q=l.split(); ORD[q[0].replace('_',' '),p]=[int(x) for x in q[-int(q[2]):]]
    ich=[x for x in Z.namelist() if x.endswith('data.'+f)][0]
    for l in Z.read(ich).decode('utf-8','replace').split('\n'):   # bosh harfli (atoqli) so'zlar uchun
        if l and l[0]!=' ':
            q=l.split(' '); EN[int(q[0]),p]=[q[4+2*i].replace('_',' ') for i in range(int(q[3],16))]
KATTA={}
for v in EN.values():
    for w in v: KATTA.setdefault(w.lower(),set()).add(w)
U={}
for s in g['synset']:
    a=s['@id'].split('-'); k=(int(a[1]),{'s':'a'}.get(a[2],a[2])); m=[]
    for i in s.get('members',[]):
        w=W.get(i)
        if w and w not in m and re.fullmatch(r"[A-Za-z' ,()\-]+",w) and len(w)<46: m.append(w)
    U[k]=m
def parcha(w): return [x.strip() for x in re.split(r',',w) if x.strip()]
E={}
for (l,p),o in ORD.items():
    r=[]
    for i,off in enumerate(o):
        for j,w in enumerate(U.get((off,p),[])):
            for z in parcha(w): r.append((i*10+min(j,9),z)) # o'nlik = WordNet ma'no raqami
    if r:
        u=[]
        for i,w in sorted(r,key=lambda x:x[0]):
            if w.lower() not in [y[1].lower() for y in u]: u.append((i,w))
        E.setdefault(l,{})[p]=u

# ---------- Wiktionary (o'zbekcha so'z -> inglizcha izoh) teskari o'giriladi
P={'noun':'n','verb':'v','adj':'a','adv':'r'}; WK={}
for x in wk:
    w=toza(x['word'])
    if x['pos'] not in P or not re.fullmatch(r"[A-Za-z' \-]+",w): continue
    for s in x['senses']:
        for gl in s.get('glosses',[])[-1:]:
            if re.search(r'\b(form of|spelling of|plural of|of the letter|Alternative|Obsolete|participle of|synonym|abbreviation|surname|given name)\b',gl) or s.get('form_of') or s.get('alt_of'): continue
            for t in re.split(r'[,;]',re.sub(r'\([^)]*\)','',gl)):
                t=toza(t).lower(); t=re.sub(r'^(to|a|an|the) ','',t)
                if re.fullmatch(r"[a-z' \-]+",t) and len(t.split())<=2 and t: WK.setdefault(t,{}).setdefault(P[x['pos']],[]).append(w)
# ---------- kurs so'zlari
k=json.loads(oqi(L+'/data/kurs.json')); KU={}
for x in k['darslar']+k['mavzular']:
    for w in x['w']:
        q=KU.setdefault(re.sub(r'^(to|a|an|the) ','',w[0].strip()),[]); u=toza(w[1])
        if u not in q: q.append(u)
YOMON=set("""fuck fucker fucking motherfucker cunt nigger nigga faggot fag dyke cocksucker cock dick prick pussy tit tits titty boob boobs blowjob whore slut bitch bastard asshole arsehole ass arse shit shitty shitter bullshit horseshit chickenshit crap crappy piss fart jerk-off wank wanker twat slutty porn porno pornographic pornography dildo orgasm masturbate masturbation fellatio cunnilingus anal anus scrotum penis vagina clitoris vulva semen sperm ejaculate ejaculation coitus copulate copulation fornicate fornication sodomy sodomize sodomite bugger buggery hooker brothel cathouse bordello whorehouse harlot tart strumpet screw bang hump horny erection incest necrophilia pedophile paedophile pederast nymphomaniac nympho kike spic chink gook wop dago honky coon darky negro negroid nigra retard spastic cripple jizz cum bonk shag shtup lay_ gangbang orgy threesome striptease stripper pubes pubic genitals genitalia crotch rape_ buttfuck cornhole pecker putz schmuck asshat dickhead shithead shitless""".split())
def yaroqli(w):
    a=w.lower()
    if len(a)<2 or re.search(r"(^'|[bcdfghjklmnpqrstvxyz]{5}|c(?!h)|w|[^aeiou' -]{4}$|(.)\2\2|'t?[bcdfgjklmpqsvxz]{2}$)",a) : return False
    if not re.search(r'[aeiou]',a): return False
    return all(ish(t) or tashqi(t) for t in tok(a))
def tashqi(t): # bir marta uchragan, lekin tuzilishi to'g'ri so'z
    return len(t)>3 and bool(re.fullmatch(r"(?:sh|ch|ng|[bdfghjklmnpqrstvxyz])?'?(?:[aeiou]'?(?:sh|ch|ng|[bdfghjklmnpqrstvxyz]){0,3})+[a-z']*",t))
def uz(s): # yagona imlo: o' g' -> oʻ gʻ, boshqa ' -> ʼ
    return re.sub(r"'", 'ʼ', re.sub(r"([OoGg])'", '\\1ʻ', s))
fr={}
for i,l in enumerate(oqi(D+'en_50k.txt').split('\n')):
    if l: fr[l.split()[0]]=i
QOSH=('s','es','ed','d','ing','ly')
def daraja(w):
    if ' ' in w: return 60000+sum(fr.get(x,50000) for x in w.split())/len(w.split())/10
    r=[fr.get(w,99999)]+[fr.get(w+q,99999)*1.2 for q in QOSH]
    return min(r)
def bosh(w): # Paris, London kabi atoqli otlar
    q=KATTA.get(w)
    return next(iter(q)) if q and all(x!=x.lower() for x in q) else w
asos=lambda y:re.sub(r' ?\([^)]*\)|[?!.]','',y).lower().strip()
SOZ=[]; soni=collections.Counter()
QOLDA={x for v in AS.values() for x in re.split(r'[,;(] ?',v)}
BOSHQA={'uzbekistan':'Uzbekistan','uzbek':'Uzbek','tashkent':'Tashkent','samarkand':'Samarkand','bukhara':'Bukhara','khiva':'Khiva','fergana':'Fergana','new york':'New York','central asia':'Central Asia','tv':'TV','atm':'ATM','cv':'CV','mr':'Mr','mrs':'Mrs','ms':'Ms','asap':'ASAP'}
for w in 'turkey china japan monday tuesday wednesday thursday friday saturday sunday january february april june july august september october november december england english britain british america american russia russian germany german france french chinese japanese korea korean turkish india indian italy italian spain spanish europe european asia asian africa african australia australian canada canadian london'.split(): BOSHQA[w]=w.capitalize()
def shakl(w): # qo'lda yozilgan so'zning oddiy shakli (-s, -ed, -ing, -er, -est, -ly)
    for a,b in ((r'ies$','y'),(r'es$',''),(r's$',''),(r'ied$','y'),(r'ed$',''),(r'd$',''),(r'(.)\1ed$',r'\1'),(r'ing$',''),(r'ing$','e'),(r'(.)\1ing$',r'\1')):
        if re.search(a,w) and re.sub(a,b,w) in AS: return True
KL={}
for w in KU: KL.setdefault(w.lower(),w)
for w in sorted(set(E)|set(AS)|set(KL)|set(WK)):
    if w in YOMON or not re.fullmatch(r"[a-z0-9' .\-éèêçñ]+",w) or len(w)>40: continue
    if re.fullmatch(r'[0-9.\- ]+',w): continue
    a=[]
    for x in ([AS[w]] if w in AS else [])+KU.get(KL.get(w),[]):
        for y in re.split(r',\s*(?![^(]*\))',x):
            if y and asos(y) not in [asos(z) for z in a]: a.append(y)
    if w in BOSHQA and a: E.pop(w,0); WK.pop(w,0)
    a=a[:7]; q=[]; bor={y.lower() for x in a for y in [x,re.sub(r' ?\([^)]*\)','',x)]}
    for p in 'nvar':
        u=[]; zax=[]
        for i,y in [(-1,z) for z in WK.get(w,{}).get(p,[])]+E.get(w,{}).get(p,[]):
            if y.lower() in bor or (w,toza(y).lower()) in TASH or not yaroqli(y) or i>=(0 if a else 20) or re.search('[a-z][A-Z]',y): continue
            bor.add(y.lower()); (u if i<0 or all(ish(t) for t in tok(y)) else zax).append(y)
        # ochiq manbadagi so'zda birinchi (asosiy) ma'no tarjimasi bo'lmasa, qolgan ma'nolar odamni adashtiradi
        if not a and not any(i<10 for i,_ in [(-1,0) for z in WK.get(w,{}).get(p,[])]+E.get(w,{}).get(p,[])): continue
        u=(u or ([] if a else zax[:1]))[:2 if a else 4]
        if u: q.append(p+':'+', '.join(u))
    if not a and not q: continue
    if not a and shakl(w): soni['shakl']+=1; continue # words, wanted: dastur o'zi asosini (word, want) topadi
    soni['qolda' if a else 'ochiq']+=1
    nom=KL.get(w,w) if w in KL else BOSHQA.get(w) or (bosh(w) if w not in AS else w)
    SOZ.append((daraja(w),nom,uz(', '.join(a)),uz(';'.join(q))))
SOZ.sort(key=lambda x:(x[0],x[1]))
if __name__=='__main__':
    open(L+'/data/lugat.txt','w',encoding='utf-8',newline='\n').write('\n'.join('\t'.join(x[1:]).rstrip('\t') for x in SOZ))
    print(len(SOZ),dict(soni),os.path.getsize(L+'/data/lugat.txt')//1024,'KB')
    if '--korish' in sys.argv:
        import random; random.seed(int(sys.argv[-1]) if sys.argv[-1].isdigit() else 1)
        for x in random.sample(SOZ[:12000],25)+random.sample(SOZ[12000:],35): print(x[1:])
