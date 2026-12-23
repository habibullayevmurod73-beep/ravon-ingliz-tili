"""Dastur belgisi: python -X utf8 manba/belgi.py [variant] [papka]  →  SVG va PNG (img/). PNG uchun Edge kerak (headless)."""
import math,sys,os,subprocess,time
from PIL import Image
P=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); C=512
def nuq(r,a,cx=C,cy=C): t=math.radians(a); return cx+r*math.cos(t),cy+r*math.sin(t)
def yul(R,q=.7654,bur=-90,n=8,cx=C,cy=C): return [nuq(R if i%2==0 else R*q,bur+i*180/n,cx,cy) for i in range(2*n)]
yol=lambda p:'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in p)+'Z'
def panjara():  # fon: yulduz va xochlardan iborat girih to'ri
    d=''; a=256
    for i in range(-1,6):
        for j in range(-1,6): d+=yol(yul(a*.5,.7654,0,8,i*a,j*a))
    return d
def aralash(a,b,t): h=lambda c:[int(c[i:i+2],16) for i in (1,3,5)]; return '#'+''.join(f'{round(x+(y-x)*t):02x}' for x,y in zip(h(a),h(b)))
def qirra(R,q,och,toq,bur=-90,n=8):  # kesilgan tosh kabi yuzlar: yorug'lik chap tepadan
    p=yul(R,q,bur,n); s=''
    for i in range(2*n):
        a,b=p[i],p[(i+1)%(2*n)]; m=math.atan2((a[1]+b[1])/2-C,(a[0]+b[0])/2-C); y=(math.cos(m-math.radians(-125))+1)/2; y=y*.72+(.28 if i%2 else 0); s+=f'<path d="M{C} {C}L{a[0]:.1f} {a[1]:.1f}L{b[0]:.1f} {b[1]:.1f}Z" fill="{aralash(toq,och,y)}" stroke="{aralash(toq,och,y)}" stroke-width="1"/>'
    return s
DEF='''<defs><radialGradient id="f" cx=".3" cy=".18" r="1.05"><stop offset="0" stop-color="#3f7bf0"/><stop offset=".42" stop-color="#1c429f"/><stop offset="1" stop-color="#0a1748"/></radialGradient>
<linearGradient id="o" x1=".15" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".35" stop-color="#ffc84a"/><stop offset=".7" stop-color="#f59a13"/><stop offset="1" stop-color="#c96a05"/></linearGradient>
<linearGradient id="q" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9f4ff"/></linearGradient>
<radialGradient id="m" cx=".35" cy=".25" r=".95"><stop offset="0" stop-color="#2c62d6"/><stop offset="1" stop-color="#0d1f5e"/></radialGradient>
<radialGradient id="y"><stop offset=".3" stop-color="#7fe9ff" stop-opacity=".7"/><stop offset=".7" stop-color="#4aa8ff" stop-opacity=".28"/><stop offset="1" stop-color="#4aa8ff" stop-opacity="0"/></radialGradient>
<radialGradient id="n"><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></radialGradient><mask id="k"><rect width="1024" height="1024" fill="url(#n)"/></mask>
<filter id="s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="22" stdDeviation="22" flood-color="#040b2b" flood-opacity=".6"/></filter><filter id="s2" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="7" stdDeviation="7" flood-color="#021033" flood-opacity=".5"/></filter></defs>'''
FON=f'<rect width="1024" height="1024" fill="url(#f)"/><path d="{panjara()}" fill="none" stroke="#b9d6ff" stroke-width="5" opacity=".3" mask="url(#k)"/>'
def ustun(x,b,w=40,r='url(#q)'): return f'<rect x="{x-w/2:.0f}" y="{C-b/2:.0f}" width="{w}" height="{b}" rx="{w/2}" fill="{r}"/>'
def quyruq(R): a,u,b,v,c=nuq(R*.74,108),nuq(R*.98,126),nuq(R*1.25,138),nuq(R*.99,146),nuq(R*.82,160); return f'M{a[0]:.0f} {a[1]:.0f}Q{u[0]:.0f} {u[1]:.0f} {b[0]:.0f} {b[1]:.0f}Q{v[0]:.0f} {v[1]:.0f} {c[0]:.0f} {c[1]:.0f}Z'
def A(k=1):  # yulduz = nutq pufagi
    R=378*k; s=f'<circle cx="{C}" cy="{C}" r="{500*k}" fill="url(#y)"/><g filter="url(#s)"><path d="{yol(yul(R))}{quyruq(R)}" fill="url(#o)" stroke="url(#o)" stroke-width="{26*k}" stroke-linejoin="round"/></g>'
    s+=qirra(R*.93,.7654,'#74fbee','#04606e')+f'<path d="{yol(yul(R*.93))}" fill="none" stroke="#eafffb" stroke-opacity=".45" stroke-width="{4*k}" stroke-linejoin="round"/>'
    s+=f'<g filter="url(#s2)"><path d="{yol(yul(R*.70,.80,-67.5))}" fill="url(#o)" stroke="url(#o)" stroke-width="{16*k}" stroke-linejoin="round"/></g><path d="{yol(yul(R*.668,.80,-67.5))}" fill="url(#m)"/>'
    w=42*k; return s+'<g filter="url(#s2)">'+''.join(ustun(C+x*66*k,b*k,w,'url(#o)' if x==0 else 'url(#q)') for x,b in ((-2,88),(-1,176),(0,264),(1,176),(2,88)))+'</g>'
def ravoq(w,h,y0,y1):  # peshtoq ravog'i
    x0,x1=C-w,C+w; return f'M{x0} {y1}V{y0+h}C{x0} {y0+h*.42:.0f} {C-w*.42:.0f} {y0+h*.2:.0f} {C} {y0}C{C+w*.42:.0f} {y0+h*.2:.0f} {x1} {y0+h*.42:.0f} {x1} {y0+h}V{y1}Z'
