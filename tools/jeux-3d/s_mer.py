from lib import *
COUCH=[(0,'#ffcf7a'),(.07,'#ff9d5c'),(.2,'#f0627a'),(.42,'#a04a93'),(1,'#3b3580')]
def sable(y0,y1,x=60,pente=.06,mouille=True,c=('#8a5f55','#c79c82')):
    n=200;xs=np.linspace(-x,x,n);ys=np.linspace(y0,y1,120);X,Y=np.meshgrid(xs,ys);g=np.random.default_rng(2);Z=-(Y-y0)*pente+.015*np.sin(X*2.1+Y*3)+g.normal(0,.006,X.shape)
    v=np.stack([X,Y,Z],-1).reshape(-1,3);f=[(j*n+i,j*n+i+1,(j+1)*n+i+1,(j+1)*n+i) for j in range(119) for i in range(n-1)];poser(maille('sable',v,f,mat('sable',*c,ech=3,rough=.7,bump=.6,bech=40),True))
def palmesable():pass
def vague(y,h,L,seed=0,x=60,z=0,m=None):  # rouleau qui déferle
    g=np.random.default_rng(seed);ph=g.uniform(0,6,4);n=300;v=[];f=[];pr=[(-2.6,0),(-1.5,.10),(-.7,.35),(-.15,.72),(.12,.95),(.28,1.0),(.45,.93),(.52,.78),(.46,.66),(.30,.60),(.18,.45),(.25,.2),(.6,.03),(1.2,0)]
    for i in range(n+1):
        X=-x+2*x*i/n;a=h*(.55+.25*math.sin(X*.13+ph[0])+.2*math.sin(X*.31+ph[1]));dy=.8*math.sin(X*.07+ph[2])+.25*math.sin(X*.4+ph[3])
        for q,(u,w) in enumerate(pr):v.append((X,y+dy-u*L*(-1 if False else 1)*a/h*1.0,z+w*a))
    k=len(pr)
    for i in range(n):
        for j in range(k-1):f.append((i*k+j,(i+1)*k+j,(i+1)*k+j+1,i*k+j+1))
    poser(maille('vague',v,f,m,True))
    ec=mat('ecume','#fff6ee',rough=.8,sss=.2);T=[]
    P=[]
    for i in range(5200):
        X=g.uniform(-x,x);a=h*(.55+.25*math.sin(X*.13+ph[0])+.2*math.sin(X*.31+ph[1]));dy=.8*math.sin(X*.07+ph[2])+.25*math.sin(X*.4+ph[3])
        r=abs(g.normal(0,.022))+.008;P.append((X,y+dy-g.normal(.55,.12)*L*a/h,z+a*g.uniform(.55,1.03),r))
    v0,f0=[(1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1)],[(0,2,4),(2,1,4),(1,3,4),(3,0,4),(2,0,5),(1,2,5),(3,1,5),(0,3,5)]
    v,f=lot(v0,f0,[(np.eye(3)*r,np.array(p)) for *p,r in P]);poser(maille('emb',v,f,ec,True))
