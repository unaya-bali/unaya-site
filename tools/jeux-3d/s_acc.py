from villa import *
from perso import *
from s_mer import surfeur,vague,COUCH,sable
def texte(t,p,h,m,ep=.02,r=(pi/2,0,0),fnt='corm.ttf'):
    c=bpy.data.curves.new('tx','FONT');c.body=t;c.font=bpy.data.fonts.load(fnt,check_existing=True);c.size=h;c.extrude=ep;c.bevel_depth=ep*.4;c.align_x='CENTER';c.align_y='CENTER';c.materials.append(m);return poser(c,p,r)
def plaq3(P,ep,m,p,r,b=.03):return plaque([P],ep,m,p,(pi/2+r[0],r[1],r[2]),b)
def mavilla(etat='sec',plein=False,vert_=False,objets=None,nom='mv',dims=(1200,780),cam=None,exp=.1):
    neuf(*dims,95);nuit=etat=='soir';en=BL();te=bois();S=S_()
    if nuit:ciel([(0,'#ffc27a'),(.08,'#ff946a'),(.22,'#dd5f86'),(.45,'#7d479c'),(1,'#2a2a6b')],((-.55,1,.10),'#ffc46a',.8,50),.85,.8,cn='#ff9a92',cb='#74478a',ech=2.4,seuil=.5,etoiles=.3);soleil((-.6,.8,.35),2.2,(1,.62,.40),.05);panneau((-6,-12,7),(0,3,1),6,700,(1,.75,.62))
    elif etat=='gris':ciel([(0,'#dfe5e6'),(.3,'#b9c6cc'),(1,'#8ea0aa')],None,1.0,.75,cn='#f2f5f5',cb='#97a5ad',ech=1.8,seuil=.42);soleil((-.3,-.6,.9),1.0,(.93,.97,1),.6)
    else:jour((-.55,-.6,.62),4.4,.7,.8,ech=2.2,seuil=.5)
    # piscine + terrasse
    if vert_:fd=carrelage('fmv','#4c6a1c','#5f7f26','#3a5214',.24,.007,caus=0);ea=mat('eauverte','#5d7f1e','#8fae3a',ech=1.2,rough=.12,bump=.15,bech=3)
    else:fd=carrelage('fmv','#1aa0ad','#45c3c4','#b4e8e2',.24,.007,caus=.0 if etat!='sec' else .5);ea=eau_mat('eaumv','#aeeceb',.3,2.0)
    if etat=='gris':ea=eau_mat('eaumv','#a6dcdc',.7,7)
    piscine([(-3.4,-3.6),(3.4,-3.6),(3.4,1.6),(-3.4,1.6)],.10,1.2,.40,fond=fd,niv=-.07,eau=ea)
    m=mat('deck','#8b6b4f','#bf9d78',rough=.6,feuille=.001,bump=.4,bech=22)
    for i in range(40):
        y=-4.6+i*.18
        if y<-4.05 or y>2.05:boite((0,y,.07),(12.6,.17,.06),m,.006)
        else:[boite((s*5.05,y,.07),(2.5,.17,.06),m,.006) for s in(-1,1)]
    pelouse(-13,-6.3,-7,9,0,.08,2200);pelouse(6.3,13,-7,9,0,.08,2200);pelouse(-6.3,6.3,-7,-4.7,0,.08,2200)
    boite((0,74.6,-.4),(300,130,.2),mat('solv','#3f7a24','#5d9a2e',ech=.3,rough=1),0);dims[1]>1000 and pelouse(-11,11,-12,-7,0,.08,2000)
    # maison : 3 chambres, 3 arches, toit de paille
    y0=4.2;xs=(-3.4,0,3.4);boite((0,5.6,.12),(11.4,5.2,.26),mat('solc','#ddd2c0','#ece4d6',ech=2,rough=.6),.03)
    plaque([[(-5.2,.2),(5.2,.2),(5.2,3.3),(-5.2,3.3)]]+[arche(x,2.1,2.5,.24,18,.8) for x in xs],.2,en,(0,y0,0));[boite((s*5.2,6.0,1.75),(.2,3.8,3.1),en,.02) for s in(-1,1)];boite((0,7.9,1.75),(10.4,.2,3.1),en,.02)
    allume=nuit or plein or etat=='gris'
    for x in xs:
        a=arche(x,2.1,2.5,.24,18,.8);tube([(p,y0-.10,q) for p,q in a+[a[0]]],.06,te,8);[boite((x+q,y0+.02,1.35),(.07,.08,2.3),te,.01) for q in(-.52,0,.52)];rideau(x-1.0,x-.6,y0+.25,.25,2.5);rideau(x+.6,x+1.0,y0+.25,.25,2.5);vitre((x,y0+.05,1.4),(2.1,.01,2.3));boite((x,6.6,1.7),(3.2,.08,3),mat('murmv%d'%allume,'#f0d29c' if allume else '#cbb898',rough=.9),0);lit((x,6.0,.25),0,1.6,True,jete='#c9a26a')
        if allume:lum((x,5.2,2.7),150 if nuit else 95,(1,.74,.44),.2)
        lanterne((x+1.7 if x<3 else x+1.45,3.55,2.85),.14,.26,1.0 if allume else .0)
    lanterne((-4.85,3.55,2.85),.14,.26,1.0 if allume else 0)
    toit4(-6.4,6.4,2.7,9.2,2.95,2.7,'paille',n=9000,rangs=16,l=.62,fa=4.6);frangeP(-6.4,6.4,2.68,3.0,3600,.42);boite((0,5.95,5.72),(3.9,.34,.24),mat('faitp','#6b5230','#8a6b40',ech=8,rough=.9,bump=.6),.08)
    [boite((x,2.95,1.6),(.17,.17,2.9),te,.02) for x in(-5.6,-1.75,1.75,5.6)]
    # transats, parasols, plantes
    for s in(-1,1):transat((s*5.0,-.2,.10),pi if 0 else 0,'#efe9dd',1.0);transat((s*5.0+s*.0,-2.6,.10),0,'#efe9dd',1.0);parasol((s*5.75,-1.3,.10),1.25,2.35,'#e08a5a' if not nuit else '#f5efe3')
    massif([(s*(6.6+.4*(i%3)),3.2-.9*i) for i in range(8) for s in(-1,1)],4,1.0);massif([(s*(5.9+.3*(i%2)),3.0+.8*i) for i in range(5) for s in(-1,1)],7,.8)
    for x,y,h,d in((-7.9,4.2,7.2,.3),(7.8,4.6,7.6,2.9),(-9.6,7.5,6.6,.1),(9.8,8,6.8,3.2),(-6.9,9.8,7.8,.4),(6.7,10,8,2.7)):palmier((x,y,0),h,.07,d)
    for s in(-1,1):tour([(.2,0),(.3,.42),(.26,.42),(.001,.36)],mat('terrecuite','#b5613a','#d07f52',ech=6,rough=.8),(s*1.75,2.35,.1),32);poser(touffe('sabre',2,22,.9,.13),(s*1.75,2.35,.45),(0,0,s))
    jungle(16,-26,26,5,2.2,0,4,.35);montagnes(240,72,-230,230,'#8d7fb0' if nuit else '#a9bcc6' if etat=='gris' else '#93b7c8',3,0,pic=[(.40,.85,.24),(.74,.35,.2)])
    if nuit:[lum((x,y,-.5),32,(.55,.95,1),.15) for x in(-2.4,0,2.4) for y in(-2.6,.6)];[lum((s*6.4,y,.4),14,(1,.66,.36),.1) for s in(-1,1) for y in(-2,2)]
    if vert_:
        g=np.random.default_rng(4);f=mat('nenu','#8fb83a','#cfe07a',rough=.6,feuille=.2)
        for i in range(70):boule((g.uniform(-3.2,3.2),g.uniform(-3.4,1.4),.035),(g.uniform(.03,.11),g.uniform(.03,.09),.006),f,(0,0,i),n=2)
        for i in range(26):fe_=feuille_seche((g.uniform(-3.2,3.2),g.uniform(-3.4,1.4),.05),g.uniform(0,6))
    if plein:
        # bouée flamant générique ? non : bouée donut + ballon, clients
        ro=mat('bouee','#ff5f8f','#ff7ba6',rough=.25,coat=.7);bl=mat('boueeb','#fff6ef',rough=.25,coat=.7);v=[];K=48
        for (cx,cy,c1) in((-.2,-1.3,ro),(1.9,.3,mat('boueej','#ffc23e',rough=.25,coat=.7))):
            for k in range(12):a0=k*2*pi/12;tube([(cx+.52*math.cos(a),cy+.52*math.sin(a),.12) for a in np.linspace(a0,a0+2*pi/12,8)],.19,c1 if k%2 else bl,16)
        boule((-2.1,-.4,.18),(.22,.22,.22),mat('ballon','#ffffff','#2f9fd0',rough=.3,onde=('BANDS',2.4,0)),n=4)
        from s_gens import baigneur
        baigneur((-.95,-.2,-.12),.35,'#2a1710','#ffcf3a',-1,1.25,verre_=False);baigneur((1.0,-.7,-.12),-.35,'#15100d',None,1,1.28,verre_=False,coupe='court',pk=peau('peau3','#8a5232','#9c6240'))
    if objets:objets()
    c=cam or ((-1.4,-12.2,3.5),(0,1.6,1.65),33);camera(*c);rendu(nom,exp)