def B(k=1):  # peshtoq: yangi tilga ochilgan eshik
    s=f'<g transform="translate({C} {C}) scale({k}) translate({-C} {-C})"><circle cx="512" cy="560" r="470" fill="url(#y)"/><g filter="url(#s)"><path d="{ravoq(300,300,128,880)}" fill="url(#o)" stroke="url(#o)" stroke-width="24" stroke-linejoin="round"/></g><path d="{ravoq(268,282,166,880)}" fill="#077472"/><path d="{ravoq(268,282,166,880)}" fill="none" stroke="#7ff5ea" stroke-width="5" opacity=".6"/><g filter="url(#s2)"><path d="{ravoq(208,240,240,880)}" fill="url(#o)"/></g><path d="{ravoq(188,228,268,880)}" fill="url(#m)"/>'
    for i,(x,b) in enumerate(((-2,90),(-1,190),(0,290),(1,190),(2,90))): s+=f'<rect x="{C+x*66-19}" y="{600-b/2}" width="38" height="{b}" rx="19" fill="{"url(#o)" if x==0 else "url(#q)"}"/>'
    return s+'</g>'
def T(k=1):  # ikki til: ikki pufak, orasida yulduz
    pf=lambda x,y,w,h,r,t:f'M{x+r} {y}H{x+w-r}Q{x+w} {y} {x+w} {y+r}V{y+h-r}Q{x+w} {y+h} {x+w-r} {y+h}'+(f'H{x+190}L{x+88} {y+h+100}L{x+96} {y+h}H{x+r}' if t else f'H{x+w-96}L{x+w-88} {y+h+100}L{x+w-190} {y+h}H{x+r}')+f'Q{x} {y+h} {x} {y+h-r}V{y+r}Q{x} {y} {x+r} {y}Z'
    s=f'<g transform="translate({C} {C}) scale({k}) translate({-C} {-C})"><circle cx="512" cy="512" r="500" fill="url(#y)"/><g filter="url(#s)"><path d="{pf(380,420,500,340,90,0)}" fill="#0a8583"/><path d="{pf(380,420,500,340,90,0)}" fill="none" stroke="#7ff5ea" stroke-width="6" opacity=".6"/></g><g filter="url(#s)"><path d="{pf(140,190,520,350,90,1)}" fill="url(#o)"/></g>'
    for x,b in ((-2,70),(-1,140),(0,210),(1,140),(2,70)): s+=f'<rect x="{400+x*66-20}" y="{365-b/2}" width="40" height="{b}" rx="20" fill="#14307a"/>'
    return s+'</g>'
V={'A':A,'B':B,'T':T}
def svg(v='A',k=1,burch=0): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">{DEF}'+(f'<clipPath id="c"><rect width="1024" height="1024" rx="{burch}"/></clipPath><g clip-path="url(#c)">' if burch else '<g>')+FON+V[v](k)+'</g></svg>'
def png(s,yol_):
    if os.path.exists(yol_): os.remove(yol_)
    h=yol_+'.html'; open(h,'w',encoding='utf-8').write(f'<body style="margin:0;background:transparent">{s.replace("<svg ","<svg width=1024 height=1024 ")}'); E=next(e for e in (r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',r'C:\Program Files\Microsoft\Edge\Application\msedge.exe') if os.path.exists(e))
    subprocess.run([E,'--headless=new','--disable-gpu','--hide-scrollbars','--default-background-color=00000000','--window-size=1024,1024','--user-data-dir='+os.path.abspath(yol_+'_prof'),'--screenshot='+os.path.abspath(yol_),'file:///'+os.path.abspath(h).replace('\\','/')],capture_output=True,timeout=60)
    for _ in range(100):  # Edge ba'zan faylni jarayon tugagach yozadi
        if os.path.exists(yol_) and os.path.getsize(yol_)>1000: break
        time.sleep(.2)
    time.sleep(.2); return Image.open(yol_).convert('RGBA')
if __name__=='__main__':
    if len(sys.argv)>2:  # ko'rib chiqish
        for v in sys.argv[1]: png(svg(v,1,224),f'{sys.argv[2]}/{v}.png')
        W=Image.new('RGBA',(1100*len(sys.argv[1])//2,760),'#ffffff')
        for i,v in enumerate(sys.argv[1]):
            I=Image.open(f'{sys.argv[2]}/{v}.png'); x=20+i*550; W.paste(I.resize((500,500),3),(x,20),I.resize((500,500),3))
            for n,(z,dx) in enumerate(((144,0),(96,170),(60,290),(40,380))): J=I.resize((z,z),3); W.paste(J,(x+dx,560),J)
        W.convert('RGB').save(f'{sys.argv[2]}/hammasi.png')
    else:  # tayyor fayllar
        T=P+'/manba/_kesh/belgi'; os.makedirs(T,exist_ok=True); I=P+'/img/'; q=lambda im,n,f: im.resize((n,n),Image.LANCZOS).save(I+f,optimize=True)
        a=png(svg('A',1.08,224),T+'/any.png'); q(a,192,'tilmoch-192.png'); q(a,512,'tilmoch-512.png')
        q(png(svg('A',.86),T+'/mask.png').convert('RGB'),512,'tilmoch-mask.png'); q(png(svg('A',1),T+'/apple.png').convert('RGB'),180,'tilmoch-apple.png')
        e=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="52 52 920 920">{DEF}{A(1.08).split("/>",1)[1]}</svg>'; open(I+'tilmoch.svg','w',encoding='utf-8',newline='\n').write(e); print({f:os.path.getsize(I+f) for f in os.listdir(I)})