def surfeur(p,c,planche,pas=.32,s=1,dirx=1,ph=0):
    e=vide(p,s=(s*dirx,s,s));peau=mat('peau2','#7a4a30',rough=.5,sss=.15);sh=mat('short'+c,c,rough=.8);ch=mat('chev','#1a120e',rough=.5)
    q=[corps([((0,0,.95),(pas,.05,.52),.085,.062),((pas,.05,.52),(pas*.85,.05,.08),.058,.04),((pas*.85,.05,.05),(pas*.85+.16,.05,.03),.04,.03),((0,-.0,.95),(-pas*.7,-.05,.55),.085,.06),((-pas*.7,-.05,.55),(-pas*1.65,-.05,.2),.055,.04),((-pas*1.65,-.05,.18),(-pas*1.6+.1,-.05,.05),.038,.03),((0,0,1.0),(.03,0,1.42),.125,.135),((.03,.15,1.43),(-.08,.2,1.15),.055,.045),((-.08,.2,1.15),(.12,.22,.98),.042,.035),((.02,-.16,1.42),(-.02,-.40,1.22),.058,.047),((-.02,-.40,1.22),(.20,-.46,.98),.044,.036),((.20,-.46,.97),(.26,-.45,.90),.04,.03),((.03,0,1.42),(.06,0,1.62),.07,.06)],peau,.016),
       corps([((.0,0,.93),(pas*.55,.05,.68),.115,.10),((0,0,.93),(-pas*.42,-.05,.70),.115,.10),((0,0,.98),(0,0,1.02),.135,.13)],sh,.016),
       corps([((.06,0,1.70),(.07,0,1.72),.105,.11)],peau,.014),corps([((.03,0,1.75),(.02,0,1.76),.118,.118),((-.05,0,1.70),(-.06,0,1.62),.07,.045)],ch,.014)]
    n=40;v=[];f=[]
    for sg in(-1,1):
        for i in range(n+1):
            t=i/n;w=.27*(math.sin(pi*min(1,t*1.02))**.62)*(1-.18*t);x=-1.0+2.05*t;z=.10*(t-.35)**2*3*1
            v+=[(x,sg*.03,-w*.98+0+0),(x,sg*.035,0),(x,sg*.03,w)]
    N_=(n+1)*3
    for sg in(0,1):
        for i in range(n):
            for j in(0,1):a=sg*N_+i*3+j;f.append((a,a+3,a+4,a+1) if sg else (a,a+1,a+4,a+3))
    for i in range(n):
        for j in(0,2):a=i*3+j;f.append((a,a+3,a+3+N_,a+N_))
    b=poser(maille('pl',v,f,mat('pl'+planche,planche,rough=.18,coat=.8)),(.14,-.33,1.06),(-.12,-.10,0));bis(b,.012);l=boite((.14,-.368,1.06),(1.95,.012,.03),mat('ray','#fff4e2',rough=.3),0,(-.12,-.10,0))
    for o in q+[b,l]:o.parent=e
def surf():
    neuf(1200,900,80);ciel(COUCH,((.25,1,.06),'#ffc46a',1.3,90),1.0,.85,cn='#ff9a86',cb='#8a4a86',ech=2.6,seuil=.50);soleil((.25,1,.13),5,(1,.60,.32),.03);panneau((-4,-9,6),(0,3,1),7,260,(1,.72,.62))
    boule((55,222,17),(9,9,9),mat('disque','#ffe9a8',em=7),n=4)
    sable(-8,16,60,.055,c=('#6b4650','#a8787a'))
    m=mer(3.4,900,500,-.52,'#5a4a86','#c77a86',.5,.5,30,0,.10);fl=mer(1.2,8,60,-.555,'#d99a90','#b5858c',.12,.8,10,.0,.04)
    for i,(y,h,L) in enumerate([(8.5,.55,1.4),(15,1.15,2.0),(26,1.3,2.4),(42,1.4,2.6)]):vague(y,h,L,i,60 if i<2 else 110,-.53,m.data.materials[0])
    xs=np.linspace(-26,26,400)
    for y0,a,w in((2.75,.45,.5),(4.4,.35,.45),(6.4,.3,.5)):ecume(np.stack([xs,y0+a*np.sin(xs*.45+y0)+.2*np.sin(xs*1.7)],1),(w,w*.6),-.525,2.2,dens=.42,c='#fff0ea')
    surfeur((-1.35,.4,-.46),'#d8442f','#fff1d8',.34);surfeur((.75,1.1,-.50),'#1e7f8c','#ffb23e',.30)
    for x,y,h,p,d in[(-7.2,2.6,6.6,.18,.2),(-8.6,4,5.4,.12,.4)]:palmier((x,y,-.5),h,p,d,seed=3)
    camera((-.35,-6.3,.75),(-.15,6,1.18),31,flou=7,dist=6.9);rendu('surf',.35)
