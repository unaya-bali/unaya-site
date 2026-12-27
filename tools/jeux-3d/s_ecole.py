# « L'école Unaya » (idée 39) : scènes des leçons. Q=.45 python3 s_ecole.py hote noir mcb clim gaz chlore enfant
import villa
from villa import *
from s_table import fleur
from perso import peau,tete,main
_r=rendu
def sans(f):  # joue une scène de villa.py sans la calculer, pour y ajouter des choses
    villa.rendu=lambda *a,**k:None
    f();villa.rendu=_r
def pers(p,rz=0,haut='#5a2f4e',bas='#2e2a30',s=1,geste='salut',coupe='chignon',pk=None,ori=0,ceint='#d2a48c',jupe=True,chev='#1b120e'):
    pk=pk or peau();h=tissu('h'+haut,haut,haut);b=mat('b'+bas,bas,bas,ech=40,rough=.85,bump=.2,bech=160);L=[]
    if jupe:L.append(corps([((0,0,.98),(0,.0,.86),.150,.165),((0,0,.86),(0,.0,.12),.160,.130),((0,-.03,.5),(.03,-.06,.12),.125,.11)],b,.013,5))
    else:L.append(corps([((0,0,.98),(0,0,.90),.145,.150),((-.075,0,.88),(-.085,0,.42),.092,.068),((.075,0,.88),(.085,0,.42),.092,.068)]+([((-.085,0,.42),(-.085,0,.10),.066,.055),((.085,0,.42),(.085,0,.10),.066,.055)] if bas!='#2f7fb5' else []),b,.012,5))
    if geste=='salut':br=[((-.14,0,1.38),(-.255,-.03,1.15),.060,.052),((-.255,-.03,1.15),(-.050,-.215,1.25),.049,.036),((.14,0,1.38),(.255,-.03,1.15),.060,.052),((.255,-.03,1.15),(.050,-.215,1.25),.049,.036)]
    else:br=[((-.14,0,1.38),(-.20,.0,1.14),.056,.046),((-.20,0,1.14),(-.20,-.03,.96),.043,.033),((.14,0,1.38),(.24,-.02,1.16),.056,.046),((.24,-.02,1.16),(.26,-.10,1.0),.043,.033)]
    L.append(corps([((0,0,1.02),(0,0,1.12),.132,.120),((0,-.01,1.12),(0,-.015,1.29),.122,.134),((-.10,0,1.37),(.10,0,1.37),.078,.078),((0,0,1.02),(0,0,.92),.146,.158)]+([((-.05,-.06,1.27),(.05,-.06,1.27),.070,.070)] if jupe else [])+(br if geste=='salut' else [br[0],br[2]]),h,.011,5))
    if geste!='salut':L.append(corps([br[1],br[3]],pk,.009,4));L.append(main((-.20,-.035,.955),(0,-.1,-1),pk,.95));L.append(main((.26,-.105,.995),(0,-.3,-1),pk,.95))
    else:L.append(main((-.026,-.225,1.265),(.12,-.12,1),pk,.98));L.append(main((.026,-.225,1.265),(-.12,-.12,1),pk,.98))
    if ceint:L.append(tour([(.150,-.04),(.158,-.03),(.158,.03),(.150,.04)],tissu('ct'+ceint,ceint,ceint),(0,0,1.035),40))
    L.append(corps([((0,-.005,1.42),(0,-.01,1.53),.052,.050)],pk,.009,3))
    if bas=='#2f7fb5':L.append(corps([((-.085,0,.44),(-.085,0,.10),.062,.050),((.085,0,.44),(.085,0,.10),.062,.050)],pk,.010,4))
    for x in(-.075,.075):
        L.append(corps([((x,0,.12),(x,0,.05),.05,.042),((x,-.02,.05),(x,-.16,.035),.038,.032)],pk,.008,3));L.append(boite((x,-.09,.012),(.078,.24,.022),mat('claq','#8a4a2a',rough=.6),.01))
    L.append(tete((0,-.02,1.615),ori,1.12,pk,chev=chev,coupe=coupe,sourire=1.8))
    if geste=='salut':L.append(fleur((-.118,-.06,1.66),.05,0,r=(1.0,0,-.9)) or vide())
    return vide(p,(0,0,rz),s,[o for o in L if o])
