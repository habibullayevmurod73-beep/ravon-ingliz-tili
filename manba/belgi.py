"""Dastur belgisi: sakkiz qirrali yulduz va nutq to'lqini."""
from PIL import Image, ImageDraw
import math
from pathlib import Path
I=Path(__file__).resolve().parent.parent/"img"
def b(n,q,fon):
    k=4;N=n*k;im=Image.new("RGBA",(N,N),(0,0,0,0));d=ImageDraw.Draw(im)
    if fon=="t": d.rectangle((0,0,N,N),fill="#14307a")
    else: d.rounded_rectangle((0,0,N-1,N-1),N*.22,fill="#14307a")
    c=N/2;R=N*q
    def yul(R,rang):
        p=[]
        for i in range(16):
            a=math.pi/8*i-math.pi/2;r=R if i%2==0 else R*.765;p.append((c+r*math.cos(a),c+r*math.sin(a)))
        d.polygon(p,fill=rang)
    yul(R,"#ffb52e");yul(R*.88,"#0b9c9a")
    w=R*.13
    for i,h in enumerate([.22,.5,.8,.42,.62,.26]):
        x=c+(i-2.5)*w*1.55;d.rounded_rectangle((x-w/2,c-R*h*.62,x+w/2,c+R*h*.62),w/2,fill="white")
    return im.resize((n,n),Image.LANCZOS)
b(192,.42,"r").save(I/"icon-192.png");b(512,.42,"r").save(I/"icon-512.png");b(512,.34,"t").save(I/"icon-mask.png")
