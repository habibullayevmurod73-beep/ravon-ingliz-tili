"""Writing ball vaznlari: node manba/ball/belgilar.js  →  python -X utf8 manba/ball/ornat.py  →  data/ball.json
1) ELLIPSE (3911 insho, 2 baholovchi): matndan til sifati va uning yo'nalishlari; 2) IELTS insholari (1056): umumiy ball.
Aniqlik savollar bo'yicha ajratilgan 8 qismda va o'qitishda ko'rilmagan validation.csv da o'lchanadi."""
import json,sys,numpy as np,scipy.sparse as sp
from collections import Counter
rng=np.random.default_rng(3); K='manba/_kesh/ball/'; oq=lambda f:json.load(open(K+f+'.json'))
E,I,H=oq('ellipse'),oq('ielts'),oq('ielts_sinov'); u={}; [u.setdefault(r['e'],r) for r in I if r['ball']>=3]; I=list(u.values())
TASH={'xatb','xat1','xatok','nisb','kam_','mav','kch','xul','umum','fikr','raq'}; F=[k for k in E[0]['f'] if k not in TASH]; FI=[k for k in I[0]['f'] if k not in {'xatb','xat1','xatok','kam_','nisb'}]
df=Counter(); [df.update({b for b,_ in r['b']}) for r in E]; dI=Counter(); [dI.update({b for b,_ in r['b']}) for r in I]
V=[b for b,c in df.items() if c>=25 and dI[b]>=2]
def mat(R,V):
    ix={b:i for i,b in enumerate(V)}; D=np.array([[r['f'][k] for k in F] for r in R]); a,b,c=[],[],[]
    for i,r in enumerate(R):
        z=np.sqrt(sum(np.log1p(q)**2 for _,q in r['b']))
        for w,v in r['b']:
            if w in ix: a.append(i); b.append(ix[w]); c.append(np.log1p(v)/z)
    return D,sp.csr_matrix((c,(a,b)),(len(R),len(V)))
o=np.array([r['o'] for r in E],float); Y=np.column_stack([[r['ball'] for r in E],o[:,0],o[:,[2,3]].mean(1),o[:,[1,4,5]].mean(1)]) # umumiy, bog'liqlik, so'z, grammatika
def ell(V,l=10):
    D,S=mat(E,V); m,s=D.mean(0),D.std(0)+1e-9; Z=np.clip((D-m)/s,-3.5,3.5); KK=Z@Z.T/len(F)+3*(S@S.T).toarray(); mu=Y.mean(0); al=np.linalg.solve(KK+l*np.eye(len(E)),Y-mu)
    return dict(m=m,s=s,mu=mu,wd=Z.T@al/len(F),ws=3*(S.T@al),K=KK,S=S)
def tb(R,M,V): D,S=mat(R,V); return np.clip((D-M['m'])/M['s'],-3.5,3.5)@M['wd']+S@M['ws']+M['mu']
M=ell(V); muh=np.abs(M['ws']).max(1)*np.sqrt(np.asarray(M['S'].power(2).mean(0)).ravel()); V=[V[i] for i in sorted(np.argsort(-muh)[:3200])]; M=ell(V)
f=rng.integers(0,5,len(E)); P=np.zeros_like(Y)
for k in range(5):
    tr=f!=k; mu=Y[tr].mean(0); P[~tr]=M['K'][np.ix_(~tr,tr)]@np.linalg.solve(M['K'][np.ix_(tr,tr)]+10*np.eye(tr.sum()),Y[tr]-mu)+mu
