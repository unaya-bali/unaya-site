from lib import *
from s_table import fleur
def S_():return bpy.context.scene
BL=lambda:mat('enduit','#efe5d3','#f8f1e4',ech=2.5,rough=.9,bump=.25,bech=16)
def rideau(x0,x1,y,z0,z1,c='#efe6d6',ax='x',n=None,amp=.035):
    m=mat('rid'+c,c,c,rough=.9,feuille=.35);L=x1-x0;n=n or int(L*26)+10;v=[];f=[]
    for i in range(n*4+1):
        t=i/(n*4);a=amp*math.sin(t*L*52)+.3*amp*math.sin(t*L*21);p=(x0+L*t,y+a) if ax=='x' else (y+a,x0+L*t);v+=[(*p,z0),(*p,z1)]
        if i:f.append((2*i-2,2*i,2*i+1,2*i-1))
    return poser(maille('rid',v,f,m,True))
def vitre(c,t,r=(0,0,0)):return boite(c,t,verre_fin('vitre','#e6f2f0'),0,r)
def lum(p,e,c=(1,.72,.42),r=.1):
    l=bpy.data.lights.new('p','POINT');l.energy=e;l.color=c;l.shadow_soft_size=r;return poser(l,p)
def lit(p,rz=0,L=1.8,cad=True,c1='#ffffff',jete='#7b5a4a',h=.42,ox=2,cous=None,bas=True):
    dr=tissu('drap','#fbf8f2','#f3eee4');b=bois();A=[]
    if cad:A.append(boite((0,-.15,.22),(L+.5,2.5,.10),b,.03));[A.append(boite((x,y,.09),(.16,.16,.18),b,.03)) for x in(-L*.42,L*.42) for y in(-1.0,.8)]
    A.append(boite((0,-.05,h),(L,2.05,.30),dr,.10));q=boite((0,-.28,h+.17),(L+.09,1.66,.10),dr,.05);A.append(q);A.append(boite((0,.44,h+.20),(L+.07,.30,.09),dr,.04))
    for s in(-1,1):A.append(boite((s*(L/2+.03),-.28,h-.02),(.04,1.62,.34),dr,.02))
    A.append(boite((0,-1.10,h-.02),(L+.05,.04,.34),dr,.02))
    if jete:t=tissu('jet'+jete,jete,jete);A+= [boite((0,-.72,h+.225),(L+.11,.58,.022),t,.01),boite((-(L/2+.058),-.72,h+.02),(.02,.58,.41),t,.008),boite(((L/2+.058),-.72,h+.02),(.02,.58,.41),t,.008)]
    for i in range(ox):
        x=(i-(ox-1)/2)*(L/ox);A.append(coussin((x,.86,h+.42),(L/ox*.96,.52,.26),dr,(1.05,0,0)));A.append(coussin((x,.68,h+.38),(L/ox*.9,.48,.24),dr,(.85,0,.03*(-1)**i)))
    if cous:
        t=tissu('cous'+cous,cous,cous);[A.append(coussin(((i-.5)*L*.42,.46,h+.37),(.42,.30,.16),t,(.95,0,.06*(1-2*i)))) for i in range(2)]
    return vide(p,(0,0,rz),1,A)
def chaise(p,rz=0,s=1):
    b=bois();t=mat('tresse','#9c7647','#cfa871',ech=30,rough=.7,onde=('BANDS',22,1),bump=.6,bech=80);A=[boite((0,0,.40),(.60,.56,.05),t,.02),boite((0,.30,.66),(.60,.05,.50),t,.02,(-.22,0,0))]
    for x in(-.31,.31):A+=[boite((x,-.24,.28),(.05,.05,.56),b,.012),boite((x,.27,.42),(.05,.05,.84),b,.012,(-.16,0,0)),boite((x,.0,.57),(.07,.60,.035),b,.012)]
    return vide(p,(0,0,rz),s,A)
def guerid(p,h=.42,r=.22,m=None):m=m or bois();tour([(.001,h),(r,h),(r,h-.04),(.05,h-.05),(.04,.06),(r*.7,.03),(r*.7,0)],m,p,32)
def chaise_longue(p,rz,c='#8fa3ad',s=1):return transat(p,rz,c,s)
def opus(x0,x1,y0,y1,z,ech=2.4):
    m=bpy.data.materials.new('opus');m.use_nodes=True;g=N(m.node_tree);p=[q for q in g.n if q.type=='BSDF_PRINCIPLED'][0];tc=g('ShaderNodeTexCoord');v=g('ShaderNodeTexVoronoi',feature='DISTANCE_TO_EDGE');v.inputs['Scale'].default_value=ech;w=g('ShaderNodeTexVoronoi');w.inputs['Scale'].default_value=ech;g.k(tc.outputs['Object'],v.inputs['Vector']);g.k(tc.outputs['Object'],w.inputs['Vector']);sp=g('ShaderNodeSeparateColor');g.k(w.outputs[1],sp.inputs[0]);c=ramp(g,sp.outputs[0],[(0,'#5d6468'),(.5,'#8a8780'),(1,'#a79c8c')]);k=ramp(g,v.outputs[0],[(.03,'#000000'),(.06,'#ffffff')]);mx=g('ShaderNodeMixRGB');g.k(k,mx.inputs[0]);mx.inputs[1].default_value=hx('#c9c2b4');g.k(c,mx.inputs[2]);g.k(mx.outputs[0],p.inputs['Base Color']);inp(p,'Roughness',.75);b=g('ShaderNodeBump');b.inputs['Distance'].default_value=.03;g.k(k,b.inputs['Height']);g.k(b.outputs[0],p.inputs['Normal']);return boite(((x0+x1)/2,(y0+y1)/2,z-.12),(x1-x0,y1-y0,.24),m,.03)
def massif(P,seed=0,s=1,fl=True,dens=1):  # P : points (x,y) d'un massif tropical
    g=np.random.default_rng(seed)
    for i,(x,y) in enumerate(P):
        k=g.integers(5);poser([touffe('banane',i%5,9,1.2,.18),touffe('sabre',i%4,22,1.0,.13),buisson(i%4),touffe('banane',i%5+1,11,.9,.13),touffe('sabre',i%4,22,1.0,.15)][k],(x,y,.25*s if k==2 else 0),(0,0,g.uniform(0,6.28)),s*(g.uniform(.45,.7) if k==2 else g.uniform(.75,1.25)))
        if fl and g.random()<.22:bougain((x+g.uniform(-.2,.2),y,.55*s),(.25*s,.25*s,.2*s),130,i,*[('#c4137e','#ff62bd'),('#e8a21a','#ffe07a'),('#c01c1c','#ff6a4a')][int(g.integers(3))])
def pas_japonais(P,m=None):
    m=m or mat('dallej','#9d9a92','#cfcabd',ech=3,rough=.8,bump=.4,bech=20);g=np.random.default_rng(3)
    for i,(x,y) in enumerate(P):
        n=22;ph=g.uniform(0,6);r=[(.27+.03*math.sin(2*a+ph)+.02*math.sin(3*a+ph*2)) for a in np.linspace(0,2*pi,n,endpoint=False)];tour([(.001,.06),(1,.06),(1.03,.03),(1.0,0)],m,(x,y,.0),n).scale=(.30*g.uniform(.95,1.2),.25*g.uniform(.95,1.1),1)