def feuille_seche(p,a):
    v,f=ruban(.16,.045,6,.5,.4);return poser(maille('fs',v,f,mat('feuilles','#8a5a22','#c98a3a',rough=.7,feuille=.2),True,[.5]*len(v)),p,(0,0,a))
def etoile(r,k=.45):return [((r if i%2==0 else r*k)*math.sin(i*pi/5),(r if i%2==0 else r*k)*math.cos(i*pi/5)) for i in range(10)]
def bulles(P):
    or_=mat('oror','#ffbe3a','#ffd878',ech=2,rough=.22,metal=.85);bl=mat('jeton','#fffaf0',rough=.3,coat=.6);ro=mat('rougeb','#e0452f',rough=.2,coat=.9);bu=mat('bleub','#2a9fe0',rough=.08,coat=1,sss=.1)
    (x,y,z,s)=P[0];e=[tour([(.001,.10),(.80,.10),(.86,.15),(1,.15),(1.04,.10),(1.04,-.10),(1,-.15),(.001,-.15)],or_,(0,0,0),72,(pi/2,0,0)),texte('Rp',(0,-.12,0),1.05,mat('orf','#6b2f12',rough=.4),.05)];vide((x,y,z),(0,.0,.22),s,e)
    (x,y,z,s)=P[1];vide((x,y,z),(0,.15,-.2),s,[plaque([etoile(1.0,.5)],.26,or_ if 0 else ro,(0,0,0),b=.10)])
    (x,y,z,s)=P[2];pr=[(.001,1.35),(.06,1.2),(.22,.85),(.45,.45),(.62,.05),(.64,-.22),(.52,-.52),(.28,-.72),(.001,-.78)];vide((x,y,z),(0,-.12,0),s,[tour(pr,bu,(0,0,0),48),boule((-.22,-.50,-.12),(.10,.05,.18),mat('reflet','#ffffff',rough=.1,em=.8),(0,.3,0),n=3)])