print('ELLIPSE r',[round(np.corrcoef(P[:,j],Y[:,j])[0,1],3) for j in range(4)])
def qol(A): return np.column_stack([A[:,j]-np.polyval(np.polyfit(A[:,0],A[:,j],1),A[:,0]) for j in (1,2,3)])
rp,ry=qol(P),qol(Y); print("yo'nalish farqi (qaysi mezon kuchsiz) r",[round(np.corrcoef(rp[:,j],ry[:,j])[0,1],3) for j in range(3)])
T=tb(I,M,V); y=np.array([r['ball'] for r in I]); t=np.array([r['tur'] for r in I]); ss=sorted({r['s'] for r in I}); gf={x:rng.integers(0,8) for x in ss}; fo=np.array([gf[r['s']] for r in I])
def X_(R,T): return np.column_stack([[[r['f'][k] for k in FI] for r in R],T,[r['tur']=='2' for r in R]]).astype(float)
def kr(X,y,l=200): a,b=X.mean(0),X.std(0)+1e-9; A=np.clip((X-a)/b,-3,3); return a,b,np.linalg.solve(A.T@A+l*np.eye(A.shape[1]),A.T@(y-y.mean())),y.mean()
def pr(X,w): return np.clip((X-w[0])/w[1],-3,3)@w[2]+w[3]
def qwk(p,y):
    a=np.round(p*2).astype(int); b=np.round(y*2).astype(int); O=((a-b)**2).mean(); return 1-O/np.mean([(a[i]-b)**2 for i in range(len(a))])
def hisob(p,y,nom): r=np.abs(np.clip(np.round(p*2)/2,1,9)-y); print(f"{nom}: n={len(y)} r={np.corrcoef(p,y)[0,1]:.3f} QWK={qwk(p,y):.3f} ±0.5={(r<=.5).mean():.0%} ±1={(r<=1).mean():.0%} ±1.5={(r<=1.5).mean():.0%} o'rtacha farq={np.abs(p-y).mean():.2f}")
X=X_(I,T); C=np.zeros(len(y))
for k in range(8): C[fo==k]=pr(X[fo==k],kr(X[fo!=k],y[fo!=k]))
CH=1.4
for c in (1,CH): 
    q=y.mean()+(C-y.mean())*c; [hisob(q[t==z],y[t==z],f'CV T{z} cho\'zish {c}') for z in '12']
np.save(K+'cv.npy',np.column_stack([C,y,t.astype(float)]))
W=kr(X,y)
if '--sinov' in sys.argv:
    TH=tb(H,M,V); yh=np.array([r['ball'] for r in H]); th=np.array([r['tur'] for r in H]); p=pr(X_(H,TH),W); p=y.mean()+(p-y.mean())*CH; hisob(p,yh,"KO'RILMAGAN hammasi"); [hisob(p[th==z],yh[th==z],f"KO'RILMAGAN T{z}") for z in '12']
pe=pr(X_(E and [dict(r,tur='2') for r in E],tb(E,M,V)),W); pe=y.mean()+(pe-y.mean())*CH
for b in sorted(set(Y[:,0])): print('ELLIPSE',b,'→ IELTS',round(pe[Y[:,0]==b].mean(),2),end='; ')
B=np.polyfit(T[:,0],T[:,1:],1); q=np.column_stack([T[:,j+1]-(B[0,j]*T[:,0]+B[1,j]) for j in range(3)]); print('\nyo\'nalish sd',q.std(0))
r4=lambda a:[float(f'{x:.4g}') for x in np.ravel(a)]
J=dict(F=F,m=r4(M['m']),s=r4(M['s']),mu=r4(M['mu']),wd=[r4(x) for x in M['wd']],V={v:[int(round(x*1000)) for x in M['ws'][i]] for i,v in enumerate(V)},FI=FI,a=r4(W[0]),b=r4(W[1]),w=r4(W[2]),o=float(W[3]),c=CH,B=[r4(x) for x in B],q=r4(q.std(0)))
def orta(z):  # haqiqiy insholarda ball bo'yicha o'rtacha ko'rsatkichlar (dasturda «Siz va 7 ball olganlar» jadvali)
    o=[]
    for a,b in ((0,5.5),(6,6.5),(7,7.5),(8,9)):
        R=[r for r in I if r['tur']==z and a<=r['ball']<=b]; q=lambda f:round(float(np.mean([f(r) for r in R])),2); o.append([q(lambda r:r['n']),q(lambda r:r['f']['k2']*100),q(lambda r:r['f']['xato']**2),q(lambda r:r['f']['noma']**2)])
    return o
J['O']={'t2':orta('2'),'t1':orta('1')}; J['N']=len(I)+len(E)
s=json.dumps(J,ensure_ascii=False,separators=(',',':')); open('data/ball.json','w',encoding='utf-8').write(s); print('ball.json',len(s)//1024,'KB, birikma',len(V))