# ---------------------------------------------------------------- SUMA
def suma(nuit=False,cote_camera=None):
    al=bois('teckclair','#9b6a3c','#cf9c62')
    # piscine en demi-lune
    P=[(0,0)]+[(5.1*math.sin(a)**.92,4.25-4.25*math.cos(a)) for a in np.linspace(.02,pi-.02,46)]+[(0,8.5)]
    fd=carrelage('fs','#15b9d6','#35d0e6','#8fe6f0',.24,.007,caus=.25) if nuit else carrelage('fs','#1f9fa6','#4cc0bd','#a8dcd4',.24,.007,caus=.8)
    piscine(P,.06,1.25,.42,fond=fd,niv=-.08,eau=eau_mat('eaus','#b9f1ee',.22,2.2))
    if nuit:
        for y in(1.2,3.6,6.0,7.8):lum((.5,y,-.65),30,(.5,.95,1),.12)
        for a in(.8,1.6,2.4):lum((4.3*math.sin(a),4.25-4.25*math.cos(a),-.6),20,(.5,.95,1),.12)
    # marches immergées
    for i in range(3):boite((3.1+.38*i,6.6-.1*i,-1.0+.27*i),(.40,2.6-.35*i,.30),fd,.01,(0,0,-.55))
    dans=lambda x,y:-.45<x<5.6 and (-.5<y<9) and (x<.1 or ((max(0,x)/5.55)**2.1+((y-4.25)/4.75)**2)<1.02)
    dk=lambda x,y:4.0<x<8.0 and .6<y<8.7
    pelouse(-2,16,-5,10,0,.06,2400,trou=lambda x,y:(dans(x-.35,y) and dans(x+.35,y)) or dk(x,y) ,sol=False)
    # sol sous l'herbe, découpé autour de la piscine
    out=[(-2.2,-6),(17,-6),(17,10),(-2.2,10)];e=[(x*1.05,4.25+(y-4.25)*1.04) for x,y in P];plaque([out,e[::-1]],.1,mat('terreherbe','#3f7a24','#5d9a2e',ech=3,rough=.9),(0,0,-.06),(0,0,0),.001)
    # terrasse bois : lattes coupées par la courbe
    m=mat('deck','#8b6b4f','#bf9d78',rough=.6,feuille=.001,bump=.4,bech=22)
    for i in range(int(7.6/.14)):
        y=.9+i*.14;u=(y-4.25)/4.75;x=5.52*max(0,1-u*u)**.476+.12;x1=7.9-.5*max(0,(y-7.6))**2-.7*max(0,1.7-y)**2
        if x1>x+.1:boite(((x+x1)/2,y,.05),(x1-x,.13,.05),m,.006)
    # plateforme ronde + lit rond
    c=(5.35,4.7);
    for i in range(24):
        y=-1.6+(i+.5)*3.2/24;w=(1.6**2-y*y)**.5;boite((c[0],c[1]+y,.20),(2*w,.128,.05),m,.006)
    tour([(1.58,.18),(1.58,.02)],m,(c[0],c[1],0),64);to=tissu('ocre','#d7a65c','#cf9a4c')
    tour([(.001,.62),(1.02,.62),(1.12,.57),(1.14,.42),(1.10,.24),(1.0,.22)],to,(c[0]+.25,c[1],0),64);[coussin((c[0]+.95,c[1]+q*.36,.80),(.62,.36,.24),to,(0,-.9,q*.3)) for q in(-1,1)]
    if nuit:tube([(c[0]+1.57*math.cos(a),c[1]+1.57*math.sin(a),.13) for a in np.linspace(1.7,4.6,40)],.012,mat('led','#ffd08a',em=14),6)
    # transats, parasols
    for y in(7.35,6.35,2.75,1.75):transat((6.9,y,.09),-pi/2,'#dfe3df',.98)
    parasol((7.75,6.85,.07),1.45,2.45,'#fbf8f1');parasol((7.75,2.25,.07),1.45,2.45,'#fbf8f1');guerid((7.35,6.85,.07),.4,.2,mat('platre','#f3ede2',rough=.8));guerid((7.35,2.25,.07),.4,.2,mat('platre','#f3ede2',rough=.8))
    for x,y in((8.0,5.1),(8.0,4.3)):tour([(.18,0),(.24,.36),(.21,.36),(.18,.3),(.001,.3)],mat('terrecuite','#b5613a','#d07f52',ech=6,rough=.8),(x,y,.0),32);poser(touffe('sabre',2,22,.8,.13),(x,y,.3))
    ry=mat('raye','#f7f3ea','#77777a',rough=.9,onde=('BANDS',5.2,0));coussin((2.6,2.4,.08),(1.5,1.1,.34),ry,(0,0,.3));coussin((3.0,-.2 if not nuit else 3.4,.20 if not nuit else .1),(1.5,1.1,.32),ry,(0,0,-.35))
    # chambres au fond : arches, poteaux inclinés, casquette crème
    y0=12.4;en=BL();boite((4.5,11.35,.02),(13.4,2.2,.16),mat('solc','#ddd2c0','#ece4d6',ech=2,rough=.6),.03);Z=3.25
    xs=[-.1,3.9,7.9];ct=[[(-2.2,.1),(10.4,.1),(10.4,3.5),(-2.2,3.5)]]+[arche(x+.5,2.5,2.55,.12,18,.75) for x in xs];plaque(ct,.18,en,(0,y0,0))
    for x in xs:
        a=arche(x+.5,2.5,2.55,.12,18,.75);tube([(p,y0-.06,q) for p,q in a+[a[0]]],.055,al,8);h=mat('interieur','#c99b5f' if nuit else '#8a6a4a',rough=.9,em=.35 if nuit else 0)
        for q in(-.62,0.0,.62):boite((x+.5+q,y0+.05,1.25),(.07,.06,2.4 if q==0 else 2.35),al,.01)
        rideau(x-.72,x-.25,y0+.22,.15,2.5);rideau(x+1.25,x+1.72,y0+.22,.15,2.5);vitre((x+.5,y0+.08,1.3),(2.4,.01,2.3))
        boite((x+.5,y0+3.4,1.6),(3.8,.1,3.2),mat('murint','#e8d3b0' if nuit else '#d9c8ac',rough=.9),0);boite((x+.5,y0+1.8,.06),(3.8,3.3,.1),bois('parquet','#7a5232','#a5764a'),0);boite((x+.5,y0+1.8,3.2),(3.8,3.4,.1),en,0)
        for q in(-1.45,2.45):boite((x+q,y0+1.8,1.6),(.1,3.3,3.2),en,0)
        lit((x+.5,y0+2.2,.1),0,1.7,True,jete='#c9a26a');lum((x+.5,y0+1.4,2.7),130 if nuit else 45,(1,.76,.48),.2)
        if nuit:lum((x+.5,y0-.55,2.75),16,(1,.70,.40),.06)
        chaise((x-.95,11.7,.1),.5,.9);chaise((x+1.95,11.7,.1),-.5,.9);guerid((x-.35,11.45,.1),.38,.2);lanterne((x-.9,11.6,2.9),.13,.24,.6 if nuit else .2)
    boite((4.1,11.35,Z+.14),(13.2,2.4,.34),en,.10);boite((4.1,10.28,Z-.06),(13.2,.12,.16),al,.02)
    for x in(-1.6,2.4,6.4,10.2):
        q=[(0,0),(.55,0),(.50,.35),(.36,.75),(.16,1.3),(.0,1.75)];plaque([q],.16,en,(x+.02,11.1,.08),(pi/2,0,pi/2) if 0 else (pi/2,0,-pi/2),.03);boite((x,10.62,1.7),(.13,.13,3.25),al,.02,(-.10,0,0))
    # pavillon : toit en feuille, bardeaux
    A=np.array([11.0,10.2]);B=np.array([15.0,-1.2]);ax=(B-A)/np.linalg.norm(B-A);nn=np.array([-ax[1],ax[0]]);L_=np.linalg.norm(B-A);g=np.random.default_rng(5)
    rid=lambda u:np.array([*(A+(B-A)*u),3.75+1.0*(abs(u-.42)/.58)**2.0]);lar=lambda u:3.4*max(0,math.sin(pi*u))**.72
    def pt(u,v,s):r=rid(u);w=lar(u)*v;return np.array([r[0]+nn[0]*w*s,r[1]+nn[1]*w*s,r[2]-(1.05*v+.25*v*v)*(.35+.65*lar(u)/3.4)])
    T=[];att=[];tv=[(-.5,0,0),(.5,0,0),(.5,1,0),(-.5,1,0),(-.5,0,1),(.5,0,1),(.5,1,1),(-.5,1,1)];tf=[(4,5,6,7),(2,3,7,6),(0,4,7,3),(1,2,6,5),(0,1,5,4)];rg=24;co=70
    for s in(-1,1):
        vv=[];ff=[]
        for i in range(61):
            for j in range(9):vv.append(pt(i/60,j/8,s)-[0,0,.05])
            if i:ff+=[((i-1)*9+j,(i-1)*9+j+1,i*9+j+1,i*9+j) for j in range(8)]
        poser(maille('sst',vv,ff,mat('sousbois','#8a5a34','#b07d4c',rough=.6),True))
        for r in range(rg):
            v=(r+1)/rg
            for i in range(co):
                u=(i+.5+.5*(r%2))/co
                if u>.985 or lar(u)<.12:continue
                p=pt(u,v,s);d=pt(u,v-1.0/rg,s)-p;e_=pt(min(1,u+.01),v,s)-pt(u-.01,v,s);w=np.linalg.norm(e_)/.02/co;e_/=np.linalg.norm(e_);nz=np.cross(e_,d);nz/=np.linalg.norm(nz)+1e-9;nz*=np.sign(nz[2]) or 1;T.append((np.stack([e_*w*g.uniform(.9,.98),d*1.4,nz*.03*g.uniform(.7,1.4)],1),p+nz*.02));att+=[g.uniform(0,1)]*8
        tube([tuple(pt(u,1,s)-[0,0,.05]) for u in np.linspace(.0,1,50)],.06,al,8)
    v,f=lot(tv,tf,T);poser(maille('bard',v,f,mat('bardeaugris','#6e665f','#b3a79a',rough=.85,feuille=.001,bump=.4,bech=30),False,att));tube([tuple(rid(u)+[0,0,.04]) for u in np.linspace(0,1,40)],.07,mat('fait','#7a7068',rough=.9),8)
    boite((13.6,4.8,.04),(4.4,8.6,.12),mat('solc','#ddd2c0','#ece4d6',ech=2,rough=.6),.03)
    for u in(.2,.5,.8):
        for s in(-.62,.62):p=pt(u,abs(s),1 if s>0 else -1);boite((p[0],p[1],p[2]/2),(.17,.17,p[2]),al,.02)
    boite((14.9,5.2,1.0),(.2,6,2.0),en,.03);boite((13.2,5.0,.78),(1.0,3.4,.08),al,.02);[boite((13.2+a,5+b,.4),(.1,.1,.76),al,.01) for a in(-.4,.4) for b in(-1.5,1.5)];[boite((13.2+a,3.7+.65*i,.45),(.42,.42,.06),al,.02) for a in(-.85,.85) for i in range(5)];[boite((13.2+a,3.7+.65*i,.22),(.34,.34,.42),al,.02) for a in(-.85,.85) for i in range(5)]
    for y in(3.9,5.1,6.3):lanterne((13.2,y,2.7),.22,.36,1.0 if nuit else .25)
    # murs + végétation
    boite((-2.3,4,1.2),(.2,19,2.5),en,.03);boite((16.8,4,1.2),(.2,19,2.5),en,.03)
    g=np.random.default_rng(4);massif([(-1.25+g.uniform(-.35,.25),-3.5+i*.62) for i in range(24)],2,1.05);massif([(-1.7,-3.2+i*1.15) for i in range(12)],6,1.6,False)
    for i in range(6):palmier((-1.7+.2*(i%2),-1.6+2.3*i,0),2.6+.6*(i%3),.12,.3,s=.62,seed=i+3,L=2.5,noix=False)
    massif([(10.0+.35*(i%2)+i*.22,8.0-.8*i) for i in range(9)],9,.62);palmier((9.4,1.0,0),2.9,.05,2.0,s=.72,seed=4,noix=False);palmier((9.0,9.3,0),2.6,.05,1.0,s=.7,seed=5,noix=False)
    pas_japonais([(8.9+.25*math.sin(i*.9)+(.0 if i<9 else 0),-3.4+.72*i) for i in range(17)]+[(8.0-.75*i,9.5+.12*(i%2)) for i in range(9)])
    massif([(15.9,-2+1.3*i) for i in range(9)],12,1.1);jungle(19.5,-9,22,4.6,2.0,0,3,.25);jungle(23,-14,30,4.6,2.0,0,5,.2);boite((0,30,-.6),(300,300,.2),mat('solv','#3f7a24','#5d9a2e',ech=.3,rough=1),0) if 0 else boite((4,140,-.4),(300,252,.2),mat('solv','#2f6a24','#4d8a2e',ech=.3,rough=1),0)
    if nuit:
        [lum((x,y,.5),e_,(1,.66,.36),.1) for x,y,e_ in((-1.2,0,16),(-1.2,3.5,16),(-1.2,7,16),(9.6,3.5,14),(8.6,-1.5,16),(4.5,-2.6,12))]
