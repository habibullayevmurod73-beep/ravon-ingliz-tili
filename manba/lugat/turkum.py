"""So'z turkumlari ro'yxati (js/turkum.js): erkin gap tahlili uchun. WordNet 3.0 dagi uchrash soni bo'yicha."""
import zipfile,collections,os,re
B=os.path.dirname(os.path.abspath(__file__)); L=os.path.dirname(os.path.dirname(B)); D=L+'/manba/_kesh/lugat/'
Z=zipfile.ZipFile(D+'wn30.zip'); C=collections.defaultdict(collections.Counter)
for l in Z.read('wordnet/cntlist.rev').decode().split('\n'):
    q=l.split()
    if len(q)==3: k,t=q[0].split('%'); C[k]['nvars'[int(t[0])-1].replace('s','a')]+=int(q[2])
SM={}; LEX={}
for p,f in (('n','noun'),('v','verb'),('a','adj')):
    for l in Z.read('wordnet/index.'+f).decode().split('\n'):
        if l and l[0]!=' ': q=l.split(); SM.setdefault(q[0],{})[p]=int(q[2]); 
        if p=='n' and l and l[0]!=' ': LEX[q[0]]=int(q[-int(q[2])])
LN={}
for l in Z.read('wordnet/data.noun').decode('utf-8','replace').split('\n'):
    if l and l[0]!=' ': LN[int(l[:8])]=int(l[9:11])
fr={}
for i,l in enumerate(open(D+'en_50k.txt',encoding='utf-8').read().split('\n')):
    if l: fr[l.split()[0]]=i
def ulush(w,p):
    c=C.get(w); n=sum(c.values()) if c else 0
    if n>=3: return c[p]/n
    s=SM.get(w,{}); n=sum(s.values()); return s.get(p,0)/n*.85 if n else 0
W=[w for w in fr if re.fullmatch('[a-z]{2,}',w) and w in SM]
YOQ=set('school home bed work church prison university college hospital town class court sea god mother father mom dad mum daddy mommy grandma grandpa tv television radio clothing furniture glass paper jewelry gear music stuff equipment heaven hell earth ground world sun moon sky cash money mail lunch dinner breakfast supper mankind hair people police staff family crew team army cattle fish sheep deer chicken folk press government public majesty honor sir madam lord ma pa ya guy kid man sergeant captain colonel doc general major chief lieutenant professor king queen prince princess judge santa jail jr sr baby darling sweetheart buddy pal internet online copy fan silk cotton cloth leather gold wine beer coffee tea water milk bread meat food soap wood steel concrete brick glue ink fabric art design print fire power weather land space left right front back centre center top bottom side end dress wear makeup aid parking software hardware traffic electricity transport junk rubbish trash garbage drama jazz rock pop opera poetry fiction production construction property security silver brass armor ammunition tape string wire rope plastic rubber foil paint carpet underwear footwear sleepwear luggage baggage ceramic pottery lace cable web net'.split())
OT=[w for w in W if fr[w]<9000 and w not in YOQ and ulush(w,'n')>=.8 and LN.get(LEX.get(w,0)) in (5,6,18) and not w.endswith(('ing','s'))]
OT+=[w for w in 'idea problem question job mistake meeting lesson party trip story letter dream reason difference decision answer city village country restaurant hotel shop market bank factory company garden park river lake mountain island beach street house room kitchen bathroom bedroom window door table chair book phone computer car bus train plane boat ship bike bicycle ticket key bag bottle box cup plate knife pen pencil picture photo film movie game apple banana orange egg sandwich cake cat dog horse cow bird child boy girl man woman person friend student teacher doctor nurse engineer driver manager lawyer farmer worker dentist journalist cook guest brother sister son daughter husband wife uncle aunt cousin neighbour neighbor boss colleague partner customer language exam test course project example hobby holiday word sentence number name day week month year hour minute second plan chance birthday present gift wedding'.split() if w not in OT]
SIF=[w for w in W if fr[w]<9000 and ulush(w,'a')>=.7]
SIF+=[w for w in 'good bad big small new old young long short high low hot cold warm cool easy hard difficult nice beautiful expensive cheap important interesting boring happy sad tired hungry busy free ready ill sick clean dirty fast slow strong weak rich poor real great little same different modern popular famous delicious'.split() if w not in SIF]
FEL=[w for w in W if fr[w]<7000 and ulush(w,'v')>=.45 and not re.search('ing$|ed$',w)]
SOF=[w for w in FEL if ulush(w,'v')>=.9]
ISM=set()
for l in Z.read('wordnet/data.noun').decode('utf-8','replace').split('\n'):
    if l and l[0]!=' ':
        q=l.split(' ')
        for i in range(int(q[3],16)):
            for x in q[4+2*i].split('_'):
                if x[:1].isupper(): ISM.add(x.lower())
OTGAN=set(open(L+'/manba/lugat/otgan.txt').read().split())
FOSH=set('cleaner cooler nigger nigga cunt cocaine heroin pimp psycho sucker poker beef laundry footage cargo prey superman batman donna toby harper kirk accused chased mademoiselle sweetie dearest fella bloke sexual sexy goddamn gay medication morgue addition youth dice facility griffin wally dolly missy bastard asshole dick whore motherfucker babe chick bitch slut ass butt tit boob penis vagina fucker prick pussy nazi moron dude haven mine nobody soul da ooh amen piss crap screw rape woo cock suck fart puke boom gee aah ain don harry josh nick chuck bob rid bound'.split())
SAQLA=set('house car child boy girl man woman king'.split())
def toz(q,kat=0): return [w for w in q if w not in FOSH and w not in OTGAN and (w in SAQLA or w not in ISM or kat)]
YOQSIF=set('all one some any two every three another own next many both such few each second five whatever four alright six ten seven eight nine several last first other sorry sure please third fourth fifth main chief frank following according little made said one no'.split())
OT=toz(OT)+[w for w in 'baker hunter driver teacher doctor nurse engineer dog cat house bird cook horse window door table book phone computer bus train plane boat ship bag box cup knife pen picture film game apple friend student manager lawyer farmer village dress skirt scarf suit umbrella backpack laptop tablet mosque bridge square street hospital pharmacy airport office pool salary test project mistake lesson trip letter story bike motorcycle vacation flat bakery cafe bus workshop classroom playground theatre cinema bank'.split()]
SIF=[w for w in toz(SIF,1) if w not in YOQSIF and not re.search('(ed|ing)$',w)]+'red tired bored interested interesting boring exciting excited amazing annoying married surprised worried'.split()
FEL=toz(FEL,1); SOF=toz(SOF,1)
if __name__=='__main__':
    F2=set(open(L+'/js/qoshimcha.js',encoding='utf-8').read().split())
    open(L+'/js/turkum.js','w',encoding='utf-8',newline='\n').write("/* So'z turkumlari (Princeton WordNet 3.0 asosida, manba/lugat/turkum.py yasaydi) */\n(function (root) {\n  const S = s => new Set(s.split(' '));\n  const T = {\n    OT: S('%s'),\n    SIFAT: S('%s'),\n    FEL: S('%s'),\n    SOF: S('%s')\n  };\n  if (typeof module !== 'undefined') module.exports = T; else root.TURKUM = T;\n})(this);\n"%(' '.join(sorted(set(OT))),' '.join(sorted(set(SIF))),' '.join(sorted(set(FEL))),' '.join(sorted(set(SOF)))))
    print(len(OT),len(SIF),len(FEL),len(SOF)); print(OT[:400]); print(SIF[:250]); print(SOF[:250]); print([w for w in FEL if w not in SOF][:200])