def falaise_m():return mat('falaise','#b08a5c','#dcbb86',ech=.9,rough=.95,bump=1.6,bech=2.2,stretch=(1,1,2.2))
def paroi(cote,H,y1,seed=0,bx=lambda y:0,x1=70,rel=1):  # falaise qui part au loin ; bord en x=bx(y)
    g=np.random.default_rng(seed);ny,nz=260,44;v=[];f=[];ph=g.uniform(0,6,9)
    def b(y,t):
        q=bx(y)+.9*math.sin(y*.5+ph[0])+.5*math.sin(y*1.3+ph[1])+.25*math.sin(y*3.1+ph[2]+t*2);s=math.floor(t*7+.3*math.sin(y*.8))/7;return q-(1-t)**1.6*2.2*H/12-.35*math.sin(s*19+y*.35)-.2*math.sin(t*26+y*.9)
    for i in range(ny+1):
        y=-6+(y1+6)*(i/ny)**1.5
        for j in range(nz+1):t=j/nz;v.append((cote*b(y,t),y,H*t*(1+.05*math.sin(y*.2+ph[3]))-.5))
    k=nz+1
    for i in range(ny):
        for j in range(nz):f.append((i*k+j,(i+1)*k+j,(i+1)*k+j+1,i*k+j+1))
    o=poser(maille('paroi',v,f,falaise_m(),True))
    for sc,st in((1.6,1.0),(.5,.35)):
        t=bpy.data.textures.new('c','CLOUDS');t.noise_scale=sc;t.noise_depth=5;t.noise_type='HARD_NOISE';d=o.modifiers.new('e','DISPLACE');d.texture=t;d.strength=st*rel;d.texture_coords='GLOBAL'
    top=lambda y:H*(1+.05*math.sin(y*.2+ph[3]))-.5;v=[];f=[]
    for i in range(ny+1):y=-6+(y1+6)*(i/ny)**1.5;v+=[(cote*b(y,1),y,top(y)),(cote*(b(y,1)+x1),y,top(y)+3)];f+=[(2*i-2,2*i,2*i+1,2*i-1)] if i else []
    poser(maille('dessus',v,f,mat('dessus','#4f7a2a','#7fa53c',ech=.6,rough=.95,bump=1,bech=3)));return b,top
def falaise():
    neuf(1200,900,80);jour((-.55,-.35,.75),4.6,.55,.8,ech=2.4)
    bx=lambda y:1.2+.0*y-.9*math.sin(y*.045)*(y*.11)+y*.02
    b,top=paroi(1,11,150,3,bx,90);c1=mer(-20,900,500,0,'#0a5f8f','#17a5b4',.55,.35,60,.0)
    g=np.random.default_rng(3);ys=np.linspace(-6,130,500)
    for k,(o,w) in enumerate([(2.4,1.5),(5.6,1.3)]):sm=np.convolve(np.pad([b(y,0) for y in ys],30,'edge'),np.ones(61)/61,'valid');ecume([(q-o*(1+y*.006)-.5*math.sin(y*.21+k*2),y) for q,y in zip(sm,ys)],(w,w*1.2) ,.03+.002*k,1.1,dens=.36)
    v=[];f=[];ys=np.linspace(-6,120,160)
    for i,y in enumerate(ys):v+=[(b(y,0)-3.3-.8*math.sin(y*.33),y,.012),(b(y,0)+2,y,.35)];f+=[(2*i-2,2*i-1,2*i+1,2*i)] if i else []
    poser(maille('plage',v,f,mat('sableclair','#e2c794','#f6e4bd',ech=4,rough=.9,bump=.3,bech=30),True))
    ms=[mat('jv%d'%i,a,c,rough=.5,feuille=.3) for i,(a,c) in enumerate([('#2b5f24','#79a83e'),('#3c7426','#a0c24c'),('#1f5230','#5c9a4a')])]
    for i in range(1100):
        y=-3+140*g.random()**1.7;x=b(y,1)+.5+(1+y*.12)*8*g.random()**1.4;r=g.uniform(.35,.95)*(1+y*.02);poser(buisson(i%4,900,.085,ms[i%3]),(x,y,top(y)+.15*r+max(0,x-b(y,1))*.033),(0,0,g.uniform(0,6)),(r,r,r*.8))
    for i in range(260):
        y=-3+80*g.random()**1.6;r=g.uniform(.35,.7)*(1+y*.015);poser(buisson(i%4,900,.085,ms[i%3]),(b(y,1)+g.uniform(-.7,.7),y,top(y)-.05),(0,0,i),(r,r,r*.7))
    for i in range(26):
        y=2+120*g.random()**1.3;x=b(y,1)+2+g.uniform(0,9)*(1+y*.03);palmier((x,y,top(y)),g.uniform(4,6.5),g.uniform(-.1,.12),g.uniform(0,6),seed=i)
    for i in range(16):
        y=g.uniform(-2,60);rocher((b(y,0)-.6+g.uniform(-1.5,.5),y,.1),(g.uniform(.3,.9),)*3,falaise_m(),i)
    # surfeurs au loin : planches
    for x,y in((-6,14),(-7.5,18),(-5.2,22)):boite((x,y,.06),(1.7,.45,.06),mat('plb','#ffffff',rough=.3),.03);boule((x-.1,y,.38),(.14,.14,.3),mat('peau2','#7a4a30',rough=.5),n=3)
    nuage((-60,260,58),14,3);nuage((40,300,66),17,5);nuage((-140,300,70),16,8)
    camera((-1.6,-6.5,14.2),(-1.9,26,3.0),27);rendu('falaise',.15)