def sv1():
    neuf(1200,900,90);jour((-.45,-.55,.75),4.4,.8,.8,ech=2.0,seuil=.47,cb='#d8e4ee');suma();camera((2.9,-4.7,2.55),(5.6,6.4,.95),24);rendu('sv1',.1)
def nuitciel():ciel([(0,'#4f6fa8'),(.12,'#2f56a0'),(.4,'#17367c'),(1,'#0a1644')],None,.42,0,etoiles=1.2);soleil((-.4,-.6,.8),.35,(.55,.68,1),.1)
def sv2():neuf(1200,900,120);nuitciel();suma(True);camera((3.0,-4.6,2.3),(4.4,6.4,.95),24);rendu('sv2',1.0)
def resb():neuf(1080,1920,110);nuitciel();suma(True);camera((3.0,-5.6,2.5),(4.3,6.4,1.45),27);rendu('res-b',1.0)
def sv3():neuf(1200,900,90);jour((-.45,.25,.85),4.6,0,.75);suma();camera((6.6,-4.9,15.5),(6.5,5.2,0),30);rendu('sv3',.05)
# ---------------------------------------------------------------- YUGA
def yuga(drone=False):
    ro=bois('merbau','#5f2412','#94452a',.4);en=BL();gr='#8fa1aa'
    fd=carrelage('fy','#0f6b62','#2f9a86','#0c4a48',.30,.006,caus=.55);
    # piscine rectangulaire x 0..3.6, y 0..13 + alcôve ronde côté terrasse
    al=[(0,4.2)]+[(-1.25+1.0*math.cos(a)*1.0-.0,5.4+1.2*math.sin(a)) for a in np.linspace(-pi/2,-1.5*pi,14)]+[(0,6.6)]
    P=[(0,0),(3.6,0),(3.6,13),(0,13)]+al[::-1];piscine(P,.06,1.3,.28,fond=fd,niv=-.08,eau=eau_mat('eauy','#8fd6c4',.3,1.7),mb=mat('margy','#d8d2c4','#efe9dc',ech=3,rough=.6,bump=.2))
    tr=lambda x,y:-3.3<x<4.0 and -.4<y<13.4
    pelouse(-5,8,-3,16,0,.07,2300,trou=tr,sol=False);plaque([[(-14,-6),(9,-6),(9,16.5),(-14,16.5)],[(-2.2,-.1),(3.7,-.1),(3.7,13.1),(-2.2,13.1)]],.1,mat('terreherbe','#3f7a24','#5d9a2e',ech=3,rough=.9),(0,0,-.06),(0,0,0),.001)
    m=mat('deckg','#8d7f72','#bdb0a0',rough=.7,feuille=.001,bump=.4,bech=22)
    for i in range(int(3.0/.14)):
        x=-3.05+i*.14
        if x<-2.15:boite((x,6.5,.05),(.13,13.4,.05),m,.006)
        else:
            u=(x+1.25);h=1.2*max(0,1-(u/1.0)**2)**.5+.30 if u<0 else 1.5
            boite((x,(5.4-h-.2)/2,.05),(.13,5.4-h+.2,.05),m,.006);boite((x,(5.4+h+13.2)/2,.05),(.13,13.2-5.4-h,.05),m,.006)
    # longue maison à gauche : x -10..-5.6
    xf=-6.6;Z=2.75;boite((-5.9,6.4,.10),(2.0,16.5,.24),mat('solc','#ddd2c0','#ece4d6',ech=2,rough=.6),.03);xs=[.2,4.2,8.2,12.2]
    ct=[[(-2,.1),(15,.1),(15,3.3),(-2,3.3)]]+[arche(x+.2,2.4,2.45,.22,18,.45) for x in xs];plaque(ct,.18,en,(xf,0,0),(pi/2,0,pi/2))
    for x in xs:
        a=[(p,q) for p,q in arche(x+.2,2.4,2.45,.22,18,.45)];tube([(xf+.05,p,q) for p,q in a+[a[0]]],.055,ro,8)
        for q in(-.6,0,.6):boite((xf-.04,x+.2+q,1.3),(.06,.08,2.25),ro,.01)
        rideau(x-.95,x-.45,xf-.2,.22,2.4,'#f0e2c6','y');rideau(x+.9,x+1.35,xf-.2,.22,2.4,'#f0e2c6','y');vitre((xf-.05,x+.2,1.3),(.01,2.3,2.2))
        boite((xf-3.4,x+.2,1.6),(.1,3.9,3.2),mat('murintn','#ecd2a4',rough=.9),0);boite((xf-1.7,x+.2,.16),(3.3,3.9,.1),bois('parquet','#7a5232','#a5764a'),0);boite((xf-1.7,x+.2,3.2),(3.4,3.9,.1),en,0)
        for q in(-1.9,2.3):boite((xf-1.7,x+q,1.6),(3.3,.1,3.2),en,0)
        if not drone:lit((xf-2.2,x+.2,.2),pi/2,1.7,True,jete='#8a6a58');lum((xf-1.3,x+.2,2.6),85,(1,.70,.40),.2)
        q=[(0,0),(1.5,0),(1.42,.45),(1.15,.95),(.7,1.35),(.32,1.8),(.18,2.65),(0,2.65)];plaque([q],.18,en,(xf+.05,x-1.78,.2),(pi/2,0,0),.03);chaise((-5.75,x-.95,.22),pi/2-.3 if 0 else -pi/2+.4,.95);chaise((-5.75,x+1.55,.22),-pi/2-.4,.95)
    boite((-4.72,6.4,.02),(.36,1.3,.12),en,.02)
    # toit bas + trois toits à quatre pentes
    bardeaux((-4.35,-2.4,2.62),(-4.35,15.4,2.62),(-7.6,15.4,3.95),(-7.6,-2.4,3.95),rangs=17,larg=.24,m=mat('bardeau','#59606a','#959ba2',rough=.75,feuille=.001,bump=.4,bech=30));boite((-4.42,6.5,2.52),(.10,17.8,.16),ro,.02);[boite((-5.55,-1.7+i*1.0,2.93),(2.5,.07,.10),ro,.01,(0,.39,0)) for i in range(17)];[boite((-4.75,y,1.35),(.13,.13,2.6),ro,.02) for y in(-1.7,2.4,6.4,10.4,14.6)]
    for y in(1.0,6.4,11.8):boite((-8.6,y,3.9),(3.6,4.2,.9),en,.02);toit4(-11.0,-6.2,y-2.6,y+2.6,4.3,1.9,'bardeau',rangs=13,larg=.26);[tube([(-8.6,y,6.2),(-8.6+a*2.4,y+b*2.6,4.36)],.06,mat('arete','#4c535c',rough=.8),6) for a in(-1,1) for b in(-1,1)]
    # transats gris, parasols taupe
    for y in(1.0,2.7,8.5,10.1):transat((-2.45 if y<4 else -2.3,y,.08),pi/2-.12,gr,1.0)
    for y in(1.85,9.3):guerid((-2.6,y,.08),.42,.27,mat('platre','#f3ede2',rough=.8));parasol((-2.6,y,.08),1.65,2.5,'#cfc4bd')
    boite((1.6,13.9,.04),(5,1.5,.08),m,.02);parasol((1.4,14.0,.08),1.5,2.5,'#cfc4bd');transat((.5,14.0,.08),0,gr);transat((2.4,14.0,.08),0,gr)
    g=np.random.default_rng(6);massif([(-4.15+g.uniform(-.25,.25),-1.8+i*.62) for i in range(27)],3,.62);
    boite((0,15.6,.65),(16,.2,1.3),en,.03);boite((8.2,5,1.2),(.2,21,2.4),en,.03);massif([(6.9+g.uniform(-.4,.5),-1+i*.75) for i in range(20)],5,1.1);massif([(3.8+.6*i,14.9) for i in range(7)],8,1.0);massif([(-3.9+.6*i,15.1) for i in range(6)],9,.8)
    for i in range(6):palmier((7.2-.3*(i%2),-.5+2.6*i,0),3.0+.5*(i%3),.08,3,s=.66,seed=i+3,noix=False)
