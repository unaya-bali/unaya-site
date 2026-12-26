from lib import *
def fruits():
    global fraise,myrt,ban,mangue,menthe
def blueberry(p,s=.1,seed=0):
    m=mat('myrtille','#1d2450','#4c5a94',ech=3,rough=.45,bump=.05);o=boule(p,(s,s,s*.92),m,(seed%3*.4-.4,seed%5*.3-.6,seed),n=4);tour([(.034,.0),(.05,.018),(.042,.02),(.02,.0),(.001,-.006)],mat('mycol','#141a3a',rough=.7),(p[0]+.03*math.sin(seed),p[1]-.02,p[2]+s*.88),10,(.25*math.sin(seed),.2,0),s/.1)
def fraise(p,r=(0,0,0),s=.13):
    m=mat('fraise','#b80f16','#e8352a',ech=2,rough=.25,coat=.5,sss=.2);k=('fraise',)
    # moitié : coupe
    n=26;v=[(0,0,0)];f=[]
    pr=[(.62*math.sin(pi*t)**.75*(1.15-.55*t),1-2*t) for t in np.linspace(0,1,13)]
    e=vide(p,r,s);o=tour([(a,b) for a,b in pr],m,(0,0,0),32);o.parent=e;o.scale=(1.15,.62,1.05)
    q=boule((0,-.06,.05),(.52,.605,.78),mat('fraiseint','#ee3a34','#ff9a86',ech=3,rough=.25,sss=.3),n=3);q.parent=e
    g=np.random.default_rng(3)
    for i in range(26):
        a=g.uniform(0,2*pi);t=g.uniform(.15,.8);R0=.62*math.sin(pi*t)**.75*(1.15-.55*t);b=boule((1.15*R0*math.cos(a)*1.01,.62*R0*math.sin(a)*1.02,(1-2*t)*1.05),(.03,.03,.05),mat('graine','#f2c14e',rough=.4),n=2);b.parent=e
def tranche(p,r,m1,m2,s=.12,ep=.035):  # rondelle de banane
    e=vide(p,r,s);a=tour([(.001,ep/s/2),(.9,ep/s/2),(1,ep/s/3),(1,-ep/s/3),(.9,-ep/s/2),(.001,-ep/s/2)],m1,(0,0,0),28);b=tour([(.001,ep/s/2+.012),(.42,ep/s/2+.008),(.52,ep/s/2)],m2,(0,0,0),20);a.parent=b.parent=e
    for i in range(6):c=boule((.28*math.cos(i*1.05),.28*math.sin(i*1.05),ep/s/2+.02),(.07,.035,.02),mat('grainb','#6b5230',rough=.6),(0,0,i*1.05),n=2);c.parent=e
def feuille(p,r,L=.3,W=.09,m=None):
    v,f=ruban(L,W,12,.7,.35,lambda t:math.sin(pi*(.04+.94*t))**.75*(1+.09*(int(t*24)%2)),.12);return poser(maille('fe',v,f,m or mat('menthe','#2f8a2c','#6cc24a',rough=.4,feuille=.25),True,[.3+.4*(i%5==2) for i in range(len(v))]),p,r)
def table(c1='#8a5a34',c2='#c6925c',n=5,larg=.55,z=0):
    for i in range(-n,n+1):boite((0,i*larg,z-.06),(9,larg*.985,.12),bois('tab',c1,c2,.42),.012)