def rocher_temple(ox=0,oy=0,sc=1):
    rm=mat('rochesombre','#3a302c','#8a6b58',ech=.8,rough=.92,bump=1.4,bech=4)
    for i,(x,y,z,a,b,c) in enumerate([(0,0,.8,5.2,3.4,2.5),(-3.6,.4,.5,2.6,2.3,1.8),(3.7,.2,.5,2.8,2.4,2.1),(1.2,-.8,.4,3.4,2.4,2.2),(-1.5,-1,.3,3,2.2,1.9)]):rocher((ox+x,oy+y,z),(a,b,c),rm,i,.9)
    for i,(x,y,z,n,w) in enumerate([(-2.7,.5,2.9,3,1.25),(-1.0,.3,3.45,5,1.55),(1.0,.5,3.5,3,1.35),(2.6,.5,2.9,2,1.2)]):meru((ox+x,oy+y,z-.35),n,w,.42,.5,.6)
    boite((ox,oy-.9,3.0),(4.6,.22,.55),pierre(),.03)
    ms=[mat('jv%d'%i,a,c,rough=.5,feuille=.3) for i,(a,c) in enumerate([('#1f4f24','#5f9a36'),('#2c6426','#86b344'),('#174a33','#4a8f4a')])];g=np.random.default_rng(8)
    for i in range(90):
        a=g.uniform(-4.4,4.6);r=g.uniform(.45,.95);poser(buisson(i%4,900,.085,ms[i%3]),(ox+a,oy+g.uniform(-1.6,1.4)*(1-abs(a)/7),2.95-.10*a*a*.55+g.uniform(-.1,.2)),(0,0,g.uniform(0,6)),(r,r,r*.8))
    for x,h,d in((-3.6,2.6,3.0),(3.7,2.9,.2),(.2,3.2,.4)):palmier((ox+x,oy+.8,2.5),h,.08,d,s=.62,seed=5,L=2.2)