def hote():
    sans(rj1);panneau((2.4,-6.2,2.6),(.9,-3.2,1.2),1.6,45,(1,.94,.86))
    pers((.92,-3.35,.02),.12,ori=.02);camera((-.05,-6.3,1.55),(.12,1.0,1.42),29);_r('ec-hote',.15)
def eteint(k=0):
    for o in S_().objects:
        if o.type=='LIGHT' and o.data.type!='SUN':o.data.energy*=k
    for m in bpy.data.materials:
        if m.node_tree:
            for n in m.node_tree.nodes:
                if n.type=='BSDF_PRINCIPLED':n.inputs['Emission Strength'].default_value*=k
                if n.type=='EMISSION':n.inputs['Strength'].default_value*=k
def noir():
    neuf(1200,900,130);nuitciel();suma(True);eteint(0);lum((9.0,12.2,1.0),14,(1,.68,.34),.06);camera((3.0,-4.6,2.3),(4.4,6.4,.95),24);_r('ec-noir',2.0)
def mcb():
    neuf(1200,900,110);ciel([(0,'#26314e'),(1,'#141b33')],None,.55);S_().cycles.max_bounces=7
    mu=mat('murn','#cfc3b0','#dfd4c2',ech=2,rough=.95,bump=.3,bech=9);boite((0,.1,1.5),(6,.2,4),mu,0)
    g=mat('gr','#d9dcdd',rough=.4);no=mat('no','#1c1d20',rough=.4);bl=mat('bl','#f4f4f1',rough=.35,coat=.4)
    # compteur PLN
    boite((-.62,-.09,1.72),(.52,.18,.80),bl,.03);plaque([[(-.84,1.62),(-.40,1.62),(-.40,2.04),(-.84,2.04)]],.02,mat('fe','#9fb4b8',rough=.05,coat=1),(0,-.18,0),(pi/2,0,0),.01)
    boite((-.62,-.20,1.90),(.32,.012,.12),mat('lcd','#8fa57f',rough=.2,em=.35),.004);[boite((-.74+i*.055,-.207,1.90),(.030,.006,.066),no,.003) for i in range(5)]
    for i in range(12):boite((-.76+.093*(i%4),-.195,1.72-.075*(i//4)),(.062,.022,.048),mat('tch','#e4e6e6',rough=.5),.008)
    boule((-.44,-.19,1.42),(.016,.012,.016),mat('ledr','#ff3020',em=8),n=3)
    # coffret : cadre, porte ouverte, 4 disjoncteurs dont un baissé
    x0=.02;boite((x0+.46,-.02,1.62),(1.02,.05,.74),bl,.02)
    for a,b,c,d in((x0+.46,1.975,1.02,.05),(x0+.46,1.265,1.02,.05)):boite((a,-.10,b),(c,.16,d),bl,.012)
    for x in(x0-.03,x0+.95):boite((x,-.10,1.62),(.05,.16,.74),bl,.012)
    p=boite((0,0,0),(.98,.02,.72),mat('porte','#8fa3aa',rough=.08,trans=.7,coat=1),.012);p.location=(x0+.97+.17,-.62,1.62);p.rotation_euler=(0,0,-1.22)
    boite((x0+.46,-.06,1.62),(.86,.04,.05),g,.004)
    for i in range(4):
        x=x0+.16+i*.2;bas=i==1;boite((x,-.11,1.62),(.175,.12,.36),mat('mc','#eceeed',rough=.35),.012);boite((x,-.18,1.62),(.10,.04,.17),mat('mc2','#c9cdce',rough=.4),.008)
        l=boite((x,-.225,1.565 if bas else 1.675),(.082,.085,.040),mat('lev','#e2572f' if 0 else '#17181b',rough=.35),.01,(.5 if bas else -.5,0,0))
        boite((x,-.181,1.625),(.05,.004,.022),mat('vert' if not bas else 'rouge','#2fae5a' if not bas else '#e23a22',rough=.3,em=1.2),.002);boite((x,-.172,1.755),(.10,.004,.028),mat('etq','#3f6fb0',rough=.5),.002)
        tube([(x,-.08,1.44),(x+.01,-.07,1.32),(x+.02*(i-1.5),-.06,1.27)],.013,mat('fil%d'%(i%2),('#1f2430','#2f6fd0')[i%2],rough=.5),8)
    # main avec téléphone-lampe
    pk=peau();boite((1.52,-1.05,1.20),(.20,.03,.40),mat('tel','#22232a',rough=.2,coat=1),.02,(.35,-.35,.35));corps([((1.95,-1.25,.75),(1.60,-1.10,1.05),.07,.052)],tissu('mche','#5a2f4e','#5a2f4e'),.01,4);main((1.585,-1.10,1.07),(-.25,.1,1),pk,1.5)
    d=bpy.data.lights.new('torche','SPOT');d.energy=95;d.spot_size=1.15;d.spot_blend=.7;d.shadow_soft_size=.03;d.color=(1,.96,.88);o=bpy.data.objects.new('torche',d);S_().collection.objects.link(o);o.location=(1.0,-2.0,1.35);o.rotation_euler=(V((.10,0,1.66))-V((1.0,-2.0,1.35))).to_track_quat('-Z','Y').to_euler()
    camera((.20,-2.35,1.62),(.17,0,1.62),36);_r('ec-mcb',.5)
def clim():
    sans(rj3);bl=mat('cl','#fbfbf9',rough=.28,coat=.5);x=.42
    corps([((x-.52,2.86,2.62),(x+.52,2.86,2.62),.115,.115),((x-.52,2.90,2.72),(x+.52,2.90,2.72),.10,.10),((x-.52,2.92,2.56),(x+.52,2.92,2.56),.10,.10)],bl,.014,4);boite((x,2.755,2.535),(.98,.05,.035),mat('fente','#4a4f52',rough=.5),.01,(.5,0,0));boule((x+.44,2.742,2.62),(.010,.008,.010),mat('ledv','#30d060',em=6),n=2)
    w=mat('goutte','#58b4d8',rough=.05,trans=.35,coat=1)
    for i,(z,s) in enumerate([(2.44,.020),(2.20,.024),(1.86,.026),(1.42,.026),(1.10,.022)]):boule((x+.12+.004*i,2.72-.05*i,z),(s*1.25,s*1.25,s*2.5),w,n=3)
    for i in range(5):boule((x-.30+.17*i,2.735,2.50),(.017,.017,.028),w,n=3)
    tour([(.001,0),(.15,0),(.19,.30),(.205,.31),(.195,.32),(.14,.02),(.001,.02)],mat('seau','#2f8fb0',rough=.35),(-1.0,.18,.42),40);camera((-.30,-1.6,1.62),(.20,2.7,1.72),33);_r('ec-clim',.3)
def gaz():
    neuf(1200,900,130);S_().cycles.max_bounces=9;ciel(JOUR,None,1.0);te=bois();piece(-2.4,2.4,-2.6,1.6,3.0,mat('carr','#b9a990','#cfc1a8',ech=3,rough=.35),BL())
    ca=carrelage('zel','#dfe7e0','#f2f5ef','#c9ccc4',.12,.005,rough=.2);boite((0,1.56,1.32),(4.8,.06,.80),ca,0)
    boite((0,1.15,.90),(4.8,.86,.07),mat('plan','#e9e2d4','#f5f0e6',ech=50,rough=.3,det=2),.012)
    # meubles : portes à gauche, niche ouverte au milieu, portes à droite
    for x0,x1 in((-2.4,-.42),(.62,2.4)):
        boite(((x0+x1)/2,1.2,.45),(x1-x0,.72,.84),te,.01);n=3 if x1-x0>1.8 else 3
        for i in range(n):w=(x1-x0)/n;boite((x0+w*(i+.5),.83,.45),(w-.03,.03,.78),te,.012);boite((x0+w*(i+.5)+w*.32,.80,.62),(.018,.03,.16),mat('laiton','#b98a3e',rough=.22,metal=1),.006)
    boite((.1,1.5,.45),(1.05,.05,.84),mat('fondn','#5a4030',rough=.8),0)
    # bouteille de gaz 12 kg : corps, col, poignée, détendeur, tuyau
    ro=mat('bout','#d6457e',rough=.32,coat=.6);gx=.10;gy=1.02;tour([(.001,0),(.13,0),(.145,.03),(.145,.05),(.175,.08),(.18,.14),(.18,.40),(.165,.50),(.10,.555),(.05,.565),(.001,.57)],ro,(gx,gy,.0),64)
    tour([(.115,.52),(.12,.52),(.12,.655),(.108,.665),(.108,.52)],mat('col','#c23c70',rough=.4),(gx,gy,0),48);la=mat('lait2','#c9a04a',rough=.25,metal=1);tour([(.022,.55),(.022,.62),(.001,.62)],la,(gx,gy,0),20)
    corps([((gx,gy,.665),(gx,gy,.70),.040,.030),((gx,gy,.70),(gx-.07,gy-.05,.705),.022,.018)],mat('det','#2b2d31',rough=.35),.006,3);tube(courbe([(gx-.07,gy-.05,.705),(gx-.20,gy-.16,.60),(gx-.24,gy-.05,.42),(gx-.24,gy+.25,.55),(gx-.20,gy+.35,.84)],10)[:32],.016,mat('tuy','#e8762c',rough=.5),12)
    # plaque de cuisson, casserole, boutons
    ac=mat('acier','#c9cdd0',rough=.22,metal=1);boite((.10,1.12,.955),(.98,.52,.05),ac,.012);no=mat('fonte','#1d1d20',rough=.6)
    for x in(-.15,.35):tour([(.03,0),(.06,.0),(.06,.02),(.03,.02)],no,(x,1.16,.98),32);[tube([(x+.05*math.cos(a),1.16+.05*math.sin(a),1.015),(x+.15*math.cos(a),1.16+.15*math.sin(a),1.015),(x+.15*math.cos(a),1.16+.15*math.sin(a),.98)],.008,no,6) for a in np.linspace(0,2*pi,5)[:-1]];o=tour([(.001,0),(.028,0),(.026,.03),(.001,.03)],no,(x,.85,.955),24,(pi/2,0,0))
    tour([(.001,0),(.13,0),(.145,.02),(.145,.15),(.152,.155),(.138,.155),(.135,.02),(.001,.02)],mat('cass','#b8483a',rough=.2,coat=1),(-.15,1.16,1.02),48);tube([(-.15-.14,1.10,1.13),(-.52,.98,1.15)],.014,te,10)
    # interrupteur au mur, plante, planche, fenêtre
    boite((1.05,1.52,1.42),(.13,.03,.13),mat('int','#fbfbf8',rough=.3),.01);boite((1.05,1.50,1.42),(.055,.02,.075),mat('int2','#e9e9e4',rough=.3),.006,(.12,0,0))
    boite((-1.45,1.50,1.18),(.36,.03,.50),te,.05,(-.12,0,0));tour([(.09,0),(.12,.18),(.10,.18),(.001,.16)],mat('terrecuite','#b5613a','#d07f52',ech=6,rough=.8),(1.75,1.25,.935),32);poser(touffe('banane',3,11,.55,.10),(1.75,1.25,1.10),(0,0,0),.8);[boule((-1.05+.13*i,1.2+.04*(i%2),1.0),(.055,.055,.055),mat('citron','#9ac23c','#c7d84a',rough=.35,bump=.2,bech=80),n=4) for i in range(3)]
    [boite((x,1.50,2.05),(1.35,.18,.05),te,.01) for x in(-1.45,1.55)];[tour([(.001,0),(.06,0),(.07,.05),(.06,.12),(.05,.12),(.001,.10)],mat('tas%d'%i,c,rough=.3,coat=.5),(x,1.48,2.075),24) for i,(x,c) in enumerate([(-1.8,'#e9e0d2'),(-1.55,'#7fa38a'),(-1.3,'#c98563'),(-1.05,'#e9e0d2'),(1.3,'#c98563'),(1.6,'#e9e0d2'),(1.9,'#7fa38a')])]
    panneau((-1.6,-2.3,2.6),(.1,1.1,.6),2.4,95,(1,.96,.9));camera((.05,-1.75,1.35),(.10,1.4,.88),27);_r('ec-gaz',.25)
def chlore():
    neuf(1200,900,100);jour((-.55,-.5,.68),4.5,.5,.8,ech=2.2)
    P=[(-7,1.6),(7,1.6),(7,7.5),(-7,7.5)];piscine(P,.06,1.25,.35,fond=carrelage('fs','#1f9fa6','#4cc0bd','#a8dcd4',.24,.007,caus=.8),niv=-.08,eau=eau_mat('eaus','#b9f1ee',.22,2.2))
    deck(-7,7,-3.2,1.25,.09);b1=mat('seaub','#f3f4f2',rough=.35,coat=.3);b2=mat('bidon','#2a62b8',rough=.35,coat=.3);ro=mat('dang','#e2572f',rough=.5)
    # seau de chlore ouvert (granulés), couvercle posé à côté ; bidon d'acide fermé, plus loin
    x,y=-.62,-.25;tour([(.001,0),(.21,0),(.245,.46),(.262,.46),(.262,.49),(.245,.50),(.235,.49),(.20,.03),(.001,.03)],b1,(x,y,.10),64);tour([(.001,.40),(.12,.405),(.23,.37)],mat('gran','#ffffff','#e6ebec',ech=90,rough=.9,bump=1.2,bech=130),(x,y,.10),48);tour([(.001,0),(.27,0),(.27,.03),(.24,.045),(.001,.045)],b1,(x-.62,y-.30,.10),64)
    plaque([[(-.13,-.10),(.13,-.10),(.13,.12),(-.13,.12)]],.006,ro,(x,y-.232,.36),(pi/2-.075,0,0),.004);plaque([[(0,.085),(-.085,-.06),(.085,-.06)]],.008,mat('jaun','#ffd23f',rough=.5),(x,y-.240,.36),(pi/2-.075,0,0),.003);boite((x,y-.247,.365),(.014,.008,.06),mat('no','#1c1d20',rough=.4),.003,(-.075,0,0))
    x,y=.95,-.05;boite((x,y,.42),(.36,.26,.62),b2,.06);tour([(.045,0),(.05,.06),(.001,.06)],mat('bouch','#e9e9e4',rough=.4),(x+.09,y,.73),28);tube([(x-.13,y,.72),(x-.12,y,.80),(x+.0,y,.80),(x+.02,y,.72)],.022,b2,12);boite((x,y-.132,.42),(.24,.006,.26),mat('etqb','#f6f6f2',rough=.5),.004);plaque([[(0,.075),(-.075,0),(0,-.075),(.075,0)]],.008,ro,(x,y-.138,.44),(pi/2,0,0),.003)
    # épuisette
    al=mat('alu','#c9d2d6',rough=.25,metal=1);tube([(-3.2,.55,.125),(1.4,1.05,.125)],.018,al,12)
    g=np.random.default_rng(3);pelouse(-9,9,7.9,10,0,.10)
    for i in range(16):poser(touffe('banane' if i%3 else 'sabre',i%5,9 if i%3 else 22,1.2,.18),(-6+.8*i,9.0+g.uniform(-.4,.4),0),(0,0,i),g.uniform(.9,1.3))
    for i in range(9):bougain((-6+1.5*i,8.4,.5),(.5,.35,.4),320,i,*(('#c4137e','#ff62bd') if i%3 else ('#e8a21a','#ffe07a')))
    jungle(14,-16,16,4.5,2.4,0,2,.3);palmier((-4.5,11,0),7,.1,.2);palmier((3.8,11.5,0),6.6,.1,3)
    camera((.12,-3.35,1.75),(.10,1.0,.42),33);_r('ec-chlore',.05)
def enfant():
    neuf(1200,900,100);jour((-.45,-.35,.8),4.6,.6,.8,ech=2.2);suma();pk=peau('peauc','#e2b08c','#efc4a2')
    pers((1.75,-.62,.06),pi-.35,'#ffd23f','#2f7fb5',.64,'bas','court',pk,0,None,False,'#7a4a24')
    tour([(.30,-.09),(.40,-.06),(.44,0),(.40,.06),(.30,.09),(.22,.06),(.19,0),(.22,-.06),(.30,-.09)],mat('bouee','#ff5a4a','#ffffff',ech=1.2,rough=.25,coat=.6),(3.5,.9,.02),48)
    camera((3.0,-4.6,1.9),(3.6,5.0,.75),27);_r('ec-enfant',.05)
if __name__=='__main__':
    for a in sys.argv[1:]:globals()[a]();print('OK',a,flush=True)