def acc_villa(l=False):
    ob=lambda:(bulles([(0,-1.5,7.2,.98),(2.75,-1.5,6.5,.95),(-2.75,-1.5,6.35,.86)]),panneau((-2,-9,9),(0,.6,7),3,320,(1,.86,.74)))
    if l:mavilla('soir',True,False,lambda:(bulles([(0,-1.5,6.35,.72),(2.5,-1.5,5.9,.70),(-2.5,-1.5,5.85,.62)]),panneau((-2,-9,9),(0,.6,7),3,320,(1,.86,.74))),'acc-villa-l',(1600,900),((-1.2,-13.5,3.3),(0,1.6,3.0),30),.35)
    else:mavilla('soir',True,False,ob,'acc-villa-p',(1000,1400),((-1.2,-14.5,3.4),(0,1.6,2.9),30),.35)
def etiquette(p,s):
    cr=mat('carton','#fff3dc','#f7e4c2',ech=14,rough=.75,bump=.15,bech=60);te_=mat('bordt','#d9663a',rough=.35,coat=.5);P=[(-.95,-1.35),(.95,-1.35),(.95,.75),(.45,1.35),(-.45,1.35),(-.95,.75)];tr=[(.13*math.cos(a),1.02+.13*math.sin(a)) for a in np.linspace(0,2*pi,24,endpoint=False)]
    e=[plaque([P,tr],.10,cr,(0,0,0),b=.05),plaque([[(a*1.09,b*1.065) for a,b in P],[(a*.985,b*.985) for a,b in P][::-1]],.16,te_,(0,0,0),b=.03),tube([(.17*math.cos(a),-.09,1.02+.17*math.sin(a)) for a in np.linspace(0,2*pi,40)],.05,mat('laiton','#b98a3e',rough=.22,metal=1),10),texte('Rp',(0,-.10,.42),.72,mat('encre','#5a2f1c',rough=.5),.02),texte('?',(0,-.10,-.52),1.75,mat('rougeb','#e0452f',rough=.2,coat=.9),.06)]
    e.append(tube([(-.03,-.02,1.02),(-.35,-.15,1.75),(-.10,-.1,2.45),(.22,0,2.62),(.40,.05,2.2),(.20,.08,1.6),(.03,.02,1.05)],.035,mat('ficelle','#e9d9b8','#cdb588',ech=30,rough=.95),8));return vide(p,(-.04,.16,.12),s,e)