def tanahlot():
    neuf(1200,900,80);ciel([(0,'#ffd98c'),(.08,'#ffab63'),(.22,'#ee6f78'),(.45,'#9a559c'),(1,'#33357f')],((.42,1,.12),'#ffd07c',1.2,70),1.0,.8,cn='#ffa58a',cb='#8b4f8c',ech=2.2,seuil=.52);soleil((.5,1,.22),5.5,(1,.62,.34),.03);panneau((-9,-13,9),(0,9,2),10,1500,(1,.74,.68))
    boule((92,220,32),(9,9,9),mat('disque','#ffe9a8',em=7),n=4)
    mer(-30,900,500,0,'#4d4b8c','#7a5f94',.75,.55,40,.0,.08);rocher_temple(.3,10)
    A=np.linspace(0,2*pi,400)
    for k,w in((1.0,.9),(1.22,.45)):ecume([(.3+6.6*k*math.cos(a)*(1+.03*math.sin(a*7)),9.8+4.2*k*math.sin(a)*(1+.05*math.sin(a*9))) for a in A],(w,w),.03*k,1.7,dens=.46,c='#ffeae2')
    xs=np.linspace(-14,14,300);ecume(np.stack([xs,2.4+.5*np.sin(xs*.6)+.2*np.sin(xs*1.9)],1),(.5,.4),.03,1.7,dens=.46)
    rm=mat('rochesombre','#3a302c','#8a6b58',ech=.8,rough=.92,bump=1.4,bech=4)
    for i,(x,y,s) in enumerate([(-6.5,1.5,1.1),(-8.5,3,1.6),(7.4,1.6,1.2),(9.2,3.4,1.8),(-4.4,.0,.5),(5.4,-.1,.5)]):rocher((x,y,-.1),(s*1.4,s,s*.55),rm,i+20,.5)
    camera((-.2,-9.5,3.0),(.35,10,3.6),31);rendu('tanahlot',.35)
def temple():
    neuf(1000,1400,80);ciel([(0,'#ffe2ae'),(.10,'#ffc08a'),(.3,'#f79a8f'),(.6,'#b98bb8'),(1,'#6b86c4')],((-.5,1,.16),'#ffd58c',1.1,60),1.0,.7,cn='#ffd0b0',cb='#d08a98',ech=2,seuil=.52);soleil((-.55,.75,.30),4.6,(1,.70,.42),.03);panneau((-16,-14,20),(4,4,8),10,5200,(1,.82,.70))
    boule((-62,230,27),(8,8,8),mat('disque','#ffedb8',em=7),n=4);mer(-40,900,500,0,'#2a7f9a','#3fb0b4',.7,.35,60,0,.09)
    bx=lambda y:.0+max(0,y-7)*2.2+(max(0,-y)**1.35)*3.0;b,top=paroi(1,14,60,6,bx,40,1.9);T=top(3)
    meru((3.6,4.2,T+.1),3,2.6,.85,1.0,1.1);meru((6.9,5.2,T+.1),1,1.7,.8,.7,.8);boite((4.8,2.1,T+.45),(5.5,.35,.9),pierre(),.05)
    for x in(2.1,3.6,5.2,6.8):boite((x,2.1,T+.65),(.5,.5,1.3),pierre('pierreclaire','#8c8a84','#bdb9ae'),.05);tour([(.001,.4),(.08,.25),(.05,.15),(.16,.0)],pierre(),(x,2.1,T+1.3),12)
    g=np.random.default_rng(3);ms=[mat('jv%d'%i,a,c,rough=.5,feuille=.3) for i,(a,c) in enumerate([('#2b5f24','#79a83e'),('#3c7426','#a0c24c'),('#1f5230','#5c9a4a')])]
    for i in range(130):
        y=g.uniform(-4,13);x=b(y,1)+.3+g.uniform(0,9);r=g.uniform(.3,.9)
        if 1.5<x<8 and 1.5<y<6:continue
        poser(buisson(i%4,900,.085,ms[i%3]),(x,y,top(y)+.1),(0,0,g.uniform(0,6)),(r,r,r*.8))
    for i in range(230):
        y=g.uniform(-6,8);t=1-.75*g.random()**1.6;r=g.uniform(.25,.7);poser(buisson(i%4,900,.085,ms[i%3]),(b(y,t)-.25,y-.3,14*t-.5),(0,0,i),(r,r,r*1.3))
    palmier((8.6,6.5,T),7,.1,3.4,seed=2);bougain((2.3,1.8,T+.9),(.7,.5,.5),500,2)
    ys=np.linspace(-6,30,400)
    for k,(o,w) in enumerate([(.8,1.1),(2.8,.6)]):ecume([(b(y,0)-o-.7*math.sin(y*.7+k),y) for y in ys],(w,w),.04,1.4,dens=.46)
    camera((-4.6,-14,14.6),(1.5,3.5,13.0),31);rendu('temple',.2)
if __name__=='__main__':
    for a in sys.argv[1:]:globals()[a]()