def bowl():
    neuf(1200,900,96);ciel([(0,'#fff0d8'),(1,'#cfe6ee')],None,.45);soleil((-.7,.55,.75),3.6,(1,.88,.70),.05);panneau((2.5,-2,3),(0,0,0),2.5,40,(1,.96,.9));table()
    coc=mat('coco','#3f2a1c','#7b5638',ech=9,rough=.45,bump=.5,bech=30,coat=.25)
    tour([(.001,.02),(.5,.02),(.85,.16),(1.12,.42),(1.22,.68),(1.205,.70),(1.18,.68),(1.08,.44),(.8,.2),(.001,.1)],coc,(0,0,0),96)
    sm=mat('smoothie','#18a5b8','#4fd2d2',ech=2.2,rough=.28,bump=.12,bech=5,sss=.2,coat=.3);o=tour([(.001,.60),(.6,.605),(1.0,.60),(1.15,.585)],sm,(0,0,0),96)
    z=.61
    # coeur de crème de coco
    H=[];
    for t in np.linspace(0,2*pi,70):H.append((.020*16*math.sin(t)**3*.95,.52+.020*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))*.95,z+.012))
    tube(H,[.028+.006*math.sin(i*.9) for i in range(70)],mat('creme','#fffaf0',rough=.4,sss=.3),10)
    g=np.random.default_rng(1)
    for i in range(11):
        a=pi*(1.03-.106*i*.94);blueberry((1.0*math.cos(a)*.93,.03+.17*math.sin(a)+.0*i+(.09 if i%2 else 0),z+.06),.093,i)
    for i,(x,y,a) in enumerate([(-.62,-.02,.5),(-.42,-.05,.2),(.42,-.05,-.2),(.62,-.02,-.5),(-.27,-.09,.1),(.27,-.09,-.1)]):fraise((x,y,z+.07),(-1.05,0,a+pi*0),.135)
    mg=mat('mangue','#f08a0c','#ffc02e',ech=2.4,rough=.25,sss=.35,coat=.4)
    for i in range(9):
        a=(i-4)*.155;L=.60;P=[(math.sin(a)*(.02+L*t)*1.0,-.16-math.cos(a)*(.02+L*t),z+.05+.05*math.sin(pi*t)+.012*(4-abs(i-4))) for t in np.linspace(0,1,14)];o=tube(P,[.012+.052*math.sin(pi*(.08+.86*t))**.6 for t in np.linspace(0,1,14)],mg,14)
    b1=mat('banane1','#f6e3ae','#fff3cf',ech=6,rough=.35,sss=.3);b2=mat('banane2','#ead08c','#f7e2ab',ech=14,rough=.4,sss=.3)
    for i in range(15):
        a=pi*(1.10+.8*i/14);tranche((.98*math.cos(a),.98*math.sin(a)*.96+.02,z+.05+.012*(i%2)),(.34*math.sin(a),-.34*math.cos(a),i),b1,b2,.125)
    for i in range(150):
        a=g.uniform(1.25,2.0);r=g.uniform(.82,1.08);boule((r*math.cos(a),r*math.sin(a),z+.02),(.022,.03,.018),mat('granola','#a86a2c','#e0ac62',ech=5,rough=.7),(i,i*2,0),n=2)
    for i in range(130):
        r=.55*g.random()**.5;a=g.uniform(0,6.28);x,y=r*math.cos(a)*.9,.36+r*math.sin(a)*.5
        boule((x,y,z+.005),(.009,.012,.006),mat('chia','#2a2320',rough=.4),(0,0,i),n=1)
    for a,L in((0,.34),(1.6,.30),(-1.6,.30),(3.1,.24),(.8,.24),(-.8,.24)):feuille((0,-.08,z+.13),(.35,0,a),L,L*.32)
    # cuillère en bois, fleur, serviette, feuille
    c=bois('cuil','#a8743f','#d9a868');tube([(1.45,-1.35,.05),(1.52,-.6,.05),(1.58,.1,.055)],[.045,.034,.05],c,12);boule((1.62,.38,.06),(.17,.27,.05),c,(0,0,-.1));
    li=tissu('lin','#efe4cf','#dccdb2');
    for k,(x,y,a) in enumerate([(-1.75,1.15,.4),(1.55,1.25,-.2)]):fleur((x,y,.05),.34,a)
    fleur((-1.75,-1.15,.05),.32,2)
    camera((0,-2.05,3.62),(0,-.02,.42),45,flou=5.6,dist=3.9);rendu('bowl',.1)