def acc_prix(l=False):
    ob=lambda:(etiquette((-.25,-6.2,3.45),1.22) if not l else etiquette((-.35,-6.2,3.0),1.0),)
    if l:mavilla('sec',False,False,ob,'acc-prix-l',(1600,900),((-1.2,-13.5,3.0),(0,1.6,2.5),30),.1)
    else:mavilla('sec',False,False,ob,'acc-prix-p',(1000,1400),((-1.2,-14.5,3.4),(0,1.6,2.9),30),.1)
def acc_vf(l=False):
    neuf(*((1600,900) if l else (1000,1400)),95);jour((-.55,-.65,.6),4.4,.75,.8,ech=2.0,seuil=.5,cb='#cfdde8');br=mat('briquec','#a8472a','#cf7447',ech=3,rough=.9,bump=1,bech=12);[candi((0,0,.55),8.2,s,br,.8) for s in(1,-1)];b=pierre('marche','#a29b8c','#cfc7b4')
    for i in range(3):boite((0,-1.2-.42*i,.45-.18*i),(3.3+.5*i,.95+.1*i,.18),b,.02)
    dal=mat('dalle2','#c9b592','#e6d6b6',ech=2.5,rough=.85,bump=.5,bech=18);[boite((0,-3.1-j*.95,-.0),(2.3,.86,.08),dal,.03) for j in range(10)];pelouse(-12,-1.3,-12,5,0,.10);pelouse(1.3,12,-12,5,0,.10);boite((0,-5,-.1),(4,14,.12),mat('terre','#6b4a34',rough=.9),0)
    cr=mat('carte','#fffaf0',rough=.4,coat=.5);R_=mat('rougeb','#e0452f',rough=.2,coat=.9);V_=mat('vertb','#2f9e4a',rough=.2,coat=.9);w=mat('blancb','#ffffff',rough=.25,coat=.6)
    def carte(p,s,ok):
        q=[(sx*(.80)+.2*math.cos(a),sy*(1.12)+.2*math.sin(a)) for sx,sy,a0 in((1,1,0),(-1,1,pi/2),(-1,-1,pi),(1,-1,1.5*pi)) for a in np.linspace(a0,a0+pi/2,7)];e=[plaque([q],.14,cr,(0,0,0),b=.05),tour([(.001,.09),(.60,.09),(.68,.04),(.68,-.02)],V_ if ok else R_,(0,-.10,0),56,(pi/2,0,0))]
        e+= [tube([(-.30,-.22,.0),(-.08,-.22,-.24),(.34,-.22,.28)],.085,w,12)] if ok else [tube([(-.25,-.22,-.25),(.25,-.22,.25)],.085,w,12),tube([(-.25,-.22,.25),(.25,-.22,-.25)],.085,w,12)]
        e.append(tube([(-.6,0,1.35),(-.3,.1,2.2),(0,.3,2.6),(.3,.1,2.2),(.6,0,1.35)],.03,mat('ficelle','#e9d9b8','#cdb588',ech=30,rough=.95),8));return vide(p,(0,.13 if ok else -.13,0),s,e)
    carte((-2.25,-1.9,4.15),1.0,False);carte((2.25,-1.9,4.15),1.0,True)
    for sx in(-1,1):
        boite((sx*8.0,.3,1.4),(7.5,.5,1.9),br,.04);boite((sx*8.0,.3,2.45),(7.7,.7,.22),b,.03);massif([(sx*(2.6+.6*i),-1.8-.35*(i%3)) for i in range(13)],5+sx,1.0);ombrelle_((sx*5.2,-2.2,0),.8,3.4)
        for i in range(5):bougain((sx*(2.3+1.5*i),-2.9-.3*(i%2),.42),(.42,.36,.3),300,i,*(('#c4137e','#ff62bd') if i%2 else ('#e8a21a','#ffe07a')))
    for x,y,h,d in((-6.3,3,8.2,.4),(6.4,3.4,8.6,2.8),(-9,5.5,8,.2),(9.5,6,8.4,3),(-12.5,5,8.6,.2),(12.8,5.5,8,3)):palmier((x,y,0),h,.08,d)
    mer(30,900,500,-.2,'#0f7fa8','#38bcc4',.4,.35,60);jungle(20,-30,30,3.6,2.4,0,2,.3);boite((0,14,-.1),(80,34,.1),mat('solv','#3f7a24','#5d9a2e',ech=.3,rough=1),0);montagnes(260,60,-220,220,'#93b7c8',3,0,pic=[(.49,.85,.16)])
    camera(*(((-.5,-15.5,2.2),(0,0,3.9),30) if l else ((-.5,-16.5,2.2),(0,0,4.0),33)));rendu('acc-vf-'+('l' if l else 'p'),.05)
