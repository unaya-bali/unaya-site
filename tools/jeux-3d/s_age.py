# « Votre villa dans 5 ans » : la même villa, même caméra, même lumière. python3 s_age.py n0 n1 n2 n3 n4 n5 c5
import sys
from s_acc import *
A={ #   mousse murs, paille (couleurs), eau, herbe h, deck, plantes, niveau
'n0':dict(mu=0,pa=('#8d6f42','#d9bd84'),h=.08,he=None,dk=('#8b6b4f','#bf9d78'),pl=1.0),
'c5':dict(mu=0,pa=('#7f6845','#cdb486'),h=.09,he=None,dk=('#82654c','#b69674'),pl=1.28),
'n1':dict(mu=.22,pa=('#83683f','#cbb07c'),h=.24,he=('#3f8424','#a3c44a'),dk=('#7d6855','#ab9479'),pl=1.2),
'n2':dict(mu=.52,pa=('#75603f','#b49c72'),h=.36,he=('#437f26','#a8b94a'),dk=('#74675a','#9c8d7b'),pl=1.4),
'n3':dict(mu=.70,pa=('#64553c','#96845f'),h=.50,he=('#457628','#aab050'),dk=('#6b635a','#8f867a'),pl=1.65),
'n4':dict(mu=.80,pa=('#544a37','#7e7154'),h=.62,he=('#476f2a','#aba753'),dk=('#615c55','#827c72'),pl=1.9),
'n5':dict(mu=1.0,pa=('#433d2f','#675e48'),h=.80,he=('#456a2a','#a89c52'),dk=('#55524c','#737068'),pl=2.3)}
def enduit_vieux(k):  # crépi clair + moisissure en coulures, plus forte en bas et sous le toit
    nom='envieux%g'%k
    if nom in MATS:return MATS[nom]
    m=mat(nom,'#efe5d3','#f8f1e4',ech=2.5,rough=.92,bump=.25+.5*k,bech=16);g=N(m.node_tree);p=[x for x in g.n if x.type=='BSDF_PRINCIPLED'][0];b=p.inputs['Base Color'].links[0].from_socket
    ge=g('ShaderNodeNewGeometry');mp=g('ShaderNodeMapping');mp.inputs['Scale'].default_value=(2.6,2.6,.55);g.k(ge.outputs['Position'],mp.inputs[0]);n=g('ShaderNodeTexNoise');n.inputs['Scale'].default_value=1.5;n.inputs['Detail'].default_value=10;n.inputs['Roughness'].default_value=.68;g.k(mp.outputs[0],n.inputs['Vector'])
    sp=g('ShaderNodeSeparateXYZ');g.k(ge.outputs['Position'],sp.inputs[0]);r=ramp(g,None,[(0,'#ffffff'),(.22,'#6a6a6a'),(.6,'#303030'),(.86,'#5a5a5a'),(1,'#cccccc')]);mr=g('ShaderNodeMapRange');mr.inputs[1].default_value=.1;mr.inputs[2].default_value=3.3;g.k(sp.outputs[2],mr.inputs[0]);rn=r.node;g.k(mr.outputs[0],rn.inputs[0])
    ad=g('ShaderNodeMath',operation='MULTIPLY_ADD');g.k(r,ad.inputs[0]);ad.inputs[1].default_value=.42;g.k(n.outputs[0],ad.inputs[2]);se=.70-.27*k;mk=ramp(g,ad.outputs[0],[(max(0,se-.06),'#000000'),(min(1,se+.16),'#ffffff')])
    mu=g('ShaderNodeMath',operation='MULTIPLY');g.k(mk,mu.inputs[0]);mu.inputs[1].default_value=.72+.2*k;n2=g('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=3;co=ramp(g,n2.outputs[0],[(.35,'#2c2f20'),(.65,'#575538')]);x=g('ShaderNodeMixRGB');g.k(mu.outputs[0],x.inputs[0]);g.k(b,x.inputs[1]);g.k(co,x.inputs[2])
    y=g('ShaderNodeMixRGB',blend_type='MULTIPLY');y.inputs[0].default_value=k*.55;g.k(x.outputs[0],y.inputs[1]);y.inputs[2].default_value=hx('#c9bfa6');g.k(y.outputs[0],p.inputs['Base Color']);return m
def eau_verte(k):  # k 0..1 : trouble → marécage
    c={1:('#3f8f86','#7fbf9a'),2:('#3f7a3a','#7fa544'),3:('#4c6d22','#86a035'),4:('#46601c','#7d8f2e'),5:('#39481a','#65702a')}[k];return mat('ev%d'%k,*c,ech=1.1,rough=.10+.03*k,bump=.12,bech=3)
def tas_herbe(P,h,c,seed):
    g=np.random.default_rng(seed);m=mat('mauvaise%s'%c[0],*c,rough=.6,feuille=.3)
    for i,(x,y,z) in enumerate(P):poser(gazon(20+i%4,170,h*g.uniform(.6,1.3),m,.34),(x,y,z),(0,0,g.uniform(0,6)))
def age(e,dims=(1400,1400),cam=None,nom=None):
    a=A[e];i=0 if e in('n0','c5') else int(e[1]);k=a['mu'];neuf(*dims,95);S=S_();te=bois() if i<2 else bois('teck','#6d5641' if i<4 else '#5a4d40','#94795c' if i<4 else '#7a6b59',.7)
    jour((-.55,-.6,.62),4.4,.7,.8,ech=2.2,seuil=.5);en=enduit_vieux(k) if k else BL()
    mat('paille',*a['pa'],rough=.85,feuille=.12);he=mat('herbev',*a['he'],rough=.6,feuille=.3) if a['he'] else None;g=np.random.default_rng(11)
    fd=carrelage('fmv',*(('#1aa0ad','#45c3c4','#b4e8e2') if not i else ('#4c6a1c','#5f7f26','#3a5214')),.24,.007,caus=.0 if i else .5);ea=eau_verte(i) if i else eau_mat('eaumv','#aeeceb',.3,2.0)
    piscine([(-3.4,-3.6),(3.4,-3.6),(3.4,1.6),(-3.4,1.6)],.10,1.2,.40,fond=fd,niv=[-.07,-.09,-.13,-.20,-.30,-.46][i],eau=ea,mb=mat('margelle','#d9cbb2','#efe5d2',ech=3,rough=.6,bump=.2) if i<2 else mat('margellev',['#b9ad93','#a19a80','#8a8669','#70704f'][i-2],['#d8cdb4','#c0b798','#a8a383','#8f8d6c'][i-2],ech=1.6,rough=.9,bump=.6))
    m=mat('deck',*a['dk'],rough=.6+.06*i,feuille=.001,bump=.4+.12*i,bech=22);trous=[]
    def latte(x,y,L,q):
        if i>=3 and g.random()<[0,0,0,.05,.12,.24][i]:
            trous.append((x+g.uniform(-L*.4,L*.4),y,.0));return
        boite((x,y,.07+(g.uniform(0,.035) if i>=2 else 0)),(L,.17,.06),m,.006,(0,g.uniform(-1,1)*[0,0,.003,.008,.014,.022][i],g.uniform(-1,1)*[0,0,.002,.006,.010,.018][i]))
    for q in range(40):
        y=-4.6+q*.18
        if y<-4.05 or y>2.05:[latte(x,y,4.18,q) for x in(-4.2,0,4.2)]
        else:[latte(s*5.05,y,2.5,q) for s in(-1,1)]
    H=a['h'];nb=2200 if i<2 else 1900
    pelouse(-13,-6.3,-7,9,0,H,nb,m=he);pelouse(6.3,13,-7,9,0,H,nb,m=he);Hd=min(H,.10+.055*i);pelouse(-6.3,6.3,-7,-4.7,0,Hd,nb,m=he)
    boite((0,74.6,-.4),(300,130,.2),mat('solv','#3f7a24','#5d9a2e',ech=.3,rough=1),0);pelouse(-11,11,-12,-7,0,Hd,2000,m=he)
    if i:  # herbes entre les lattes et au bord du bassin
        n=[0,16,46,95,150,230][i];P=[(g.uniform(-6.2,6.2),g.choice([g.uniform(2.0,2.6),g.uniform(-4.6,-4.0)]),.05) if g.random()<.45 else (g.choice([-1,1])*g.uniform(3.8,6.2),g.uniform(-4,2),.05) for _ in range(n)]+[(x,y+g.uniform(-.1,.1),.0) for x,y,_ in trous for __ in range(2)];tas_herbe(P,[0,.16,.24,.34,.44,.58][i],a['he'],i)
    # maison
    y0=4.2;xs=(-3.4,0,3.4);boite((0,5.6,.12),(11.4,5.2,.26),mat('solc','#ddd2c0','#ece4d6',ech=2,rough=.6) if i<2 else mat('solcv','#a79c86','#c7bca6',ech=1.5,rough=.85),.03)
    plaque([[(-5.2,.2),(5.2,.2),(5.2,3.3),(-5.2,3.3)]]+[arche(x,2.1,2.5,.24,18,.8) for x in xs],.2,en,(0,y0,0));[boite((s*5.2,6.0,1.75),(.2,3.8,3.1),en,.02) for s in(-1,1)];boite((0,7.9,1.75),(10.4,.2,3.1),en,.02)
    for j,x in enumerate(xs):
        b=arche(x,2.1,2.5,.24,18,.8);tube([(p,y0-.10,q) for p,q in b+[b[0]]],.06,te,8);[boite((x+q,y0+.02,1.35),(.07,.08,2.3),te,.01) for q in(-.52,0,.52)]
        c=['#efe6d6','#e6dcc8','#d8ccb2','#c4b797','#aa9d7e','#8d8266'][i];
        if not(i>=4 and j==2):rideau(x-1.0,x-.6,y0+.25,.25 if i<3 else .5,2.5,c)
        if i>=5 and j==0:rideau(x+.2,x+1.0,y0+.25,1.1,2.35,c)
        else:rideau(x+.6,x+1.0,y0+.25,.25,2.5,c)
        if not(i==5 and j==1):vitre((x,y0+.05,1.4),(2.1,.01,2.3))
        boite((x,6.6,1.7),(3.2,.08,3),mat('murmv%d'%i,['#cbb898','#bba98a','#a79777','#8d8065','#746a53','#5a5342'][i],rough=.9),0);lit((x,6.0,.25),0,1.6,True,jete='#c9a26a' if i<3 else '#7d6c4e')
        if i<4:lum((x,5.2,2.7),[95,70,45,20][i],(1,.74,.44),.2)
        if not(i>=4 and j==1):lanterne((x+1.7 if x<3 else x+1.45,3.55,2.85),.14,.26,.0)
    lanterne((-4.85,3.55,2.85),.14,.26,0)
    if i==5:boite((3.75,y0-.18,1.2),(.09,.05,2.5),te,.01,(0,.62,0));boite((3.1,y0-.16,1.5),(.09,.05,2.3),te,.01,(0,-.7,0))
    np_=[9000,9000,8600,7600,6400,4800][i];toit4(-6.4,6.4,2.7,9.2,2.95,2.7,'paille',n=np_,rangs=16,l=.62,fa=4.6);frangeP(-6.4,6.4,2.68,3.0,[3600,3400,2900,2200,1500,900][i],[.42,.44,.48,.56,.64,.74][i])
    boite((0,5.95,5.72),(3.9,.34,.24),mat('faitp','#6b5230','#8a6b40',ech=8,rough=.9,bump=.6),.08,(0,[0,0,0,.012,.02,.05][i],0))
    def pt(u,v):  # point du pan avant : u -1..1, v 0 (égout) .. 1 (faîte)
        w=6.4+(1.8-6.4)*v;return np.array([u*w,2.7+3.25*v,2.95+2.7*v])
    if i>=2:  # mousse et herbes sur le toit
        mo=mat('mousse','#3c4f20','#74823a',ech=14,rough=1,bump=2,bech=60);
        for _ in range([0,0,30,100,200,340][i]):
            v=g.uniform(0,.95)**1.2;p=pt(g.uniform(-.97,.97),v);r=g.uniform(.05,.16)*(1+.10*i);boule((p[0],p[1]-.02,p[2]+.02),(r*g.uniform(1,2.2),r*g.uniform(.9,1.6),r*.22),mo,(.69,0,g.uniform(-.5,.5)),.09,.08,3)
        for _ in range([0,0,4,14,30,55][i]):p=pt(g.uniform(-.95,.95),g.uniform(.02,.95));poser(gazon(30+_%4,120,[0,0,.2,.32,.45,.6][i]*g.uniform(.6,1.2),he,.3),(p[0],p[1]-.02,p[2]+.04),(0,0,g.uniform(0,6)))
    if i>=4:  # trous dans la paille
        tr_=mat('trou','#14100b',rough=1);
        for u,v,r in([(-.45,.42,.42)] if i==4 else [(-.45,.42,.75),(.5,.28,.62),(.1,.7,.4)]):
            p=pt(u,v);q=[(r*(1+.35*math.sin(3*b+u*9)+.2*math.sin(5*b))*math.cos(b)*1.2,r*(1+.3*math.sin(2*b+v*7))*math.sin(b)*.8) for b in np.linspace(0,2*pi,26,endpoint=False)];plaque([q],.02,tr_,(p[0],p[1]-.10,p[2]+.12),(.69,0,0),.0)
            for s in(-1,0,1):tube([(p[0]-r*1.1,p[1]-.13+s*r*.35*.77,p[2]+.15+s*r*.35*.63),(p[0]+r*1.1,p[1]-.13+s*r*.35*.77,p[2]+.15+s*r*.35*.63)],.028,te,6)
    [boite((x,2.95,1.6),(.17,.17,2.9),te,.02) for x in(-5.6,-1.75,1.75,5.6)]
    # transats et parasols
    tl=['#efe9dd','#e2dac8','#cfc6b0','#b3aa92','#918a74','#757060'][i];pc=['#e08a5a','#dd9670','#d3a285','#c4aa95','#a89c8c','#8a8478'][i]
    for s in(-1,1):
        for j,y in enumerate((-.2,-2.6)):
            if i==5 and (s,j)==(1,1):continue
            o=transat((s*5.0,y,.10),0 if i<3 else g.uniform(-.25,.25),tl,1.0,serv=(i==0))
            if i>=4 and (s,j) in((-1,1),(1,0)):o.rotation_euler=(.0,.20*s,o.rotation_euler[2]);o.location.z=.02
        if i<3:parasol((s*5.75,-1.3,.10),1.25,2.35,pc)
        elif i==3:
            if s<0:parasol((s*5.75,-1.3,.10),1.25,2.35,pc)
            else:tube([(5.75,-1.3,.1),(5.95,-1.3,2.4)],.03,te,10);[tube([(5.95,-1.3,2.4),(5.95+1.1*math.cos(b),-1.3+1.1*math.sin(b),2.0)],.014,te,6) for b in np.linspace(0,2*pi,8,endpoint=False)]
        else:
            if s<0:
                n0=len(S.objects);parasol((0,0,0),1.25,2.35,pc);G=vide((-5.9,-2.6,.55),(0,1.75,.5),1);[setattr(o,'parent',G) for o in list(S.objects) if o.name not in vus(S) and o is not G and o.parent is None and o.get('neuf') is None and o in S.objects[n0:]]
            else:tube([(5.75,-1.3,.1),(6.2,-1.35,2.0)],.03,te,10)
    P=a['pl'];massif([(s*(6.6+.4*(j%3)),3.2-.9*j) for j in range(8) for s in(-1,1)],4,P,i<4);massif([(s*(5.9+.3*(j%2)),3.0+.8*j) for j in range(5) for s in(-1,1)],7,.8*P,i<4)
    for x,y,h,d in((-7.9,4.2,7.2,.3),(7.8,4.6,7.6,2.9),(-9.6,7.5,6.6,.1),(9.8,8,6.8,3.2),(-6.9,9.8,7.8,.4),(6.7,10,8,2.7)):
        palmier((x,y,0),h*(1.04 if e=='c5' else 1),.07,d)
        if i>=2:
            c=np.array([x+.07*h*math.cos(d),y+.07*h*math.sin(d),h])
            for j in range([0,0,3,6,9,12][i]):poser(palme(2.2,9,mat('palmeseche','#8a7038','#c9b268',rough=.7,feuille=.2)),c,(-1.35+g.uniform(-.15,.15),0,j*2.399+x),.95)
    for s in(-1,1):
        tour([(.2,0),(.3,.42),(.26,.42),(.001,.36)],mat('terrecuite','#b5613a','#d07f52',ech=6,rough=.8) if i<3 else mat('terrecuitev','#6d5a40','#a0704e',ech=3,rough=.95),(s*1.75,2.35,.1),32)
        if i<2:poser(touffe('sabre',2,22,.9,.13),(s*1.75,2.35,.45),(0,0,s),1 if e!='c5' else 1.25)
        elif i<5:
            t=poser(gazon(40,260,.5,mat('seche','#8a7038','#c9b268',rough=.8,feuille=.2),.4),(s*1.75,2.35,.45),(0,0,s))
    if i>=3:  # lianes sur les poteaux et les murs
        ch=[[(-5.6,2.85,.1+.33*j) for j in range([0,0,0,5,8,9][i])]]
        if i>=4:ch+=[[(5.6,2.85,.1+.33*j) for j in range(6 if i==4 else 9)],[(-4.9+.42*j,3.95,.3+.30*min(j,7)) for j in range(3 if i==4 else 7)]]
        if i==5:ch+=[[(4.9-.35*j,3.95,.3+.33*j) for j in range(7)],[(-5.6+.6*j,2.7+.1*j,3.0+.12*j) for j in range(8)]]
        for j,q in enumerate(ch):
            for u,p in enumerate(q):poser(buisson(u%4,900,.085,mat('jvb','#2b6a24','#7fb63e',rough=.4,feuille=.3)),(p[0]+g.uniform(-.1,.1),p[1]+g.uniform(-.08,.08),p[2]),(0,0,u),.40*g.uniform(.8,1.15))
    if i:  # feuilles mortes, algues
        if i>=2:
            f=mat('nenu','#6d8f2a','#b3c25a',rough=.7,feuille=.2);z=.10+[-.07,-.09,-.13,-.20,-.30,-.46][i]
            for j in range([0,0,60,160,260,420][i]):boule((g.uniform(-3.25,3.25),g.uniform(-3.45,1.45),z+.012),(g.uniform(.03,.13),g.uniform(.03,.11),.006),f,(0,0,j),n=2)
        for j in range([0,14,34,60,90,130][i]):
            x,y=(g.uniform(-3.2,3.2),g.uniform(-3.4,1.4)) if j%3==0 else (g.choice([-1,1])*g.uniform(3.9,6.2),g.uniform(-4.3,2.4));feuille_seche((x,y,(.10+[-.07,-.09,-.13,-.20,-.30,-.46][i]+.02) if j%3==0 else .13),g.uniform(0,6))
        for j in range([0,1,2,3,4,6][i]):poser(palme(2.0,9,mat('palmeseche','#8a7038','#c9b268',rough=.7,feuille=.2)),(g.uniform(-5.5,5.5),g.choice([-4.4,2.3])+g.uniform(-.3,.3),.16),(0,0,g.uniform(0,6)),.9)
    jungle(16,-26,26,5*(1+.05*i),2.2,0,4,.35)
    camera(*(cam or ((-1.4,-15.4,4.4),(0,1.2,2.55),33)));rendu(nom or 'age-'+e,.1)
def vus(S):return ()
if __name__=='__main__':
    for e in sys.argv[1:]:age(e)
