# image très haute pour le Reel : 30 unités de large, de z=+33 à z=-117 (36 px par unité)
import s_ile,sys
from s_ile import *
K=3.35
def roche2(z0=-.12):
    m=mat('roc','#2f2722','#9c8468',ech=.38,rough=.95,bump=3,bech=1.3,det=9);prof=[(.001,0),(9.5,0),(11.2,-.15),(11.7,-.9),(12.0,-2),(12.4,-6),(13.2,-12),(12.2,-20),(13.0,-29),(11.4,-38),(12.2,-48),(10.2,-58),(10.6,-67),(8.2,-77),(6.6,-86),(4.0,-95),(1.8,-101),(.001,-104)]
    P=[]
    for (a,b),(c,d) in zip(prof,prof[1:]):
        n=max(2,int(math.hypot(c-a,d-b)/.5));P+=[(a+(c-a)*i/n,b+(d-b)*i/n) for i in range(n)]
    P.append(prof[-1]);o=tour(P,m,(0,1.2,z0),150);t=bpy.data.textures.new('r1','VORONOI');t.noise_scale=6.0;t2=bpy.data.textures.new('r2','CLOUDS');t2.noise_scale=2.4;t2.noise_depth=5
    vg=o.vertex_groups.new(name='g')
    for v in o.data.vertices:vg.add([v.index],min(1,max(0,-(v.co.z)/2.2)),'REPLACE')
    for t_,s_ in((t,4.2),(t2,2.2)):d=o.modifiers.new('d','DISPLACE');d.texture=t_;d.strength=s_;d.mid_level=.45;d.texture_coords='GLOBAL';d.vertex_group='g'
s_ile.roche=roche2
def ile2():
    s_ile.ile()
    for o in list(S_().objects):
        if o.type in('MESH','CURVE') and o.data.materials and o.data.materials[0] and o.data.materials[0].name.startswith('poisson'):bpy.data.objects.remove(o)
    for n,z1 in(('fondmer',-118),('voile',-112)):
        for mm in bpy.data.materials:
            if mm.name.startswith(n):
                for nd in mm.node_tree.nodes:
                    if nd.type=='MAP_RANGE' and nd.inputs[1].default_value<-1:nd.inputs[2].default_value=z1
    S_().render.film_transparent=True
    for o in list(S_().objects):
        if o.type=='MESH' and o.location.y==500:bpy.data.objects.remove(o)
    boite((0,34+36,-2.7),(3000,72,.05),mat('surfm','#1d9fb2','#5fd6d2'),0)
    for z,e in((-30,3600),(-52,3000),(-74,2400),(-94,1700)):
        for x in(-20,18):
            l=bpy.data.lights.new('u','AREA');l.energy=e*1.5;l.size=14;l.color=(.5,.9,1);q=poser(l,(x,-15,z));q.rotation_euler=(V((0,1,z-6))-V((x,-15,z))).to_track_quat('-Z','Y').to_euler();q.visible_camera=False
def cam():
    q=bpy.data.cameras.new('c');q.type='ORTHO';q.ortho_scale=150;q.clip_end=3000;o=poser(q,(0,-90,-42+5.5));o.rotation_euler=(pi/2-.061,0,0);S_().camera=o
s_ile.mv2.__globals__['camera']=lambda *a,**k:cam()
if sys.argv[1]=='mer':
    s_ile.mv2('sec',False,False,ile2,'plongee',(1200,6000),None,.15)
elif sys.argv[1]=='ciel':
    neuf(1200,1700,60);jour((-.55,-.6,.62),4.4,.8,.85,ech=2.0,seuil=.48);camera((0,0,0),(0,10,3.2),24);rendu('ciel',.1)
else: # poisson seul, fond transparent
    neuf(500,300,90);jour((-.5,-.6,.7),3.2,0,1.0);S_().render.film_transparent=True;fi=mat('poisson','#ffb03a','#ff7a3a',rough=.35,em=.12,coat=.5)
    boule((0,0,0),(.95,.26,.46),fi,n=4);plaque([[(-.8,0),(-1.5,.5),(-1.32,0),(-1.5,-.5)]],.05,fi,(0,0,0),b=.03);plaque([[(-.3,.36),(.35,.4),(-.35,.75)]],.05,fi,(0,0,0),b=.02);boule((.58,-.2,.1),(.11,.06,.11),mat('oeilb','#ffffff',rough=.2),n=3);boule((.61,-.25,.1),(.06,.04,.06),mat('oeiln','#1a1210',rough=.1),n=3)
    camera((-.15,-9,.0),(-.15,0,.0),95);rendu('poisson',.1)