def fleur(p,s=.3,a=0,c=('#fff6e6','#ffd23f'),r=(0,0,0)):  # frangipanier
    k=('fleur',c)
    if k not in MEM:
        m=bpy.data.materials.new('petale');m.use_nodes=True;g=N(m.node_tree);q=[x for x in g.n if x.type=='BSDF_PRINCIPLED'][0];at=g('ShaderNodeAttribute',attribute_name='v');g.k(ramp(g,at.outputs['Fac'],[(0,c[1]),(.45,c[0])]),q.inputs['Base Color']);inp(q,'Roughness',.45);inp(q,'Subsurface Weight',.3);inp(q,'Subsurface Scale',.05)
        v=[];f=[];att=[]
        for i in range(5):
            tv,tf=ruban(1,.36,12,-.35,.35,lambda t:math.sin(pi*(.06+.86*t**1.15))**.7);M=rot(0,0,i*2*pi/5)@rot(.25,.28,0);b=len(v);v+=(np.asarray(tv)@M.T).tolist();f+=[[x+b for x in w] for w in tf];att+=[(j//5)/12 for j in range(len(tv))]
        MEM[k]=maille('fleur',v,f,m,True,att)
    return poser(MEM[k],p,(r[0],r[1],a),s)
def grains(cx,cy,z,rx,ry,h,n,m,s=(.017,.017,.05),seed=0,pic=1.4):
    g=np.random.default_rng(seed);k=('grain',s)
    if k not in MEM:o=boule((0,0,0),s,m,n=2);MEM[k]=([tuple(v.co) for v in o.data.vertices],[tuple(q.vertices) for q in o.data.polygons]);bpy.data.objects.remove(o)
    v0,f0=MEM[k];T=[];att=[]
    for i in range(n):
        a=g.uniform(0,2*pi);q=g.random()**.5;x=cx+rx*q*math.cos(a);y=cy+ry*q*math.sin(a);zz=z+h*(1-q**pic*1.0)*g.uniform(.86,1.02);T.append((rot(g.uniform(0,3),g.uniform(-.5,.5)+1.4,g.uniform(0,6))@np.diag(s),np.array([x,y,zz])));att+=[g.random()]*len(v0)
    v,f=lot(v0,f0,T);poser(maille('gr',v,f,m,True,att));boule((cx,cy,z),(rx*.94,ry*.94,h*.93),m,n=4)
def nasi():
    neuf(1200,900,96);ciel([(0,'#ffe9cc'),(1,'#d8e4ea')],None,.42);soleil((-.65,.5,.7),3.9,(1,.86,.66),.04);panneau((2.5,-2.4,2.6),(0,0,0),2.5,45,(1,.95,.88));table('#5a3822','#99683f')
    ass=mat('assiette','#efe6d8','#ded0bb',ech=26,rough=.28,coat=.5);tour([(.001,.03),(.75,.03),(1.0,.08),(1.32,.17),(1.35,.185),(1.32,.195),(1.0,.115),(.75,.07),(.001,.07)],ass,(0,0,0),96)
    poser(touffe('banane',5,1,2.9,.62),(-2.0,-.35,.02),(-.70,0,-1.3));
    riz=mat('rizb','#fffdf6','#f3ecdd',rough=.4,feuille=.05,sss=0);grains(.42,.26,.10,.52,.50,.46,5200,riz,seed=1,pic=2.2)
    ec=mat('echal','#b0641c','#e8a040',rough=.4,feuille=.15);g=np.random.default_rng(4)
    for i in range(42):
        a=g.uniform(0,6.28);x,y=g.normal(0,.17),g.normal(0,.16);r=g.uniform(.03,.065);h=.11+.47*(1-min(1,(x*x+y*y)**.5/.52)**2.2)+g.uniform(0,.035);tube([(.42+x+r*math.cos(t+a),.26+y+r*math.sin(t+a)*.8,h+.012*math.sin(2*t+a)) for t in np.linspace(0,g.uniform(3,5.8),18)],.0075,ec,6)
    # poulet sambal
    sam=mat('sambal','#8f1407','#e2491c',ech=5,rough=.18,coat=.6,bump=.7,bech=12)
    for i in range(20):
        a=g.uniform(0,6.28);q=g.random()**.6*.36;L=g.uniform(.10,.2);boule((-.55+q*math.cos(a),-.03+q*1.15*math.sin(a),.17+.17*(1-q/.4)+g.uniform(0,.05)),(L,L*.62,L*.5),mat('poulet','#a83a12','#eb8a3a',ech=7,rough=.25,coat=.6,bump=.8,bech=10),(g.uniform(-.5,.5),g.uniform(-.5,.5),g.uniform(0,6)),.05,.12)
    for i in range(110):
        a=g.uniform(0,6.28);q=g.random()**.5*.46;boule((-.55+q*math.cos(a),-.03+q*1.1*math.sin(a),.13+.24*(1-q/.5)+g.uniform(0,.05)),(g.uniform(.018,.05),g.uniform(.015,.03),.014),sam,(g.uniform(-.6,.6),g.uniform(-.6,.6),i),n=3)
    pim=mat('piment','#d3120f','#ff4a22',ech=3,rough=.15,coat=.8)
    for i in range(13):
        a=g.uniform(0,6.28);q=g.uniform(.05,.36);o=tour([(.030,.012),(.045,.012),(.047,-.012),(.030,-.012),(.030,.012)],pim,(-.55+q*math.cos(a),-.03+q*math.sin(a),.40-.32*q+.03),16,(g.uniform(-.7,.7),g.uniform(-.7,.7),0))
    # œufs durs coupés
    bl=mat('blanc','#fffdf8',rough=.25,sss=.3,coat=.3);ja=mat('jaune','#f59a0a','#ffc22e',ech=7,rough=.4,sss=.3)
    for x,y,a in((-.62,.74,.45),(-.12,.98,.1)):
        e=vide((x,y,.24),(.35,0,a));o=boule((0,0,0),(.235,.31,.15),bl,n=4);o.parent=e;j=boule((0,-.02,.085),(.13,.13,.085),ja,n=4);j.parent=e
    # concombre
    c1=mat('conco','#d8efb0','#eef9d2',ech=8,rough=.2,sss=.4,coat=.4);pe=mat('peau','#2f7a2b','#4e9e3a',ech=12,rough=.3)
    for i in range(6):
        a=-.15+i*.30;x,y=.28+.62*math.sin(a*.9+.2),-.38-.45*math.cos(a)+.08;e=vide((x,y,.15+.022*i),(.28,.10,i));p=[tour([(.001,.02),(.185,.02),(.185,-.02),(.001,-.02)],c1,(0,0,0),40),tour([(.183,.021),(.20,.016),(.20,-.016),(.183,-.021)],pe,(0,0,0),40)]
        for k in range(8):p.append(boule((.10*math.cos(k*.785),.10*math.sin(k*.785),.02),(.026,.011,.006),mat('gconc','#f7f6d6',rough=.3),(0,0,k*.785),n=2))
        for q in p:q.parent=e
    # cacahuètes, bol de sambal, citron vert
    for i in range(16):a=g.uniform(0,6.28);boule((-.10+g.normal(0,.1),-.55+g.normal(0,.08),.12+.012*i%.05),(.05,.035,.032),mat('cacah','#b5702c','#dca35a',ech=6,rough=.5),(0,0,a),n=3)
    tour([(.001,.02),(.2,.02),(.36,.14),(.42,.30),(.40,.31),(.33,.16),(.001,.10)],mat('bolbleu','#2b6f86','#4f9fb0',ech=12,rough=.2,coat=.7),(-1.42,1.02,0),64);boule((-1.42,1.02,.20),(.36,.36,.07),sam,(0,0,0),.03,.1)
    for x,y,a in((1.42,.95,.3),(1.62,.62,1.2)):e=vide((x,y,.09),(1.2,0,a));o=boule((0,0,0),(.17,.17,.15),mat('citv','#3f9a1f','#77c23a',ech=20,rough=.35,bump=.3,bech=60),n=4);t=tour([(.001,.0),(.165,.0)],mat('citi','#c9e36a','#eaf6b0',ech=14,rough=.2,sss=.3),(0,0,.152),24);o.parent=t.parent=e
    fleur((-1.72,-.62,.12),.3,.5)
    camera((0,-2.45,3.1),(-.02,.06,.12),44,flou=6.3,dist=3.75);rendu('nasi',.05)
def verre(p,pr,s=1,n=48):
    m=verre_fin();return tour(pr,m,p,n,s=s)
def eau():
    S=neuf(1000,1400,110);S.cycles.max_bounces=12;S.cycles.transmission_bounces=12;S.cycles.transparent_max_bounces=16
    ciel([(0,'#fff1dc'),(1,'#d9e6ea')],None,.95);soleil((-.8,-.15,.62),4.6,(1,.86,.66),.05);table('#9a6a40','#d3a470',5,.5)
    panneau((2.5,-3,3.2),(0,0,.5),2.5,60,(1,.95,.88));boite((0,2.6,2),(12,.1,8),mat('mur','#f3e6cf','#e8d6b8',ech=1.5,rough=.9,bump=.3,bech=12),0);lanterne((1.2,2.1,4.1),.42,.75,1.0)
    # fenêtre-jardin floue à gauche
    for i in range(7):poser(touffe('banane',i,9,2.1,.24),(-2.7+.42*i,2.35-.1*(i%2),-.3),(0,0,i*1.3),1.0) if i<3 else None
    # carafe (paroi double) + eau + citron + menthe
    P=[(.001,.03),(.40,.03),(.43,.08),(.43,1.05),(.36,1.32),(.22,1.55),(.21,1.72),(.27,1.86),(.245,1.86),(.185,1.72),(.195,1.55),(.33,1.31),(.395,1.04),(.395,.10),(.001,.08)];C=(-.42,.35,0);verre(C,P)
    ea=verre_fin('eaucar','#e0f6f7');tour([(.001,.085),(.390,.105),(.390,1.02),(.350,1.20),(.001,1.20)],ea,C,48)
    ci=mat('citron','#ffd52e','#fff0a0',ech=9,rough=.3,sss=.3);cp=mat('citpeau','#f7b90c',rough=.4)
    for x,y,z,a,b in((-.18,-.20,1.05,1.3,.3),(.10,-.25,.92,1.5,-.4),(.0,-.1,1.13,.3,.2),(-.05,-.27,.62,1.4,.1)):
        e=vide((C[0]+x,C[1]+y,z),(a,b,0));q=[tour([(.001,.012),(.12,.012),(.12,-.012),(.001,-.012)],ci,(0,0,0),30),tour([(.118,.014),(.137,.012),(.137,-.012),(.118,-.014)],cp,(0,0,0),30)]
        for k in range(8):q.append(boite((.06*math.cos(k*.785),.06*math.sin(k*.785),.013),(.11,.007,.004),mat('blc','#fffbe8',rough=.5),0,(0,0,k*.785)))
        for o in q:o.parent=e
    for i in range(6):feuille((C[0]+.04*math.cos(i),C[1]-.05+.05*math.sin(i),1.15),(.7+.2*(i%2),0,i*1.05),.24,.075)
    ice=verre_fin('glace','#e2f6f8')
    for i,(x,y,z) in enumerate([(-.15,.05,1.12),(.18,-.02,1.1),(.05,.2,1.13)]):boite((C[0]+x,C[1]+y,z),(.17,.17,.15),ice,.03,(i*.4,.3,i))
    # verre d'eau rempli sous un robinet ? non : verre + gobelet
    G=[(.001,.02),(.22,.02),(.235,.05),(.27,.62),(.255,.62),(.215,.09),(.001,.08)];
    for c,h in(((.62,-.38,0),.45),):verre(c,G);tour([(.001,.085),(.213,.095),(.213+.042*(h-.09)/.53,h),(.001,h)],ea,c,48);feuille((c[0],c[1],h),(.4,0,1),.2,.06);e=vide((c[0]+.10,c[1]-.06,h-.07),(1.35,.2,0));q=tour([(.001,.012),(.12,.012),(.137,.0),(.12,-.012),(.001,-.012)],ci,(0,0,0),30);q.parent=e
    # set tressé, assiette, serviette
    na=mat('natte','#b48b52','#e6c88f',rough=.8,onde=('RINGS',9,.4),bump=.6,bech=60);tour([(.001,.02),(1.0,.022),(1.03,.01),(1.03,0)],na,(-.42,-1.15,0),96)
    for i in range(60):a=i*2*pi/60;tube([(-.42+1.0*math.cos(a),-1.15+1.0*math.sin(a),.015),(-.42+1.10*math.cos(a+.03),-1.15+1.10*math.sin(a+.03),.008)],.010,na,5)
    ass=mat('assiette','#f6efe3','#e6dac6',ech=30,rough=.28,coat=.5);tour([(.001,.03),(.45,.03),(.62,.06),(.80,.13),(.815,.145),(.79,.15),(.6,.085),(.45,.06),(.001,.06)],ass,(-.42,-1.15,.01),96);tour([(.001,.03),(.28,.03),(.45,.08),(.55,.15),(.535,.16),(.43,.10),(.28,.055),(.001,.055)],ass,(-.42,-1.15,.05),96)
    fleur((-.40,-1.15,.17),.27,.4);fleur((1.25,-1.15,.06),.24,1.4);fleur((1.42,-.88,.06),.18,.2)
    camera((.12,-4.6,2.15),(-.02,.05,.62),44,flou=5.6,dist=4.6);rendu('eau',.3)
if __name__=='__main__':
    for a in sys.argv[1:]:globals()[a]()