from s_vie import ombrelle as ombrelle_
def acc_bali(l=False):
    neuf(*((1600,900) if l else (1000,1400)),95);ciel([(0,'#ffd08a'),(.08,'#ffa868'),(.24,'#f0767c'),(.48,'#a3609f'),(1,'#4a4a94')],((-.35,1,.10),'#ffcf7a',1.1,70),.95,.8,cn='#ffae98',cb='#9a5a90',ech=2.2,seuil=.5);soleil((-.45,.9,.30),3.6,(1,.66,.38),.03);soleil((-.35,-.8,.6),1.5,(1,.84,.72),.4);panneau((-3,-9,5),(0,0,2.5),5,430,(1,.86,.76))
    boule((-46,220,20),(9,9,9),mat('disque','#ffe9a8',em=7),n=4);M_=mer(1.5,900,500,-.4,'#2f7a9a','#52c4c0',.5,.5,30,0,.10)
    [vague(y,h,L,i,60,-.42,M_.data.materials[0]) for i,(y,h,L) in enumerate([(9,.7,1.5),(17,1.3,2.1),(30,1.4,2.5)])];xs=np.linspace(-26,2,300);[ecume(np.stack([xs,y0+a*np.sin(xs*.45+y0)+.2*np.sin(xs*1.7)],1),(w,w*.6),-.37,2.0,dens=.44) for y0,a,w in((1.7,.4,.55),(3.4,.35,.45))]
    # à droite : rizières en gradins qui descendent vers la mer
    g=np.random.default_rng(2);H=lambda x,y:(x-.6-.10*y)*.42+.9*math.sin(y*.16+.4)+.35*math.sin(y*.33+x*.3)
    ec=.42;nx,ny=260,260;X,Y=np.meshgrid(np.linspace(-3,26,nx),np.linspace(-5,34,ny));Z=np.vectorize(H)(X,Y)/ec;fl=np.floor(Z);fr=Z-fl;st=np.clip((fr-.80)/.2,0,1);Zq=np.maximum((fl+st*st*(3-2*st))*ec+np.where(fr<.09,.11,0),-1.0);v=np.stack([X,Y,Zq],-1).reshape(-1,3);f=[(j*nx+i,j*nx+i+1,(j+1)*nx+i+1,(j+1)*nx+i) for j in range(ny-1) for i in range(nx-1)];poser(maille('terr',v,f,mat('talus','#4e7a22','#7c9f36',ech=1.2,rough=.9,bump=.8,bech=6),True))
    tv=[];tf=[];att=[]
    for i in range(16):q,k=ruban(.36*g.uniform(.7,1.1),.011,4,g.uniform(.4,1.2),.4,lambda t:1-t**2);M=rot(0,0,g.uniform(0,6.28))@rot(g.uniform(1.0,1.5),0,0);b=len(tv);tv+=(np.asarray(q)@M.T).tolist();tf+=[[a+b for a in w] for w in k];att+=[g.uniform(.2,1)]*len(q)
    tuf=maille('riz',tv,tf,vert('riz'),True,att);y=-4.6
    while y<30:
        pas=.20+max(0,y)*.013;x=-2.5
        while x<13+y*.5:
            px,py=x+g.uniform(-.3,.3)*pas,y+g.uniform(-.3,.3)*pas;z=H(px,py)/ec;k=math.floor(z);a=z-k
            if .11<a<.78 and k*ec>-.02:poser(tuf,(px,py,k*ec),(0,0,g.uniform(0,6.28)),g.uniform(.8,1.15)*(1+max(0,y)*.025))
            x+=pas
        y+=pas
    for x,y,h,d in((6.2,7,7,.3),(8.4,11,7.5,2.6),(4.9,17,7,.5),(11,9,7,.2),(7.6,22,7.5,2)):palmier((x,y,max(0,math.floor(H(x,y)/ec)*ec)),h,.10,d)
    jungle(33,9,40,6,2.4,3,3,.4)
    # plage de sable à gauche au premier plan
    n=160;X,Y=np.meshgrid(np.linspace(-26,4,n),np.linspace(-9,3,70));Z=-(Y+1.5)*.10-.12+.012*np.sin(X*2.1+Y*3);v=np.stack([X,Y,Z],-1).reshape(-1,3);poser(maille('sable',v,[(j*n+i,j*n+i+1,(j+1)*n+i+1,(j+1)*n+i) for j in range(69) for i in range(n-1)],mat('sable','#c99a6c','#f0cc98',ech=3,rough=.8,bump=.6,bech=40),True))
    surfeur((-1.9 if not l else -3.6,.8,-.36),'#d8442f','#fff1d8',.32,1.0,-1 if 0 else 1)
    # poteau et trois flèches
    te=bois('poteau','#7a4a28','#b57d48',.6);tube([(.05,-2.2,-.3),(.03,-2.2,2.2),(.0,-2.2,4.75)],[.15,.135,.12],te,16);boule((0,-2.2,4.9),(.17,.17,.17),mat('or','#d9a336',rough=.3,metal=.9),n=4)
    def fleche(z,s,c,ic,rz,ry):
        m=mat('fl'+c,c,rough=.35,coat=.6);bl=mat('blancb','#fff6e6',rough=.35,coat=.5);P=[(s*-1.0,-.36),(s*.95,-.36),(s*1.45,0),(s*.95,.36),(s*-1.0,.36)];P=P if s>0 else P[::-1];e=[plaque([P],.10,m,(0,-.02,0),b=.03),plaque([[(a*1.045,b*1.12) for a,b in P]],.07,bl,(0,.03,0),b=.03)];o=(s*.02,-.12)
        if ic=='surf':q=[(.62*math.cos(a),.15*math.copysign(abs(math.sin(a))**1.25,math.sin(a))) for a in np.linspace(0,2*pi,50,endpoint=False)];e+=[plaque([q],.05,bl,(o[0],o[1],0),b=.02),boite((o[0],o[1]-.05,0),(1.12,.02,.025),mat('rougeb','#e0452f',rough=.2,coat=.9),.004)]
        if ic=='riz':
            j=mat('grainr','#ffe07a','#f4bd3a',ech=9,rough=.4)
            for a in(-.55,0,.55):
                e.append(tube([(o[0],o[1],-.27),(o[0]+.18*math.sin(a),o[1],.0),(o[0]+.40*math.sin(a),o[1],.24)],.018,j,8))
                for k in range(5):
                    for q in(-1,1):t=.35+.14*k;e.append(boule((o[0]+(.05+.38*t)*math.sin(a)+q*.045,o[1]-.02,-.25+.52*t),(.032,.032,.058),j,(0,a+q*.5,0),n=2))
        if ic=='cafe':e+=[tour([(.001,-.17),(.15,-.17),(.21,.0),(.23,.12),(.20,.12),(.001,.10)],bl,(o[0]-.03,o[1]-.04,-.02),40),tube([(o[0]+.18+.12*math.sin(t),o[1]-.04,.0-.10*math.cos(t)) for t in np.linspace(0,pi,12)],.028,bl,10)]+[tube([(o[0]-.10+.12*k+.025*math.sin(t*6),o[1],.13+.15*t) for t in np.linspace(0,1,10)],.014,bl,6) for k in range(2)]
        vide((s*.12,-2.38,z),(0,ry,rz),1.0,e)
    fleche(4.05,-1,'#1f7f9c','surf',.06,.05);fleche(3.15,1,'#2f8a44','riz',-.05,.04);fleche(2.25,-1,'#d9543a','cafe',.04,-.04)
    massif([(.9+.4*i,-3.0-.25*(i%2)) for i in range(5)],4,.55);massif([(-.5-.3*i,-2.0) for i in range(2)],8,.4)
    camera(*(((-1.0,-11.5,3.0),(.0,2,2.75),30) if l else ((-.9,-12.2,3.0),(.0,2,2.55),33)));rendu('acc-bali-'+('l' if l else 'p'),.2)
E={'sec':lambda:mavilla('sec',nom='mv-sec'),'secp':lambda:mavilla('sec',True,nom='mv-secp'),'gris':lambda:mavilla('gris',nom='mv-gris',exp=.0),'grisp':lambda:mavilla('gris',True,nom='mv-grisp',exp=.0),'verte':lambda:mavilla('sec',False,True,nom='mv-verte')}
if __name__=='__main__':
    for a in sys.argv[1:]:
        if a in E:E[a]()
        else:n,k=a.rsplit('-',1);globals()[n](k=='l')