def rizieres(y0=17,prof=75,z=-.4,pas=.5,x0=-60,x1=60):
    g=np.random.default_rng(2);m=vert('riz');
    # nappe : planches courbes avec diguettes
    boite(((x0+x1)/2,y0+prof/2,z-.1),(x1-x0,prof,.2),mat('solriz','#5f8f22','#86b83a',ech=.5,rough=.9),0);gz=[gazon(20+i,1500,.34,m,2.05) for i in range(4)];y=y0
    H=lambda x,y:math.floor((y-y0+3.0*math.sin(x*.07+.6)+1.2*math.sin(x*.19))/5.2)
    while y<y0+prof:
        x=x0
        while x<x1:
            if abs(x)<14+(y-y0)*1.1:
                k=H(x,y);fr=((y-y0+3.0*math.sin(x*.07+.6)+1.2*math.sin(x*.19))/5.2)%1
                if fr>.05:poser(gz[int(g.integers(4))],(x,y,z+.10*max(0,k)),(0,0,int(g.integers(4))*pi/2),(1,1,g.uniform(.85,1.1)*(1.0+.25*math.sin(k*2.4))))
            x+=2.0 if y<y0+99 else 3
        y+=2.0
    for k in range(1,int(prof/5.2)):
        P=[(x,y0+k*5.2-3.0*math.sin(x*.07+.6)-1.2*math.sin(x*.19),z+.10*k+.10) for x in np.linspace(-60,60,90)];tube(P,.20,mat('diguette','#8a9a48','#b9b765',ech=1,rough=.9),7)
    for x in np.arange(-56,57,11.0):tube([(x+.10*(yy-y0)+1.0*math.sin(yy*.1+x),yy,z+.10*max(0,(yy-y0)/5.2)+.06) for yy in np.linspace(y0+1,y0+prof,40)],.15,mat('diguette','#8a9a48','#b9b765',ech=1,rough=.9),6)
def pavillon_avant():
    ro=bois('merbau','#5f2412','#94452a',.4);tube([(3.15,-1.35,-.2),(3.13,-1.33,1.2),(3.17,-1.36,2.9)],[.115,.10,.11],ro,16)
def yv1():
    neuf(1200,900,95);ciel([(0,'#ffe9cf'),(.10,'#d9e6ec'),(.35,'#86bfe4'),(1,'#3a7fc4')],((-.5,-.4,.5),'#ffe2b0',.4,30),.8,.75,ech=2,seuil=.5,cn='#fffaf2',cb='#cfd8e6');soleil((.62,-.5,.52),4.2,(1,.88,.70),.03);yuga();rizieres(17,60);jungle(80,-60,60,7,3,1,3,.4);ro=bois('merbau','#5f2412','#94452a',.4)
    # avant-toit du pavillon
    tube([(4.42,-1.2,-.2),(4.40,-1.2,1.2),(4.44,-1.2,3.3)],[.13,.115,.12],ro,16);boite((5.0,-1.2,3.30),(5.0,.16,.20),ro,.02);[boite((2.9+.55*i,-1.9,3.44),(.08,2.6,.12),ro,.01,(.10,0,0)) for i in range(9)];boite((5.0,-2.0,3.56),(5.2,3,.05),bois('merbau2','#7a3a20','#b0633c'),.01,(.10,0,0))
    camera((5.0,-4.6,2.45),(-1.0,6.0,1.25),26);rendu('yv1',.15)
def resc():
    neuf(1080,1920,100);ciel([(0,'#ffe9cf'),(.10,'#d9e6ec'),(.35,'#86bfe4'),(1,'#3a7fc4')],((-.5,-.4,.5),'#ffe2b0',.4,30),.8,.75,ech=2,seuil=.5,cn='#fffaf2',cb='#cfd8e6');soleil((.62,-.5,.52),4.2,(1,.88,.70),.03);yuga();rizieres(17,40);jungle(60,-60,40,7,3,1,3,.4);camera((2.9,-3.2,2.7),(-2.6,6.4,1.95),30);rendu('res-c',.15)
def resn():
    neuf(1080,1920,90);jour((.55,-.35,.75),4.4,0,.75);yuga(True);pelouse(-6,4,-9,-3,0,.07,2300,sol=False);boite((6,-3.5,1.2),(5,4,2.4),BL(),.03);toit4(3.2,8.6,-6.8,-.4,2.6,2.0,'bardeau',rangs=16,larg=.24);rizieres(17,75);jungle(94,-70,70,7,3,1,3,.35);jungle(100,-70,70,9,3,1,7,.3);montagnes(330,40,-300,300,'#9dbccb',3,0,pic=[(.5,.9,.25)]);camera((-.6,-10.5,15.0),(-.6,12.5,0),25);rendu('res-n',.05)
def yv2():
    neuf(1200,900,95);jour((-.5,-.55,.7),4.5,.6,.8,ech=2.2);en=BL();S=S_()
    fd=carrelage('fy','#0f6b62','#2f9a86','#0c4a48',.30,.006,caus=.5);piscine([(-7,-5),(7,-5),(7,0),(-7,0)],.06,1.3,.42,fond=fd,niv=-.10,eau=eau_mat('eauy','#8fd6c4',.25,1.7),mb=mat('margy','#dccfb6','#f2e8d4',ech=3,rough=.6,bump=.2));pelouse(-7,7,.42,3.6,0,.07,2600)
    boite((0,3.9,1.3),(15,.2,2.6),en,.03);jungle(7.5,-9,9,3.6,1.6,0,4,.35);boite((0,3.95,2.64),(15.2,.34,.10),mat('chap','#e6dccb',rough=.8),.02)
    # douche de jardin : mur en pierre verte de Bali
    pv=carrelage('sukabumi','#8fb0a2','#5f8f86','#c3cdbd',.165,.006,rough=.55);g=np.random.default_rng(3);T=[];tv=[(-.5,-.5,-.5),(.5,-.5,-.5),(.5,.5,-.5),(-.5,.5,-.5),(-.5,-.5,.5),(.5,-.5,.5),(.5,.5,.5),(-.5,.5,.5)];tf=[(0,1,5,4),(4,5,6,7),(1,2,6,5),(3,0,4,7)];att=[]
    for i in range(9):
        for j in range(16):T.append((np.diag([.158,.06+g.uniform(0,.03),.158]),np.array([-.66+i*.165,3.78,.12+j*.165])));att+=[g.random()]*8
        for j in range(5):T.append((np.diag([.158,.158,.05]),np.array([-.66+i*.165,2.95+j*.165,.05])));att+=[g.random()]*8
    v,f=lot(tv,tf,T);poser(maille('suk',v,f,mat('sukab','#5f8f86','#b9c6a6',rough=.5,feuille=.001,bump=.5,bech=26),False,att));cu=mat('laiton','#b98a3e',rough=.25,metal=1);tube([(0,3.75,2.28),(0,3.45,2.33),(0,3.36,2.30)],.022,cu,10);tour([(.001,.0),(.15,.0),(.15,.02),(.03,.04),(.03,.06)],cu,(0,3.36,2.24),32)
    w=mat('filet','#e8fbff',rough=.05,em=.35);[tube([(.13*r*math.cos(a),3.36+.13*r*math.sin(a),2.23),(.15*r*math.cos(a),3.36+.15*r*math.sin(a),.08)],.0035,w,5) for r in(.35,.7,1) for a in np.linspace(0,2*pi,9)[:-1]]
    massif([(s*(1.15+.55*i),3.0+.35*(i%2)) for i in range(8) for s in(-1,1)],5,1.15);massif([(s*(1.3+.7*i),2.2+.2*(i%2)) for i in range(6) for s in(-1,1)],9,.75);palmier((-1.9,3.35,0),2.7,.03,2,s=.62,seed=2,noix=False);palmier((1.75,3.35,0),2.9,.05,.5,s=.62,seed=7,noix=False);palmier((3.2,3.3,0),2.5,.05,.5,s=.6,seed=8,noix=False);palmier((-3.6,3.3,0),3.1,.05,2.5,s=.65,seed=11,noix=False);arbre((-5.0,5.4,0),1.6,3.6,3)
    for x in(-2.6,2.5):bougain((x,2.6,.95),(.45,.35,.4),380,3)
    [fleur((g.uniform(-3,3),g.uniform(-3.2,-.6),-.025),.09,g.uniform(0,6)) for i in range(7)]
    camera((-.55,-5.4,1.75),(-.05,3,1.32),30);rendu('yv2',.1)
def piece(x0,x1,y0,y1,h,sol,mur=None,plaf=True,fond=True):
    m=mur or BL();boite(((x0+x1)/2,(y0+y1)/2,-.05),(x1-x0,y1-y0,.1),sol,0)
    boite((x0-.05,(y0+y1)/2,h/2),(.1,y1-y0,h),m,0);boite((x1+.05,(y0+y1)/2,h/2),(.1,y1-y0,h),m,0)
    if fond:boite(((x0+x1)/2,y1+.05,h/2),(x1-x0+.2,.1,h),m,0)
    if plaf:boite(((x0+x1)/2,(y0+y1)/2,h+.05),(x1-x0,y1-y0,.1),mat('plafond','#f7f2e8',rough=.95),0)
def macrame(p,r=.55,rz=0):
    m=mat('coton','#fff6e4','#ffffff',ech=40,rough=.95,bump=.5,bech=90);A=[]
    for i in range(11):q=r*(i+1)/11;A.append(tube([(q*math.cos(a)*(1+.012*math.sin(a*24+i*1.5)),-.01-.006*(i%2),q*math.sin(a)*(1+.012*math.sin(a*24+i*1.5))) for a in np.linspace(0,2*pi,97)],.013,m,6))
    for i in range(28):a=2*pi*i/28;A.append(tube([(.05*math.cos(a),0,.05*math.sin(a)),(r*math.cos(a+.25),0,r*math.sin(a+.25))],.006,m,5))
    for i in range(46):t=-1+2*i/45;x=r*.97*t;z=-r*math.sqrt(max(0,1-t*t*.94));L=.30+.34*(1-t*t);A.append(tube([(x,-.012,z),(x+.004,-.02,z-L*.5),(x*1.0+.006*math.sin(i*3),-.015,z-L)],[.007,.007,.011],m,5))
    return vide(p,(0,0,rz),1,A)
def yr1():
    neuf(1200,900,140);S=S_();S.cycles.max_bounces=9;ciel(JOUR,None,1.1);soleil((.35,.75,.55),4.6,(1,.90,.74),.03);ro=bois('merbau','#5f2412','#94452a',.4);te=bois()
    # chambre : lit contre le mur gauche, baie au fond (y=5.6)
    piece(-2.6,2.4,-1.6,5.6,3.1,mat('beton','#cdbfa9','#ded2be',ech=1.5,rough=.35,bump=.1),mat('mury','#cdb99a','#d8c7ab',ech=1.6,rough=.95,bump=.25,bech=9),True,False);en=BL();boite((-1.75,5.65,1.55),(1.7,.12,3.1),en,.0);boite((1.95,5.65,1.55),(.9,.12,3.1),en,0);boite((.3,5.64,2.78),(5.2,.15,.68),en,0)
    boite((.3,5.58,2.42),(4.2,.12,.14),ro,.02)
    for x in(-.9,-.22,.85,1.5):boite((x,5.62,1.2),(.09,.07,2.36),ro,.01)
    for x in(-.56,1.18):vitre((x,5.62,1.2),(.62,.01,2.3));boite((x,5.62,.08),(.7,.07,.14),ro,.01)
    rideau(-1.75,-.95,5.45,.03,2.36,'#d8cbb8');rideau(1.45,1.95,5.45,.03,2.36,'#d8cbb8')
    # tête de lit lattée
    boite((-2.55,1.6,.75),(.06,5.4,1.4),bois('noyer','#6b3f22','#94603a'),.01);[boite((-2.50,-1.0+i*.13,.78),(.05,.06,1.36),bois('noyer','#6b3f22','#94603a'),.008) for i in range(41)]
    lit((-1.15,1.75,0),pi/2,1.95,True,jete='#8a6656',cous='#8f6a5a');[boite((-2.25,y,.42),(.55,.75,.22),te,.02) for y in(.15,3.35)];macrame((-2.53,1.95,2.28),.52,pi/2)
    lanterne((-2.12,.25,2.05),.19,.50,1.0);lanterne((-2.12,3.35,2.05),.19,.50,1.0)
    # bureau, chaise, miroir à droite
    boite((2.08,2.9,.76),(.60,2.1,.06),te,.02);[boite((2.1,y,.37),(.5,.05,.74),te,.01) for y in(1.9,3.9)];chaise((1.42,2.75,0),-pi/2 if 0 else pi/2+pi,1.0);bo=plaque([[(x*1.0,y) for x,y in arche(0,.72,1.0,0)],[(x*.86,.05+y*.9) for x,y in arche(0,.72,1.0,0)][::-1]],.05,te,(2.36,2.9,1.12),(pi/2,0,-pi/2),.008);plaque([[(x*.86,.05+y*.9) for x,y in arche(0,.72,1.0,0)]],.01,mat('miroir','#e4ebea',rough=.01,metal=1),(2.37,2.9,1.12),(pi/2,0,-pi/2),.0);tour([(.05,0),(.075,.12),(.06,.12),(.001,.1)],mat('potb','#e9e0d2',rough=.7),(2.1,3.6,.79),24);poser(buisson(1),(2.1,3.6,.98),(0,0,0),.12)
    [boite((2.2,.45,.75+.45*i),(.4,1.1,.05),te,.01) for i in range(4)]
    # dehors : terrasse, piscine, jardin
    pelouse(-5,6,8.0,14,-.05,.07,2000);boite((.5,6.7,-.06),(9,2.0,.1),mat('solc','#ddd2c0','#ece4d6',ech=2,rough=.6),.02);boite((.5,9.2,-.03),(9,2.2,.06),eau_mat('eauz','#4fc3b8',.3,2),0);boite((.5,9.2,-.10),(9,2.2,.06),carrelage('fy','#0f8b80','#35b5a0','#0c4a48',.3,.006,caus=.7),0);massif([(-3+.62*i,11.4+.3*(i%2)) for i in range(13)],4,1.2);palmier((-.4,12.3,0),4,.05,1);palmier((1.6,12.5,0),3.6,.05,1,seed=8);boite((0,13.8,1.2),(14,.2,2.4),en,.02);chaise((1.05,6.5,0),.5,1)
    panneau((.6,-1.4,2.7),(-.6,2.5,.6),2.2,70,(1,.90,.78));panneau((.2,5.3,2.0),(-.4,2,.6),1.5,60,(1,.96,.9));camera((1.25,-1.30,1.62),(-.62,3.0,1.10),24);rendu('yr1',.35)
# ---------------------------------------------------------------- RUMAH JAMBU
def coulis(x,y,w=2.6,h=2.35,ouv=.35,ro=None,fond=True):
    ro=ro or bois('merbau','#6a2a14','#a0502e',.4);boite((x,y,h+.05),(w+.2,.14,.12),ro,.01)
    for q in(-w/2,-w/6,w/6,w/2):boite((x+q,y,h/2),(.09,.12,h),ro,.01)
    for q in(-w/3,w/3):vitre((x+q,y,h/2),(w/3-.05,.01,h));boite((x+q,y,.10),(w/3,.09,.18),ro,.01)
def facade_rj():
    en=BL();ro=bois('merbau','#6a2a14','#a0502e',.4)
    return en,ro
def frangeP(x0,x1,y,z,n=2600,l=.55,seed=0):  # frange de paille qui pend
    g=np.random.default_rng(seed);T=[];att=[];tv=[(-1,0,0),(1,0,0),(.7,0,-.5),(-.7,0,-.5),(.2,0,-1),(-.2,0,-1)]
    for i in range(n):
        L=l*g.uniform(.55,1.15);T.append((rot(g.uniform(-.25,.35),g.uniform(-.14,.14),g.uniform(-.6,.6))@np.diag([.011,1,L]),np.array([g.uniform(x0,x1),y+g.uniform(-.10,.10),z+g.uniform(-.03,.08)])));att+=[g.random()]*6
    v,f=lot(tv,[(0,1,2,3),(3,2,4,5)],T);poser(maille('fr',v,f,mat('paille','#8d6f42','#d9bd84',rough=.85,feuille=.12),False,att))
def liane(P,seed=0,fl=1,c=('#c4137e','#ff62bd'),r=.42):  # bougainvillier grimpant le long de P
    g=np.random.default_rng(seed);tube(P,[.05-.03*i/len(P) for i in range(len(P))],mat('ecorce','#4d3d30','#7d6852',ech=4,rough=.9,bump=1,bech=14),8)
    for i,p in enumerate(P):
        poser(buisson(i%4,900,.085,mat('jvb','#2b6a24','#7fb63e',rough=.4,feuille=.3)),(p[0]+g.uniform(-.1,.1),p[1]+g.uniform(-.08,.08),p[2]),(0,0,i),r*g.uniform(.75,1.05))
        if g.random()<fl:bougain((p[0]+g.uniform(-.15,.15),p[1]-.15,p[2]-.05),(r*.85,r*.6,r*.8),int(330*r/.42),i+seed,*c)
def jambu():
    en,ro=facade_rj();pq=bois('parquet','#7a4a30','#a56b48')
    boite((0,3.2,.12),(12,7,.24),mat('dallej2','#8c8a84','#a7a49b',rough=.9),.02);opus(-6,4.2,-.75,.9,.27,2.4);boite((.3,3.0,.26),(4.0,4.2,.05),pq,.0)
    # colonnes, pièce ouverte
    for x in(-2.0,2.55):boite((x,.85,1.75),(.34,.34,3.1),en,.02)
    boite((.3,.85,3.35),(5.0,.34,.5),en,.02);brq=mat('briquep','#9c4a2c','#c77a4d',rough=.9);m=carrelage('briques','#a34e2e','#c87650','#d8c4ac',.22,.012,rough=.9);
    b=[n for n in m.node_tree.nodes if n.type=='TEX_BRICK'][0];b.offset=.5;b.inputs['Row Height'].default_value=.075
    q=boite((-2.0,0,0),(1.75 and 4.2,3.0,.06),m,0);q.rotation_euler=(pi/2,0,pi/2);q.location=(-1.78,3.0,1.75)
    boite((.3,5.1,1.75),(4.4,.12,3.2),en,0);coulis(.35,5.0,2.3,2.2);boite((.35,5.03,1.1),(.72,.03,2.0),mat('noirch','#cfae7a',rough=.9,em=.25),0);lum((.35,4.4,2.6),30,(1,.8,.55),.2);rideau(-.62,-.35,4.92,.28,2.35,'#efe7da');rideau(1.05,1.32,4.92,.28,2.35,'#efe7da')
    boite((2.62,3.0,1.75),(.12,4.2,3.2),mat('sombre','#3a2f2a','#4a3d35',ech=3,rough=.8),0);pl=mat('bambou','#a87c48','#d0a468',rough=.7,onde=('BANDS',9,.5));boite((.3,3.0,3.36),(4.4,4.2,.06),pl,0);[boite((.3,1.2+i*.85,3.28),(4.4,.10,.12),ro,.01) for i in range(5)]
    lanterne((-.35,2.4,3.0),.30,.48,.7);lanterne((.95,2.8,3.05),.30,.48,.7)
    # salon : banc, table, pouf, tapis, échelle, macramé
    boite((2.15,3.0,.50),(.75,2.2,.42),bois(),.02);boite((2.12,3.0,.78),(.72,2.1,.14),tissu('gris','#8d8a86','#a19d98'),.04);boite((2.5,3.0,1.05),(.08,2.2,.55),bois(),.02);[coussin((2.32,y,1.03),(.45,.45,.2),tissu('moutarde','#c9a24a','#d4ae58'),(0,-1.1,0)) for y in(2.3,3.6)]
    boite((1.05,2.7,.62),(.75,1.0,.06),bois(),.02);[boite((1.05+a,2.7+b_,.44),(.08,.08,.32),bois(),.01) for a in(-.3,.3) for b_ in(-.4,.4)];tour([(.001,.0),(.62,.0),(.62,.02),(.001,.02)],mat('tapis','#efe4cc','#6b5238',rough=.95,onde=('RINGS',3.2,0)),(-.25,2.3,.285),48)
    po=tissu('brun','#4a3230','#5a3e3a');boite((-1.2,2.6,.45),(.85,.85,.36),po,.12);boite((-1.55,2.6,.80),(.28,.85,.6),po,.12);coussin((-1.35,2.55,.85),(.42,.42,.18),tissu('moutarde','#c9a24a','#d4ae58'),(0,1.1,0))
    for x in(-.9,-.55):boite((-1.62+.0*x,3.7+x+.75,1.1),(.05,.05,1.75),bois(),.01,(0,-.12,0))
    [boite((-1.66+.03*i,3.72,.5+i*.32),(.04,.4,.04),bois(),.01) for i in range(5)];macrame((-1.72,1.9,2.0),.26,pi/2)
    # façade gauche
    boite((-4.6,1.15,1.75),(5.0,.14,3.3),en,0);ouv=(-3.5,1.02);boite((ouv[0],1.06,1.35),(2.0,.03,2.2),mat('vitren','#3a4446','#5c6a6a',ech=1,rough=.06,coat=1),0);coulis(ouv[0],1.0,2.0,2.3);rideau(ouv[0]-.85,ouv[0]-.45,1.0,.3,2.35,'#efe7da')
    # toit de paille
    paille((-7,-.35,3.25),(3.9,-.35,3.25),(3.9,3.2,5.4),(-7,3.2,5.4),n=16000,rangs=16,l=.6);frangeP(-7,3.9,-.38,3.30,5200,.62)
    pelouse(-7,9,-7,-.75,0,.07,2300);boite((7.2,2,1.1),(6.5,.2,2.2),en,.02)
    # dalles sculptées
    d=mat('dallep','#b8a588','#d6c6a8',ech=4,rough=.9,bump=.4,bech=20);fl_=mat('caillou','#4a4a4a',rough=.7)
    for i in range(10):
        x=-3.9+.92*i;boite((x,-1.25-.02*i,.045),(.55,.75,.08),d,.02);[boule((x+.10*math.cos(a),-1.25-.02*i+.10*math.sin(a),.085),(.045,.025,.01),fl_,(0,0,a),n=2) for a in np.linspace(0,2*pi,6)[:-1]]
    for x,y in((-1.35,-2.25),(-1.6,-3.2)):boite((x,y,.045),(.95,.72,.08),d,.02);[boule((x+.10*math.cos(a),y+.10*math.sin(a),.085),(.045,.025,.01),fl_,(0,0,a),n=2) for a in np.linspace(0,2*pi,6)[:-1]]
    # bougainvilliers
    liane([(-2.75,-1.0,.1),(-2.85,-.95,.9),(-2.75,-.9,1.7),(-2.6,-.85,2.4),(-2.2,-.75,2.95)],3,.35,r=.40);liane([(-2.2,-.75,3.1),(-1.7,-.78,3.2),(-1.25,-.85,3.1),(-.95,-.9,2.75),(-.75,-.92,2.4)],5,1,r=.36);liane([(-3.4,-.7,3.0),(-4.1,-.7,3.1),(-4.8,-.7,3.0)],8,1,r=.4)
    liane([(3.6,-.6,.1),(3.75,-.6,1.0),(3.7,-.55,1.9),(3.9,-.55,2.7),(4.3,-.5,3.3)],12,1,('#f4f0e6','#ffffff'),r=.45);massif([(3.4+.6*i,.4-.3*(i%2)) for i in range(7)],3,1.0);palmier((6.2,3.5,0),5.5,.08,.3);tour([(.30,0),(.40,.3),(.42,.42),(.36,.42),(.001,.36)],mat('jarre','#4f5a36','#7a5a3a',ech=4,rough=.7),(2.95,-.35,.0),40);poser(touffe('sabre',1,22,1,.13),(2.95,-.35,.38),(0,0,0),.85)
    jungle(8.5,2.5,20,4.6,1.8,0,3,.3);massif([(4.2+.6*i,-2.2-.7*(i%3)) for i in range(4)],14,.7)
def rj1():
    neuf(1200,900,95);jour((.35,-.62,.72),4.4,.6,.85,ech=2.2);jambu();tour([(.36,0),(.55,.35),(.60,.42),(.54,.45),(.001,.36)],mat('terrecuite','#a4532f','#c4724a',ech=6,rough=.8),(-3.0,-3.35,.0),40);poser(buisson(2),(-3.0,-3.35,.52),(0,0,0),.55);bougain((-2.9,-3.5,.8),(.35,.3,.22),200,3);camera((-.10,-6.15,1.75),(.02,1.0,1.58),27);rendu('rj1',.15)
def resj():neuf(1080,1920,95);jour((.35,-.62,.72),4.4,.6,.85,ech=2.2);jambu();camera((-.25,-6.2,1.75),(-.15,1.0,1.92),30);rendu('res-j',.15)
def rj2():
    neuf(1200,900,95);jour((.45,-.62,.62),4.2,.4,.85);en,ro=facade_rj();boite((0,3.2,.12),(9,5,.24),mat('dallej2','#8c8a84','#a7a49b',rough=.9),0);opus(-3.4,4.4,-1.6,1.0,.26,2.6);pelouse(-5,-3.4,-3,1,0,.08);pelouse(-5,5,-5,-1.6,0,.08)
    plaque([[(-4,.2),(4.4,.2),(4.4,3.9),(-4,3.9)],[(-.95,.25),(2.25,.25),(2.25,2.72),(-.95,2.72)]],.18,en,(0,1.0,0));coulis(.65,1.0,3.0,2.7);boite((3.6,-.2,1.9),(.35,2.4,3.4),en,.02)
    # chambre derrière
    piece(-1.6,3.0,1.15,5.2,3.2,bois('parquet','#7a4a30','#a56b48'),en);[setattr(o,'location',o.location) for o in ()];lit((1.0,3.5,.05),0,1.7,True,jete='#d9c9b0');lum((.7,3.0,2.8),75,(1,.82,.60),.25);tour([(.08,0),(.13,.22),(.06,.42),(.05,.42),(.001,.3)],mat('potb','#e9e0d2',rough=.7),(-.45,3.6,.05),24);g=np.random.default_rng(3);[tube([(-.45,3.6,.4),(-.45+g.uniform(-.12,.12),3.6+g.uniform(-.1,.1),.9),(-.45+g.uniform(-.3,.3),3.6+g.uniform(-.2,.2),1.25)],[.004,.004,.012],mat('pampa','#d9b98a',rough=.95),5) for i in range(16)]
    rideau(-.80,-.35,1.25,.3,2.68,'#e9e1d4');rideau(1.65,2.1,1.25,.3,2.68,'#e9e1d4')
    lanterne((1.05,.0,3.55),.42,.62,.8);frangeP(-4,1.3,-.55,3.75,3800,.85,3);frangeP(1.3,4.3,-.55,3.95,1600,.6,4);paille((-5,-.6,3.7),(5,-.6,3.7),(5,2.4,5.4),(-5,2.4,5.4),n=4000);bougain((2.5,-.65,3.15),(.5,.35,.38),420,2);poser(buisson(1),(2.8,-.5,3.45),(0,0,0),.4)
    lanterne((-1.75,.72,2.35),.10,.20,.9)
    po=tissu('brun','#4a3230','#5a3e3a');boite((-1.45,.25,.46),(.85,.8,.36),po,.12);boite((-1.45,.58,.78),(.85,.28,.6),po,.12)
    massif([(-2.6+.4*(i%3),-1.0-.35*(i//3)) for i in range(9)],4,1.0,False);poser(touffe('banane',2,11,1.3,.20),(-2.5,-.9,0),(0,0,1),1.3);poser(touffe('banane',4,11,1.3,.20),(-2.0,-1.5,0),(0,0,2),1.0);[bougain((-2.4+.35*i,-1.2,1.05+.15*(i%2)),(.05,.05,.11),50,i,'#a80f1a','#ff4a3a') for i in range(4)];rocher((-1.35,-1.75,.1),(.22,.2,.2),mat('galetc','#c9b48c','#e4d3b0',ech=2,rough=.9),2,.1)
    boite((.65,.35,.275),(.9,.5,.03),tissu('paill2','#8a5a40','#7a4c34'),.01);camera((-.35,-5.4,1.75),(.05,1.0,1.72),30);rendu('rj2',.25)
def rj3():
    neuf(1200,900,140);S=S_();S.cycles.max_bounces=9;ciel(JOUR,None,1.0);no=bois('noyer','#6b3f22','#94603a');piece(-2.3,2.3,-2.4,3.0,3.0,bois('parquet','#7a4a30','#a56b48'),BL())
    lit((0,1.55,0),0,1.95,False,jete='#d8c4a2',h=.44,cous=None);boite((0,1.45,.16),(2.6,2.8,.18),no,.03);boite((0,2.88,.68),(2.1,.08,.75),no,.02);[coussin((x,2.42,.92),(.62,.42,.2),tissu('beige','#cdb79b','#c2ab8e'),(1.0,0,0)) for x in(-.55,0,.55)]
    for x in(-1.42,1.42):boite((x,2.62,.42),(.46,.42,.36),no,.02);[boite((x+a,2.62+b,.12),(.04,.04,.24),no,.01) for a in(-.18,.18) for b in(-.15,.15)];boite((x,2.40,.42),(.40,.01,.14),bois(),.004);lanterne((x,2.55,1.72),.15,.28,1.1)
    # rosaces de rotin
    ra=mat('rotinc','#b58a58','#e0bd8a',ech=20,rough=.7)
    for x,z,r in((.10,2.05,.25),(-.22,1.72,.18),(.22,1.68,.15)):[tube([(x+.05*math.cos(a),2.95,z+.05*math.sin(a)),(x+r*math.cos(a),2.93,z+r*math.sin(a))],.006,ra,5) for a in np.linspace(0,2*pi,37)[:-1]];[tube([(x+q*r*math.cos(a),2.93,z+q*r*math.sin(a)) for a in np.linspace(0,2*pi,49)],.008,ra,6) for q in(.25,.55,.8)]
    # porte à lattes à droite, fenêtre, salle de bain sombre à gauche
    boite((2.27,-.15,1.15),(.07,1.35,2.3),no,.01);[boite((2.22,-.72+i*.115,1.15),(.05,.05,2.1),bois('merbau','#5f2412','#94452a'),.008) for i in range(11)];boite((2.29,1.75,1.75),(.05,1.05,.95),mat('jourf','#dff0fa',em=2.2),0);[boite((2.24,1.75,1.30+.065*i),(.03,1.05,.012),mat('store','#f4f4f0',rough=.6),0,(0,.5,0)) for i in range(15)];[boite((2.24,1.75,z),(.08,1.15,.06),BL(),.01) for z in(1.25,2.25)]
    boite((-2.27,.2,1.12),(.05,1.15,2.25),mat('noirsdb','#1d2124','#33393c',ech=3,rough=.25),0);[boite((-2.24,y,1.12),(.08,.09,2.28),no,.01) for y in(-.40,.80)];boite((-2.24,.2,2.28),(.08,1.28,.09),no,.01)
    tour([(.08,0),(.13,.22),(.06,.42),(.05,.42),(.001,.3)],mat('potb','#e9e0d2',rough=.7),(-1.92,2.6,0),24);g=np.random.default_rng(3);[tube([(-1.92,2.6,.4),(-1.92+g.uniform(-.12,.12),2.6+g.uniform(-.1,.1),.8),(-1.92+g.uniform(-.28,.28),2.6+g.uniform(-.2,.2),1.1)],[.004,.004,.013],mat('pampa','#d9b98a',rough=.95),5) for i in range(20)]
    panneau((0,-2.2,2.7),(0,1.5,.4),2.6,95,(1,.92,.82));camera((-.05,-2.25,1.55),(0,2.2,1.02),23);rendu('rj3',.3)
def sr1():
    neuf(1200,900,140);ciel(JOUR,None,1.0);te=bois();en=mat('enduitb','#e2d3ba','#eadfca',ech=1.6,rough=.95,bump=.25,bech=9);piece(-2.8,2.6,-3,2.2,3.2,mat('beton','#cdbfa9','#ded2be',ech=1.5,rough=.35),en);boite((-.1,2.08,.98),(5.4,.22,.07),te,.015);boite((-.1,2.12,.5),(5.4,.12,.95),en,0)
    # arche lumineuse
    P=[(.45,2.13,1.02+q) for q in(0,.2,.4,.6)]+[(-.85+1.3*math.cos(a),2.13,1.75+1.05*math.sin(a)) for a in np.linspace(0,pi,40)]+[(-2.15,2.13,1.02)];tube(P,.016,mat('led','#ffb868',em=5),8);[lum((x,2.0,z),5,(1,.74,.45),.1) for x,_,z in P[2:-1:6]]
    for x,rz in((-1.05,0),(1.15,0)):lit((x,.95,0),0,1.25,True,jete='#dcc6a0',ox=1)
    # coussins à franges
    f=mat('frange','#dcc08c','#f0dcb4',ech=30,rough=.95,bump=.5,bech=70)
    for x in(-1.15,1.05):
        o=[coussin((0,0,0),(.52,.52,.20),f)];g=np.random.default_rng(3)
        for k in range(120):s=k%4;t=g.uniform(-.24,.24);p=[(t,-.25),(t,.25),(-.25,t),(.25,t)][s];d=[(0,-1),(0,1),(-1,0),(1,0)][s];o.append(tube([(p[0],p[1],0),(p[0]+d[0]*.05+g.uniform(-.01,.01),p[1]+d[1]*.05,g.uniform(-.02,.02))],.0035,f,4))
        vide((x,1.18,.92),(1.05,0,.12),1,o)
    lanterne((.98,1.75,2.1),.17,.42,1.2,'poire');guerid((.05,1.7,0),.52,.22);tour([(.04,0),(.065,.10),(.05,.10),(.001,.08)],mat('potb','#e9e0d2',rough=.7),(.05,1.7,.52),24);poser(touffe('banane',3,9,.5,.09),(.05,1.7,.60),(0,0,0),.65)
    panneau((-2.4,-2.2,2.4),(0,1,.6),2.2,95,(1,.95,.88));camera((-.25,-1.95,1.52),(-.10,1.6,1.12),27);rendu('sr1',.3)
def sr2():
    neuf(1200,900,140);ciel(JOUR,None,1.0);te=bois();piece(-2.2,2.8,-2.5,2.0,3.1,mat('terrazzo','#cfc6b8','#e6dfd3',ech=26,rough=.4),BL());tz=mat('terrz','#d9c9ae','#f0e6d2',ech=60,rough=.35,det=2)
    boite((-.75,1.55,.82),(2.9,.90,.12),tz,.02);boite((-.75,1.6,.40),(2.7,.75,.05),te,.01);boite((.80,1.25,.62),(.14,1.5,1.24),BL(),.01);boite((.80,1.25,1.26),(.22,1.6,.06),te,.01)
    # vasque ovale, robinet laiton
    b=tour([(.001,.03),(.18,.03),(.26,.09),(.31,.17),(.325,.17),(.28,.07),(.2,.0),(.001,0)],mat('porcel','#ffffff',rough=.08,coat=1),(-.45,1.45,.88),64);b.scale=(1.35,.85,1);cu=mat('laiton','#b98a3e',rough=.22,metal=1);tube([(-.45,1.84,.88),(-.45,1.84,1.24),(-.45,1.80,1.27),(-.45,1.62,1.27),(-.45,1.60,1.22)],.018,cu,12);tube([(-.45,1.84,1.20),(-.36,1.84,1.24)],.010,cu,10);tour([(.03,0),(.001,.004)],cu,(-.45,1.45,.915),24)
    # miroir galet
    P=[((.36+.05*math.sin(2*a+.6)+.02*math.sin(3*a))*math.cos(a)*1.0,(.50+.04*math.sin(2*a+.6))*math.sin(a)) for a in np.linspace(0,2*pi,60,endpoint=False)];plaque([P],.012,mat('miroir','#e4ebea',rough=.01,metal=1),(-.55,1.955,1.88),(pi/2,0,0),0);tube([(-.55+x,1.94,1.88+z) for x,z in P+[P[0]]],.042,te,10)
    # lampe bois blanchi
    tour([(.02,.0),(.05,-.05),(.07,-.14),(.14,-.24),(.145,-.34),(.13,-.34),(.05,-.14),(.001,-.05)],mat('boisbl','#d9c4a0','#f0e2c8',ech=5,rough=.7,stretch=(1,1,5)),(.18,1.55,2.02),40);tube([(.18,1.55,2.0),(.18,1.55,3.1)],.006,mat('corde','#9a7a52',rough=.9),6);boule((.18,1.55,1.72),(.05,.05,.06),mat('ampoule1','#ffcf8a',em=16),n=3);lum((.18,1.55,1.62),22)
    # serviettes roulées, plateau, savon
    tour([(.001,.0),(.36,.0),(.38,.03),(.36,.03),(.35,.015),(.001,.015)],mat('osier','#b07a3c','#e0b878',ech=22,rough=.7,onde=('RINGS',14,.6),bump=.8,bech=60),(-1.55,1.35,.885),48);w=tissu('eponge','#ffffff','#f4f1ea')
    for i,(x,y,z) in enumerate([(-1.62,1.25,.99),(-1.55,1.46,.99),(-1.58,1.36,1.15)]):
        pr=[(.022+.0052*t*4,t) for t in np.linspace(0,4.2,44)];q=[tube([(-.20,0,0),(.20,0,0)],.088,w,24),tube([(.202,r*math.cos(t*2*pi),r*math.sin(t*2*pi)) for r,t in pr],.006,tissu('eponge2','#e3ddd0','#d9d2c4'),5)];vide((x,y,z),(0,0,.35),1,q)
    fleur((-1.36,1.18,1.02),.09,.3);tour([(.001,0),(.035,0),(.035,.15),(.012,.17),(.012,.2),(.001,.2)],mat('flacon','#3a2416',rough=.15,coat=1),(.12,1.62,.885),24);tour([(.001,0),(.035,0),(.035,.15),(.012,.17),(.012,.2),(.001,.2)],mat('flacon2','#6a4a2a',rough=.15,coat=1),(.24,1.68,.885),24)
    # wc discret derrière le muret, plante
    tour([(.001,0),(.14,0),(.17,.2),(.21,.38),(.22,.42),(.001,.42)],mat('porcel','#ffffff',rough=.08,coat=1),(1.55,1.45,0),40);tour([(.12,0),(.17,.3),(.14,.3),(.001,.26)],mat('terrecuite','#b5613a','#d07f52',ech=6,rough=.8),(2.35,1.55,0),32);poser(touffe('banane',3,11,1.0,.16),(2.35,1.55,.28),(0,0,1),1.15)
    boite((2.79,.4,1.9),(.03,1.2,1.2),mat('jourf','#eaf5fb',em=2.6),0);panneau((.8,-2.3,2.6),(-.5,1.5,1.2),2.0,75,(1,.96,.9));boite((.3,-2.55,1.5),(5.2,.1,3.1),BL(),0);camera((-.42,-1.35,1.78),(-.22,1.8,1.36),27);rendu('sr2',.3)
if __name__=='__main__':
    for a in sys.argv[1:]:globals()[a]()
