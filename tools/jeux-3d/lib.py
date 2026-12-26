import bpy,math,sys,os,time
import numpy as np
from mathutils import Vector as V,Matrix,Euler
R=np.random.default_rng(7)
pi=math.pi
def neuf(w=1200,h=900,sp=72):
    global S;bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;MATS.clear();MEM.clear()
    q=float(os.environ.get('Q','1'))
    S.render.engine='CYCLES';S.cycles.device='CPU';S.cycles.samples=max(12,int(sp*(.19 if q>.8 else .3)));S.cycles.use_denoising=True;S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.03
    S.cycles.max_bounces=7;S.cycles.transparent_max_bounces=12;S.cycles.caustics_reflective=False;S.cycles.caustics_refractive=False;S.cycles.sample_clamp_indirect=6
    S.render.resolution_x=int(w*q);S.render.resolution_y=int(h*q);S.view_settings.view_transform='AgX'
    try:S.view_settings.look='AgX - Medium High Contrast'
    except Exception as e:print(e)
    return S
MATS={};MEM={}
def vide(p=(0,0,0),r=(0,0,0),s=1,enf=()):
    e=bpy.data.objects.new('g',None);S.collection.objects.link(e);e.location=p;e.rotation_euler=r;e.scale=(s,s,s) if np.isscalar(s) else s
    for o in enf:o.parent=e
    return e
def hx(c):
    if not isinstance(c,str):return tuple(c)
    c=c.lstrip('#');v=[int(c[i:i+2],16)/255 for i in(0,2,4)];return tuple((x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4) for x in v)+(1,)
class N:
    def __init__(s,t):s.t=t;s.n=t.nodes;s.l=t.links
    def __call__(s,k,**p):
        o=s.n.new(k)
        for a,b in p.items():setattr(o,a,b)
        return o
    def k(s,a,b):s.l.new(a,b)
def inp(o,n,v):
    if n in o.inputs:o.inputs[n].default_value=v
def ramp(g,fac,stops,interp='LINEAR'):
    r=g('ShaderNodeValToRGB');r.color_ramp.interpolation=interp;e=r.color_ramp.elements
    while len(e)<len(stops):e.new(.5)
    for q,(p,c) in zip(e,stops):q.position=p;q.color=hx(c)
    if fac is not None:g.k(fac,r.inputs[0])
    return r.outputs[0]
def mat(nom,c1,c2=None,ech=6,rough=.55,metal=0,bump=0,bech=None,sss=0,coat=0,trans=0,ior=1.45,em=0,dist=0,det=6,stretch=None,feuille=0,rnd=.6,sheen=0,onde=None,spec=None):
    if nom in MATS:return MATS[nom]
    m=bpy.data.materials.new(nom);m.use_nodes=True;g=N(m.node_tree);p=[x for x in g.n if x.type=='BSDF_PRINCIPLED'][0];out=[x for x in g.n if x.type=='OUTPUT_MATERIAL'][0]
    inp(p,'Base Color',hx(c1));inp(p,'Roughness',rough);inp(p,'Metallic',metal);inp(p,'Coat Weight',coat);inp(p,'Coat Roughness',.08);inp(p,'Transmission Weight',trans);inp(p,'IOR',ior);inp(p,'Sheen Weight',sheen)
    if spec is not None:inp(p,'Specular IOR Level',spec)
    if sss:inp(p,'Subsurface Weight',sss);inp(p,'Subsurface Radius',(1,.35,.2));inp(p,'Subsurface Scale',.05)
    if em:inp(p,'Emission Color',hx(c1));inp(p,'Emission Strength',em)
    tc=g('ShaderNodeTexCoord');mp=g('ShaderNodeMapping');g.k(tc.outputs['Object'],mp.inputs[0])
    if stretch:mp.inputs['Scale'].default_value=stretch
    if c2:
        if feuille:
            a=g('ShaderNodeAttribute',attribute_name='v');o=g('ShaderNodeObjectInfo');ad=g('ShaderNodeMath',operation='MULTIPLY_ADD');g.k(o.outputs['Random'],ad.inputs[0]);ad.inputs[1].default_value=rnd*.5;g.k(a.outputs['Fac'],ad.inputs[2]);col=ramp(g,ad.outputs[0],[(0,c1),(1,c2)])
        elif onde:
            w=g('ShaderNodeTexWave',wave_type=onde[0]);w.inputs['Scale'].default_value=onde[1];w.inputs['Distortion'].default_value=onde[2];w.inputs['Detail'].default_value=3;g.k(mp.outputs[0],w.inputs[0]);col=ramp(g,w.outputs[1],[(.15,c1),(.85,c2)])
        else:
            n=g('ShaderNodeTexNoise');n.inputs['Scale'].default_value=ech;n.inputs['Detail'].default_value=det;n.inputs['Distortion'].default_value=dist;g.k(mp.outputs[0],n.inputs['Vector']);col=ramp(g,n.outputs[0],[(.32,c1),(.68,c2)])
        g.k(col,p.inputs['Base Color'])
        if em:g.k(col,p.inputs['Emission Color'])
    if bump:
        n=g('ShaderNodeTexNoise');n.inputs['Scale'].default_value=bech or ech*4;n.inputs['Detail'].default_value=8;g.k(mp.outputs[0],n.inputs['Vector']);b=g('ShaderNodeBump');b.inputs['Strength'].default_value=min(1,bump);b.inputs['Distance'].default_value=.03*max(1,bump);g.k(n.outputs[0],b.inputs['Height']);g.k(b.outputs[0],p.inputs['Normal'])
    if feuille:
        t=g('ShaderNodeBsdfTranslucent')
        if c2:
            h=g('ShaderNodeHueSaturation');h.inputs['Value'].default_value=1.7;h.inputs['Saturation'].default_value=1.05;g.k(col,h.inputs['Color']);g.k(h.outputs[0],t.inputs[0])
        else:t.inputs[0].default_value=hx(c1)
        x=g('ShaderNodeMixShader');x.inputs[0].default_value=feuille;g.k(p.outputs[0],x.inputs[1]);g.k(t.outputs[0],x.inputs[2]);g.k(x.outputs[0],out.inputs[0])
    MATS[nom]=m;return m
def maille(nom,v,f,m=None,lisse=False,att=None):
    me=bpy.data.meshes.new(nom);me.from_pydata(np.asarray(v).tolist(),[],[list(map(int,x)) for x in f]);me.update()
    if m:me.materials.append(m)
    if lisse:me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    if att is not None:me.attributes.new('v','FLOAT','POINT').data.foreach_set('value',np.asarray(att,float))
    return me
def poser(me,p=(0,0,0),r=(0,0,0),s=1,par=None):
    o=bpy.data.objects.new(me.name,me);o.location=p;o.rotation_euler=r;o.scale=(s,s,s) if np.isscalar(s) else s;S.collection.objects.link(o)
    if par:o.parent=par
    return o
def lot(tv,tf,T):  # tv k×3, T liste (M3x3, pos) -> mailles groupées
    tv=np.asarray(tv,float);k=len(tv);v=[];f=[]
    A=np.stack([t[0] for t in T]);P=np.stack([t[1] for t in T]);v=(np.einsum('nij,kj->nki',A,tv)+P[:,None]).reshape(-1,3)
    f=[[i+a*k for i in q] for a in range(len(T)) for q in tf];return v,f
def rot(rx=0,ry=0,rz=0):return np.array(Euler((rx,ry,rz)).to_matrix())
def bis(o,l=.02,n=2):
    b=o.modifiers.new('b','BEVEL');b.width=l;b.segments=n;b.limit_method='ANGLE';b.harden_normals=False;o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons));w=o.modifiers.new('w','WEIGHTED_NORMAL');return o
def boite(c,t,m,b=.02,r=(0,0,0)):
    x,y,z=[q/2 for q in t];v=[(sx*x,sy*y,sz*z) for sx in(-1,1) for sy in(-1,1) for sz in(-1,1)];f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
    o=poser(maille('b',v,f,m),c,r);return bis(o,min(b,min(t)*.45)) if b else o
def tour(prof,m,p=(0,0,0),n=48,r=(0,0,0),s=1,lisse=True,ferme=False):  # révolution d'un profil [(rayon,z)]
    v=[];f=[];k=len(prof)
    for i in range(n):
        a=2*pi*i/n
        for q,z in prof:v.append((q*math.cos(a),q*math.sin(a),z))
    for i in range(n):
        for j in range(k-1):f.append((i*k+j,((i+1)%n)*k+j,((i+1)%n)*k+j+1,i*k+j+1))
    me=maille('t',v,f,m,lisse)
    if prof[0][0]<.01 and prof[-1][0]<.01:
        import bmesh;b=bmesh.new();b.from_mesh(me);bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-3 if prof[0][0]<=.001 else 1e-4) if n<200 and 0 else None;bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(me);b.free()
    return poser(me,p,r,s)
def tube(pts,ray,m,n=10,lisse=True,me=False,att=None):
    pts=[V(p) for p in pts];ray=[ray]*len(pts) if np.isscalar(ray) else ray;v=[];f=[];up=V((0,0,1))
    if len(pts)>8:
        if max(p.y for p in pts)-min(p.y for p in pts)<1e-5:up=V((0,1,0))
        elif max(p.x for p in pts)-min(p.x for p in pts)<1e-5:up=V((1,0,0))
    for i,p in enumerate(pts):
        d=(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]).normalized();a=d.cross(up)
        if a.length<.05:a=d.cross(V((1,0,0)))
        a.normalize();b=d.cross(a)
        for j in range(n):t=2*pi*j/n;v.append(p+(a*math.cos(t)+b*math.sin(t))*ray[i])
    for i in range(len(pts)-1):
        for j in range(n):f.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    f.append(tuple(range(n))[::-1]);f.append(tuple((len(pts)-1)*n+j for j in range(n)))
    q=maille('tu',v,f,m,lisse);return q if me else poser(q)
def plaque(contours,ep,m,p=(0,0,0),r=(pi/2,0,0),b=.01):  # forme 2D à trous, épaisse
    c=bpy.data.curves.new('pl','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=ep/2;c.bevel_depth=b;c.bevel_resolution=2
    for q in contours:
        s=c.splines.new('POLY');s.points.add(len(q)-1)
        for i,(x,y) in enumerate(q):s.points[i].co=(x,y,0,1)
        s.use_cyclic_u=True
    c.materials.append(m);return poser(c,p,r)
def arche(x,w,h,y0=0,n=16,plein=1.0):  # contour porte arrondie
    r=w/2;return [(x-r,y0),(x+r,y0)]+[(x+r*math.cos(pi*i/n),h-r*plein+r*plein*math.sin(pi*i/n)) for i in range(n+1)]
def corps(parts,m,vox=.012,li=6,p=(0,0,0),r=(0,0,0),s=1):  # capsules (a,b,ra,rb) fondues
    v=[];f=[]
    for a,b,ra,rb in parts:
        a=V(a);b=V(b);d=b-a;L=d.length;q=(d.normalized() if L>1e-6 else V((0,0,1)));u=q.orthogonal().normalized();w=q.cross(u);n=20;k=len(v);an=[]
        for i in range(7):t=-pi/2+pi/2*i/6;an.append((a+q*ra*math.sin(t),ra*math.cos(t)+1e-4))
        for i in range(7):t=pi/2*i/6;an.append((b+q*rb*math.sin(t),rb*math.cos(t)+1e-4))
        for c,ry in an:
            for j in range(n):t=2*pi*j/n;v.append(c+(u*math.cos(t)+w*math.sin(t))*ry)
        for i in range(13):
            for j in range(n):f.append((k+i*n+j,k+i*n+(j+1)%n,k+(i+1)*n+(j+1)%n,k+(i+1)*n+j))
        f.append(tuple(k+j for j in range(n))[::-1]);f.append(tuple(k+13*n+j for j in range(n)))
    o=poser(maille('corps',v,f,m),p,r,s);e=o.modifiers.new('r','REMESH');e.mode='VOXEL';e.voxel_size=vox;e.use_smooth_shade=True
    if li:q=o.modifiers.new('s','SMOOTH');q.factor=.5;q.iterations=li
    return o
def boule(p,s,m,r=(0,0,0),bruit=0,ech=.4,n=4):
    k=('ico',n)
    if k not in MEM:
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=n,radius=1);o=bpy.context.object;MEM[k]=[tuple(v.co) for v in o.data.vertices],[tuple(q.vertices) for q in o.data.polygons];bpy.data.objects.remove(o)
    v,f=MEM[k];o=poser(maille('bo',v,f,m,True),p,r,s)
    if bruit:
        t=bpy.data.textures.new('n','CLOUDS');t.noise_scale=ech;t.noise_depth=4;d=o.modifiers.new('d','DISPLACE');d.texture=t;d.strength=bruit;d.mid_level=.5;d.texture_coords='GLOBAL'
    return o
# ---------- plantes
def ruban(L,W,n=9,chute=.6,pli=.25,forme=None,ond=0,seed=0):  # feuille simple, base en 0, vers +Y
    v=[];f=[];a=.0;y=z=0
    for i in range(n+1):
        t=i/n;w=W*(forme(t) if forme else math.sin(pi*min(1,.08+t*.92))**.8);o=ond*math.sin(t*17+seed)*w
        v+=[(-w,y,z+pli*w+o),(-w*.5,y,z+pli*w*.35),(0,y,z),(w*.5,y,z+pli*w*.35),(w,y,z+pli*w-o)]
        a-=chute/n;y+=L/n*math.cos(a);z+=L/n*math.sin(a)
        if i:
            for j in range(4):k=(i-1)*5+j;f.append((k,k+1,k+6,k+5))
    return v,f
def palme(L=2.6,seed=0,m=None):
    k=('palme',L,seed,m.name)
    if k in MEM:return MEM[k]
    g=np.random.default_rng(seed);T=[];n=54;v=[];f=[];att=[];ax=[];a=.55;p=np.zeros(3)
    for i in range(n+1):
        t=i/n;ax.append((p.copy(),a));a-=(1.75/n)*(0.5+t);p=p+np.array([0,math.cos(a),math.sin(a)])*L/n
    for i in range(4,n+1):
        t=i/n;p,a=ax[i];l=L*.36*math.sin(pi*(.12+.82*t))**.7*g.uniform(.9,1.08)
        for s in(-1,1):
            tv,tf=ruban(l,.026*L/2.6,5,g.uniform(.7,1.3),.5,lambda q:(1-q)**.6*min(1,.4+q*5))
            M=rot(a,0,0)@rot(0,0,-s*(1.05-.55*t+g.uniform(-.06,.06)))@rot(g.uniform(-.1,.25),0,0)
            b=len(v);v+=(np.asarray(tv)@M.T+p).tolist();f+=[[q+b for q in z] for z in tf];att+=[g.uniform(.1,.75)]*len(tv)
    b=len(v);r=tube([q[0] for q in ax],[.022*L/2.6*(1-.8*i/n)+.003 for i in range(n+1)],None,5,me=True);v+=[tuple(q.co) for q in r.vertices];f+=[[q+b for q in z.vertices] for z in r.polygons];att+=[.95]*len(r.vertices)
    MEM[k]=maille('palme',v,f,m,True,att);return MEM[k]
def vert(n='palme'):
    return {'palme':lambda:mat('palme','#1f5a1c','#86b83a',rough=.38,feuille=.32),'banane':lambda:mat('banane','#2a7426','#9ccb45',rough=.33,feuille=.38),'buisson':lambda:mat('buisson','#1d5422','#6fa838',rough=.45,feuille=.3),'herbe':lambda:mat('herbe','#3b8a22','#a5d14a',rough=.5,feuille=.4),'riz':lambda:mat('riz','#4c9a1e','#c4e04c',rough=.5,feuille=.45),'tropic':lambda:mat('tropic','#0f4a2a','#4f9a3a',rough=.3,feuille=.25)}[n]()
def palmier(p,h=7,pen=.12,dirr=0,s=1,nf=17,seed=None,noix=True,L=2.7):
    g=np.random.default_rng(seed if seed is not None else int(abs(p[0]*31+p[1]*17+h*7)*10)%9999);m=mat('tronc','#6b5440','#a48a6c',ech=3,rough=.85,bump=.8,bech=25,stretch=(1,1,6))
    P=[];ra=[]
    for i in range(29):
        t=i/28;q=pen*h*(t**1.6);P.append((p[0]+q*math.cos(dirr),p[1]+q*math.sin(dirr),p[2]+h*t*s));ra.append((.17-.075*t+.10*math.exp(-t*14)+(.008 if i%2 else 0))*s)
    tube(P,ra,m,14);c=P[-1]
    for i in range(nf):
        a=2.399*i+g.uniform(-.2,.2);e=.55-1.35*(i/nf)**1.1;poser(palme(L,i%4,vert()),c,(e+g.uniform(-.1,.1),g.uniform(-.2,.2),a),s*g.uniform(.88,1.08))
    for i in range(5):
        a=i*2.399;poser(palme(L*.72,9,mat('palmeseche','#8a7038','#c9b268',rough=.7,feuille=.2)),c,(-1.45+g.uniform(-.1,.1),0,a),s*.8) if i<2 else None
    if noix:
        for i in range(7):a=i*.9;boule((c[0]+.2*s*math.cos(a),c[1]+.2*s*math.sin(a),c[2]-.2*s-.04*(i%3)),(.12*s,.12*s,.15*s),mat('noix','#7a8f2c','#b88a3a',ech=2,rough=.4),n=3)
def touffe(kind='banane',seed=0,n=9,L=1.3,W=.17):  # maillage d'une plante au sol
    m=vert('tropic' if kind=='sabre' else 'banane');k=('touffe',kind,seed,n,L,W)
    if k in MEM:return MEM[k]
    g=np.random.default_rng(seed+50);v=[];f=[];att=[]
    for i in range(n):
        l=L*g.uniform(.65,1.1);a=i*2.399+g.uniform(-.3,.3);e=g.uniform(.65,1.35)
        if kind=='sabre':tv,tf=ruban(l,W*.35,8,g.uniform(.5,1.5),.5,lambda t:min(1,.35+t*3)*(1-t**2.2)+.02);b0=np.zeros(3)
        else:
            tg=l*.45;tv,tf=ruban(l,W*g.uniform(.8,1.15),12,g.uniform(.9,1.7),.28,lambda t:math.sin(pi*(.03+.95*t))**.6*(1-.12*(int(t*40)%5==0)),.10,i)
            b0=np.array([0,math.cos(e)*tg,math.sin(e)*tg]);st=tube([(0,0,0),tuple(b0*.55),tuple(b0)],[.018,.014,.01],None,5,me=True);z=np.array([tuple(q.co) for q in st.vertices])@rot(0,0,a).T;b=len(v);v+=z.tolist();f+=[[q+b for q in w.vertices] for w in st.polygons];att+=[.6]*len(z)
        M=rot(0,0,a)@rot(e,0,0);b=len(v);v+=(np.asarray(tv)@M.T+rot(0,0,a)@b0).tolist();f+=[[q+b for q in w] for w in tf];att+=(np.full(len(tv),g.uniform(0,.6))+np.tile([0,0,.3,0,0],len(tv)//5)).tolist()
    MEM[k]=maille('touffe',v,f,m,True,att);return MEM[k]
def buisson(seed=0,n=900,l=.085,m=None,haut=.8):  # boule de feuillage rayon 1
    m=m or vert('buisson');k=('buisson',seed,n,l,m.name)
    if k in MEM:return MEM[k]
    g=np.random.default_rng(seed+9);tv,tf=ruban(l*2,l*.55,3,.5,.3);T=[];att=[];C=[(g.normal(0,.42,3)*[1,1,.6],g.uniform(.42,.7)) for _ in range(9)]
    for i in range(n):
        c,r=C[g.integers(9)];d=g.normal(size=3);d/=np.linalg.norm(d);d[2]=abs(d[2])*.9 if g.random()<.65 else d[2];p=c+d*r*g.uniform(.82,1.04);p[2]=max(-.45,p[2]*haut)
        q=V(d+g.normal(0,.45,3)+np.array([0,0,.25])).to_track_quat('Y','Z').to_matrix();T.append((np.array(q)@rot(0,g.uniform(0,6),0)*g.uniform(.7,1.3),p));att+=[np.clip(.15+.35*d[2]+g.uniform(-.15,.35),0,1)]*len(tv)
    v,f=lot(tv,tf,T);MEM[k]=maille('buisson',v,f,m,True,att);return MEM[k]
def gazon(seed=0,n=2600,h=.07,m=None,cote=1):
    m=m or vert('herbe');k=('gazon',seed,n,h,m.name,cote)
    if k in MEM:return MEM[k]
    g=np.random.default_rng(seed);tv=[(-.05,0,0),(.05,0,0),(.035,.08,.55),(-.035,.08,.55),(0,.35,1)];tf=[(0,1,2,3),(3,2,4)];T=[];att=[]
    for i in range(n):q=h*g.uniform(.6,1.25);T.append((rot(g.uniform(-.3,.3),0,g.uniform(0,6.28))@np.diag([q*1.1,q,q]),np.array([g.uniform(-.5,.5)*cote,g.uniform(-.5,.5)*cote,0])));att+=[g.uniform(0,.3)]*2+[.5]*2+[g.uniform(.6,1)]
    v,f=lot(tv,tf,T);MEM[k]=maille('gazon',v,f,m,False,att);return MEM[k]
def pelouse(x0,x1,y0,y1,z=0,h=.07,n=2600,trou=None,sol=True,m=None,pas=1):
    if sol:boite(((x0+x1)/2,(y0+y1)/2,z-.26),(x1-x0+.2,y1-y0+.2,.5),mat('terreherbe','#3f7a24','#5d9a2e',ech=3,rough=.9),0)
    a=x0
    while a<x1:
        b=y0
        while b<y1:
            c=(a+pas/2,b+pas/2)
            if not(trou and trou(*c)):poser(gazon(int(R.integers(5)),n,h,m,pas*1.05),(c[0],c[1],z),(0,0,int(R.integers(4))*pi/2))
            b+=pas
        a+=pas
def arbre(p,r=2.4,h=5,seed=0,m=None,n=4):
    g=np.random.default_rng(seed+77);tr=mat('ecorce','#4d3d30','#7d6852',ech=4,rough=.9,bump=1,bech=14)
    tube([(p[0],p[1],p[2]),(p[0]+.1,p[1],p[2]+h*.4),(p[0]-.05,p[1],p[2]+h*.8)],[.2,.15,.1],tr,10)
    for i in range(n+3):
        d=g.normal(0,.42,3)*r;d[2]*=.5;poser(buisson(i%4,1500,.06,m),(p[0]+d[0],p[1]+d[1],p[2]+h+d[2]),(0,0,g.uniform(0,6)),r*g.uniform(.5,.8))
def jungle(y,x0,x1,h=5,pas=2.2,z=0,seed=0,palm=.25):
    g=np.random.default_rng(seed+5);x=x0;ms=[mat('jv%d'%i,a,b,rough=.5,feuille=.3) for i,(a,b) in enumerate([('#1b4f24','#5d9a36'),('#2c6a22','#8ebf45'),('#174a33','#4a8f4a')])]
    while x<x1:
        r=g.uniform(1.3,2.3)*h/5;poser(buisson(int(g.integers(4)),1500,.06,ms[int(g.integers(3))]),(x,y+g.uniform(-1,1),z+h*g.uniform(.25,.6)),(0,0,g.uniform(0,6)),(r,r,r*g.uniform(1,1.5)))
        poser(buisson(int(g.integers(4)),1500,.06,ms[int(g.integers(3))]),(x+g.uniform(-1,1),y-1+g.uniform(-1,0),z+h*.12),(0,0,g.uniform(0,6)),r)
        if g.random()<palm:palmier((x,y+g.uniform(-1,2),z),h*g.uniform(1.15,1.6),g.uniform(-.1,.12),g.uniform(0,6),s=max(1,h/5.5),seed=int(g.integers(999)))
        x+=pas*g.uniform(.7,1.2)*h/5
def frangipanier(p,s=1,seed=0):pass
def bougain(p,r=(.6,.5,.5),n=420,seed=0,c1='#c4137e',c2='#ff62bd'):
    m=mat('boug'+c1,c1,c2,rough=.6,feuille=.4);g=np.random.default_rng(seed);tv,tf=ruban(.06,.032,3,.4,.5);T=[];att=[]
    K=7 if n>150 else 1;CC=[(g.normal(0,.62,3)*[1,.7,.75],g.uniform(.38,.75)) for _ in range(K)] if K>1 else [(np.zeros(3),1)]
    for i in range(n):
        c_,r_=CC[g.integers(K)];d=g.normal(size=3);d/=np.linalg.norm(d);q=np.array(p)+(c_+d*r_*g.uniform(.45,1.08))*np.array(r);u=g.uniform(0,1)
        for j in range(3):T.append((rot(g.uniform(-1.2,1.2),g.uniform(-.6,.6),j*2.09+g.uniform(0,6))*g.uniform(.8,1.25),q));att+=[u]*len(tv)
    v,f=lot(tv,tf,T);return poser(maille('boug',v,f,m,True,att))
# ---------- toits
def paille(a,b,c,d,m=None,n=9000,rangs=14,l=.55,ep=.016,z=.03,seed=0):  # quad : a,b = égout ; c,d = faîte (au-dessus de b,a)
    m=m or mat('paille','#8d6f42','#d9bd84',rough=.85,feuille=.12);g=np.random.default_rng(seed);a,b,c,d=[np.array(q,float) for q in(a,b,c,d)];tv=[(-1,0,0),(1,0,0),(.8,.5,.02),(-.8,.5,.02),(.25,1,-.03),(-.25,1,-.03)];tf=[(0,1,2,3),(3,2,4,5)];T=[];att=[]
    nr=np.cross(b-a,d-a);nr/=np.linalg.norm(nr);nr*=np.sign(nr[2]) or 1
    for i in range(n):
        r=int(g.integers(rangs));t=(r+.9)/rangs+g.uniform(-.02,.02);u=g.uniform(0,1);lo=a+(b-a)*u;hi=d+(c-d)*u;p=lo+(hi-lo)*min(1,t);dn=(lo-hi)/np.linalg.norm(lo-hi);dn=dn+g.normal(0,.05,3);dn/=np.linalg.norm(dn);x=np.cross(dn,nr);x/=np.linalg.norm(x)
        T.append((np.stack([x*ep,dn*l*g.uniform(.75,1.15),nr],1),p+nr*(z*g.uniform(.2,1.6))));att+=[g.uniform(0,1)]*6
    v,f=lot(tv,tf,T);o=poser(maille('paille',v,f,m,False,att));poser(maille('sous',[a,b,c,d],[(0,1,2,3)],mat('souspaille','#5f492a',rough=.9)));return o
def bardeaux(a,b,c,d,m=None,rangs=16,larg=.22,seed=0,ep=.025):
    m=m or mat('bardeau','#4e5560','#8d949c',rough=.75,feuille=.001,bump=.4,bech=30);g=np.random.default_rng(seed);a,b,c,d=[np.array(q,float) for q in(a,b,c,d)];nr=np.cross(b-a,d-a);nr/=np.linalg.norm(nr);nr*=np.sign(nr[2]) or 1;T=[];att=[]
    H=np.linalg.norm(d-a);h=H/rangs;tv=[(-.5,0,0),(.5,0,0),(.5,1,0),(-.5,1,0),(-.5,0,1),(.5,0,1),(.5,1,1),(-.5,1,1)];tf=[(4,5,6,7),(2,3,7,6),(0,4,7,3),(1,2,6,5),(0,1,5,4)]
    for r in range(rangs):
        t=(r+1)/rangs;p0=a+(d-a)*t;p1=b+(c-b)*t;L=np.linalg.norm(p1-p0);k=max(1,int(L/larg));e=(b-a)/np.linalg.norm(b-a);dn=(a-d)/np.linalg.norm(a-d) if np.linalg.norm(p1-p0)>0 else 0;up=((d+c)/2-(a+b)/2);up/=np.linalg.norm(up)
        for i in range(-1,k+1):
            u=(i+.5+(r%2)*.5)*L/k
            if u<0 or u>L:continue
            w=larg*g.uniform(.85,.97);T.append((np.stack([e*w,-up*h*1.35,nr*ep*g.uniform(.8,1.5)+up*.0],1),p0+e*u+nr*ep*1.2));att+=[g.uniform(0,1)]*8
    v,f=lot(tv,tf,T);o=poser(maille('bardeau',v,f,m,False,att));poser(maille('sousb',[a,b,c,d],[(0,1,2,3)],mat('sousbard','#40464e',rough=.9)));return o
def toit4(x0,x1,y0,y1,z,h,kind='bardeau',fa=None,**k):  # quatre pentes
    q=min(x1-x0,y1-y0)/2 if fa is None else fa;F=bardeaux if kind=='bardeau' else paille
    if x1-x0>=y1-y0:c,d=(x0+q,(y0+y1)/2,z+h),(x1-q,(y0+y1)/2,z+h)
    else:c,d=((x0+x1)/2,y0+q,z+h),((x0+x1)/2,y1-q,z+h)
    A,B,C,D=(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z)
    if x1-x0>=y1-y0:F(A,B,d,c,**k);F(B,C,d,d,**k);F(C,D,c,d,**k);F(D,A,c,c,**k)
    else:F(A,B,c,c,**k);F(B,C,d,c,**k);F(C,D,d,d,**k);F(D,A,c,d,**k)
# ---------- temples
def pierre(n='pierre',a='#6f6e6a',b='#a7a49b'):return mat(n,a,b,ech=2.5,rough=.9,bump=1,bech=9)
def meru(p,n=7,w=2.2,pas=.62,base=1.3,corps_=1.0,r=0):
    ij=mat('ijuk','#1d1713','#4a3b2e',rough=.8,feuille=.05);bo=mat('boisrouge','#6d2a16','#a2522a',ech=4,rough=.5,bump=.3);orr=mat('or','#d9a336',rough=.3,metal=.9);x,y,z=p
    for i,(q,h) in enumerate([(1.0,.35),(.86,.4),(.74,.55)]):
        boite((x,y,z+base*(.12+i*.3)),(w*q,w*q,base*.34),pierre('brique','#9c4a2c','#c77a4d') if i==1 else pierre(),.04)
    z0=z+base;boite((x,y,z0+corps_/2),(w*.5,w*.5,corps_),bo,.02);boite((x,y-w*.26,z0+corps_*.45),(w*.22,.05,corps_*.7),orr,.02)
    for sx in(-1,1):
        for sy in(-1,1):boite((x+sx*w*.34,y+sy*w*.34,z0+corps_/2),(.07*w,.07*w,corps_),bo,.01)
    zz=z0+corps_
    for i in range(n):
        q=w*(1-.62*i/max(1,n-1)) if n>1 else w;h=pas*(.95-.25*i/n);e=q/2;t=q*.17;K=6;v=[];f=[];att=[]
        g=np.random.default_rng(i);N_=int(2600*q/w)
        paN=[(-1,0),(1,0),(0,-1),(0,1)];tv=[(-1,0,0),(1,0,0),(.5,1,0),(-.5,1,0)];T=[]
        pro=lambda s:(e-(e-t)*s,h*(.18*s+.82*s**1.6))
        for k in range(N_):
            c=paN[k%4];s=g.uniform(0,1);d,zq=pro(s);u=g.uniform(-1,1)*d;s2=max(0,s-.16);d2,z2=pro(s2);P=np.array([c[0]*d+(u if c[0]==0 else 0),c[1]*d+(u if c[1]==0 else 0),zq]);Q=np.array([c[0]*d2+(u*d2/d if c[0]==0 else 0),c[1]*d2+(u*d2/d if c[1]==0 else 0),z2-(.10*h if s<.16 else 0)]);dn=Q-P;X=np.array([-c[1],c[0],0])*.012*w;T.append((np.stack([X,dn*1.15,[0,0,1]],1),P+np.array([x,y,zz+.02+g.uniform(0,.02)])));att+=[g.uniform(0,1)]*4
        v,f=lot(tv,[(0,1,2,3)],T);poser(maille('ij',v,f,ij,False,att))
        vv=[];ff=[]
        for s in range(7):
            d,zq=pro(s/6);vv+=[(x-d,y-d,zz+zq),(x+d,y-d,zz+zq),(x+d,y+d,zz+zq),(x-d,y+d,zz+zq)]
            if s:
                for j in range(4):b=(s-1)*4;ff.append((b+j,b+(j+1)%4,b+4+(j+1)%4,b+4+j))
        ff.append((3,2,1,0));poser(maille('ijs',vv,ff,ij,False,[.1]*len(vv)))
        boite((x,y,zz+.0),(q*1.0,q*1.0,.05*w/2.2+.03),mat('ijukbord','#2b211b',rough=.9),.02)
        zz+=h
        if i<n-1:boite((x,y,zz+pas*.1),(t*2.1,t*2.1,pas*.32),bo,.01);zz+=pas*.22
    tour([(.001,.5),(.03,.42),(.06,.3),(.03,.22),(.09,.12),(.05,.03),(.12,0)],orr,(x,y,zz-.02),16,s=w/2.2)
    return zz
def candi(p,h=7,cote=1,m=None,ent=.55):  # demi-porte fendue ; face plate vers l'ouverture
    m=m or pierre();x0,y,z=p;L=h*.42;n=9;zz=z;orn=pierre('pierreclaire','#8c8a84','#bdb9ae')
    for i in range(n):
        t=i/(n-1);w=L*(1-.86*t**.8);hh=h*(.24 if i==0 else .76/(n-1)*(1.15-.3*t));d=h*.2*(1-.55*t)
        cx=lambda w:x0+cote*(ent+w/2)
        boite((cx(w),y,zz+hh*.36),(w,d,hh*.72),m,.03);boite((cx(w*1.10)-cote*w*.05*0,y,zz+hh*.78),(w*1.10,d*1.14,hh*.12),orn,.02);boite((cx(w*1.18),y,zz+hh*.91),(w*1.18,d*1.24,hh*.13),m,.02)
        if i<n-1:  # ailettes
            X=x0+cote*(ent+w*1.16);k=hh*.62;q=[(0,0),(1,0),(1.25,.5),(1.2,1.1),(.95,1.5),(1.0,1.05),(.8,.8),(.35,.75),(0,.6)]
            for dy in(-d*.42,0,d*.42):plaque([[(cote*(a-.75)*k*.6,b*k*.75) for a,b in q]],.07*h/7,orn,(X,y+dy,zz+hh*.95),b=.012)
            for u in(.3,.65):plaque([[(a*k*.28,b*k*.5) for a,b in[(-1,0),(1,0),(1.1,.5),(.5,.75),(0,1.5),(-.5,.75),(-1.1,.5)]]],.05,orn,(x0+cote*(ent+w*u),y-d*.6,zz+hh*.95),b=.01)
        if i==0:
            boite((cx(w),y-d*.5-.02,zz+hh*.36),(w*.62,.09,hh*.44),orn,.03);boite((cx(w),y-d*.5-.05,zz+hh*.36),(w*.44,.09,hh*.27),m,.03);boite((cx(w),y-d*.5-.08,zz+hh*.36),(hh*.2,.09,hh*.2),orn,.03,(0,pi/4,0))
        zz+=hh
    tour([(.001,.6),(.05,.45),(.1,.25),(.05,.15),(.14,.0)],orn,(x0+cote*(ent+L*.07),y,zz),12,s=h/7);return zz
# ---------- mobilier
def bois(n='teck',a='#8a5a34',b='#c08a55',r=.45):return mat(n,a,b,ech=2.2,rough=r,bump=.25,bech=18,stretch=(1,9,9),dist=.6)
def deck(x0,x1,y0,y1,z,larg=.14,m=None,sens='x'):
    m=m or mat('deck','#8b6b4f','#bf9d78',rough=.6,feuille=.001,bump=.4,bech=22);g=np.random.default_rng(3);v=[];f=[]
    L=(y1-y0) if sens=='x' else (x1-x0);k=int(L/larg)
    for i in range(k):
        c=(i+.5)*larg;o=boite(((x0+x1)/2,y0+c,z-.02) if sens=='x' else (x0+c,(y0+y1)/2,z-.02),((x1-x0),larg*.93,.04) if sens=='x' else (larg*.93,y1-y0,.04),m,.006)
def tissu(n='tissu',a='#f3ece0',b='#e2d8c8'):return mat(n,a,b,ech=40,rough=.9,bump=.25,bech=120,sheen=.4)
def coussin(p,t,m,r=(0,0,0)):
    k=('coussin',m.name)
    if k not in MEM:
        n=22;v=[];f=[]
        for s in(1,-1):
            for i in range(n+1):
                for j in range(n+1):
                    a=2*i/n-1;b=2*j/n-1;h=((1-abs(a)**3.2)*(1-abs(b)**3.2))**.42;e=1-.07*(1-abs(a)**2)*abs(b)**4;q=1-.07*(1-abs(b)**2)*abs(a)**4;v.append((a*q,b*e,s*h*(1+.03*math.sin(a*7+b*3))))
        N_=(n+1)**2
        for s in(0,1):
            for i in range(n):
                for j in range(n):q=[s*N_+i*(n+1)+j,s*N_+(i+1)*(n+1)+j,s*N_+(i+1)*(n+1)+j+1,s*N_+i*(n+1)+j+1];f.append(q if s==0 else q[::-1])
        MEM[k]=maille('coussin',v,f,m,True)
    return poser(MEM[k],p,r,(t[0]/2,t[1]/2,t[2]/2))
def transat(p,rz=0,toile='#e9e4da',s=1,serv=True):
    b=bois();t=tissu('toile'+toile,toile,toile);e=bpy.data.objects.new('g',None);S.collection.objects.link(e);e.location=p;e.rotation_euler=(0,0,rz);e.scale=(s,s,s);A=[]
    for x in(-.33,.33):A.append(boite((x,0,.3),(.06,2.0,.07),b,.01))
    for x in(-.33,.33):
        for y in(-.85,.85):A.append(boite((x,y,.14),(.06,.06,.28),b,.01))
    for i in range(12):A.append(boite((0,-.9+i*.11,.33),(.66,.07,.025),b,.005))
    A.append(boite((0,-.32,.40),(.66,1.28,.1),t,.04));A.append(boite((0,.60,.63),(.66,.78,.1),t,.04,(.72,0,0)));A.append(coussin((0,.72,.80),(.46,.26,.13),tissu(),(.72,0,0)))
    if serv:
        for i in range(2):A.append(boite((0,-.62+i*.0,.47+i*.05),(.34,.24,.05),tissu('serv%d'%i,'#ffffff' if i else '#c9d8dd','#f0f0ee' if i else '#b5c9d0'),.02))
    for o in A:o.parent=e
    return e
def parasol(p,r=1.5,h=2.5,c='#f5efe3',n=8):
    m=tissu('para'+c,c,c);P=[];f=[];x,y,z=p;tube([(x,y,z),(x,y,z+h+.25)],.03,bois(),10);K=8
    for i in range(n*4):
        a=2*pi*i/(n*4);k=.965+.035*abs(math.cos(a*n/2))
        for j in range(K+1):t=j/K;P.append((x+r*t*k*math.cos(a),y+r*t*k*math.sin(a),z+h+.12-(.62*r/1.5)*t**1.25*(1.0+.05*(1-abs(math.cos(a*n/2)))*t)))
        P.append((x+r*k*math.cos(a),y+r*k*math.sin(a),z+h+.12-.62*r/1.5-.16-.03*abs(math.sin(a*n))))
    Q=K+2;Z=n*4
    for i in range(Z):
        for j in range(Q-1):f.append((i*Q+j,i*Q+j+1,((i+1)%Z)*Q+j+1,((i+1)%Z)*Q+j))
    m2=mat('paratr'+c,c,c,feuille=.35,rough=.9);poser(maille('para',P,f,m2,True));tour([(.001,.14),(.03,.1),(.05,.02),(.02,0)],bois(),(x,y,z+h+.12),12);tour([(.32,0),(.32,.06),(.06,.1),(.05,.25),(.001,.25)],mat('socle','#d8d2c6','#efeae0',rough=.7),(x,y,z),24)
def lanterne(p,r=.25,h=.5,on=1.,forme='cloche'):  # suspension en rotin
    x,y,z=p;m=mat('rotin','#a8733a','#deb377',ech=20,rough=.55,bump=.4);pr={'cloche':lambda t:r*(.28+.72*math.sin(pi*.5*min(1,t*1.25))**.8)*(1-.25*max(0,t-.8)/.2),'poire':lambda t:r*(.35+.65*math.sin(pi*t**1.4))}[forme];n=26;K=14;T=[]
    for i in range(n):
        for s in(1,-1):T.append([(x+pr(t)*math.cos(2*pi*i/n+s*t*1.1),y+pr(t)*math.sin(2*pi*i/n+s*t*1.1),z-h*t) for t in np.linspace(0,1,K)])
    v=[];f=[]
    for t in T:
        q=tube(t,.0045*r/.2+.001,None,4,me=True);b=len(v);v+=[tuple(a.co) for a in q.vertices];f+=[[a+b for a in w.vertices] for w in q.polygons]
    for t in(0,.33,.66,1):
        q=tube([(x+pr(t)*math.cos(a),y+pr(t)*math.sin(a),z-h*t) for a in np.linspace(0,2*pi,25)],.008*r/.2,None,5,me=True);b=len(v);v+=[tuple(a.co) for a in q.vertices];f+=[[a+b for a in w.vertices] for w in q.polygons]
    poser(maille('lant',v,f,m,True));boule((x,y,z-h*.55),.055*r/.2,mat('ampoule%g'%on,'#ffcf8a',em=18*on) if on else mat('amp0','#fff4dd',rough=.3),n=3)
    tube([(x,y,z),(x,y,z+1.6)],.006,mat('fil','#2a221c',rough=.6),6)
    if on:
        l=bpy.data.lights.new('l','POINT');l.energy=28*on*(r/.2);l.color=(1,.72,.42);l.shadow_soft_size=.06;poser(l,(x,y,z-h*.55))
def galets(x0,x1,y0,y1,z,n=60,r=.12,seed=0,m=None):
    g=np.random.default_rng(seed);m=m or mat('galet','#8d8a86','#d9d4cb',ech=1.3,rough=.7,feuille=.001)
    for i in range(n):a=r*g.uniform(.5,1.2);boule((g.uniform(x0,x1),g.uniform(y0,y1),z),(a,a*g.uniform(.7,1),a*.55),m,(0,0,g.uniform(0,6)),n=3)
def rocher(p,s,m=None,seed=0,b=.55):
    o=boule(p,s,m or mat('roche','#4a423d','#8b7d70',ech=1.5,rough=.9,bump=1,bech=6),(0,0,seed),n=5);t=bpy.data.textures.new('v','VORONOI');t.noise_scale=.9;d=o.modifiers.new('d','DISPLACE');d.texture=t;d.strength=b;d.texture_coords='GLOBAL';d.mid_level=.6
    c=bpy.data.textures.new('c','CLOUDS');c.noise_scale=.35;c.noise_depth=5;e=o.modifiers.new('e','DISPLACE');e.texture=c;e.strength=b*.5;e.texture_coords='GLOBAL';return o
# ---------- eau
def eau_mat(nom='eau',c='#7fe0dd',bump=.25,ech=3,rough=.0,absorb=0):
    m=bpy.data.materials.new(nom);m.use_nodes=True;g=N(m.node_tree);g.n.clear();o=g('ShaderNodeOutputMaterial');gl=g('ShaderNodeBsdfGlass');gl.inputs['Color'].default_value=hx(c);gl.inputs['Roughness'].default_value=rough;gl.inputs['IOR'].default_value=1.33;tr=g('ShaderNodeBsdfTransparent');tr.inputs[0].default_value=hx(c);x=g('ShaderNodeMixShader');lp=g('ShaderNodeLightPath');mx=g('ShaderNodeMath',operation='MAXIMUM');g.k(lp.outputs['Is Shadow Ray'],mx.inputs[0]);g.k(lp.outputs['Is Diffuse Ray'],mx.inputs[1]);g.k(mx.outputs[0],x.inputs[0]);g.k(gl.outputs[0],x.inputs[1]);g.k(tr.outputs[0],x.inputs[2]);g.k(x.outputs[0],o.inputs[0])
    tc=g('ShaderNodeTexCoord');n=g('ShaderNodeTexNoise');n.inputs['Scale'].default_value=ech;n.inputs['Detail'].default_value=3;n.inputs['Distortion'].default_value=1.2;g.k(tc.outputs['Object'],n.inputs['Vector']);b=g('ShaderNodeBump');b.inputs['Strength'].default_value=bump;b.inputs['Distance'].default_value=.05;g.k(n.outputs[0],b.inputs['Height']);g.k(b.outputs[0],gl.inputs['Normal']);return m
def carrelage(nom,a,b,joint,t=.12,mort=.006,caus=0,rough=.25):
    m=bpy.data.materials.new(nom);m.use_nodes=True;g=N(m.node_tree);p=[x for x in g.n if x.type=='BSDF_PRINCIPLED'][0];inp(p,'Roughness',rough);tc=g('ShaderNodeTexCoord');k=g('ShaderNodeTexBrick');k.offset=0;k.squash=1;k.inputs['Scale'].default_value=1;k.inputs['Brick Width'].default_value=t;k.inputs['Row Height'].default_value=t;k.inputs['Mortar Size'].default_value=mort;k.inputs['Color1'].default_value=hx(a);k.inputs['Color2'].default_value=hx(b);k.inputs['Mortar'].default_value=hx(joint);g.k(tc.outputs['Object'],k.inputs['Vector']);col=k.outputs[0]
    if caus:  # reflets de soleil au fond de l'eau
        w=g('ShaderNodeTexVoronoi',feature='SMOOTH_F1',voronoi_dimensions='3D');n=g('ShaderNodeTexNoise');n.inputs['Scale'].default_value=1.5;mx=g('ShaderNodeMixRGB');mx.inputs[0].default_value=.25;g.k(tc.outputs['Object'],n.inputs['Vector']);g.k(tc.outputs['Object'],mx.inputs[1]);g.k(n.outputs[1],mx.inputs[2]);w.feature='DISTANCE_TO_EDGE';w.inputs['Scale'].default_value=2.6;g.k(mx.outputs[0],w.inputs['Vector']);r=ramp(g,w.outputs[0],[(0,'#ffffff'),(.05,'#2a2a2a'),(.22,'#000000')]);inp(p,'Emission Strength',caus*.45);mu=g('ShaderNodeMixRGB',blend_type='MULTIPLY');mu.inputs[0].default_value=1;g.k(r,mu.inputs[1]);g.k(col,mu.inputs[2]);g.k(mu.outputs[0],p.inputs['Emission Color'])
    g.k(col,p.inputs['Base Color']);return m
def piscine(contour,z=0,prof=1.3,bord=.32,mb=None,eau=None,fond=None,niv=-.09):
    c=np.asarray(contour,float);n=len(c);fond=fond or carrelage('fondp','#2aa7ad','#56c9c4','#bfeae4',caus=.9);eau=eau or eau_mat();cc=c.mean(0)
    poser(maille('fond',[(x,y,z-prof) for x,y in c],[tuple(range(n))],fond));v=[(x,y,q) for q in(z-prof,z) for x,y in c];poser(maille('paroi',v,[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],fond))
    poser(maille('surf',[(x,y,z+niv) for x,y in c],[tuple(range(n))],eau))
    mb=mb or mat('margelle','#d9cbb2','#efe5d2',ech=3,rough=.6,bump=.2)
    d=np.roll(c,-1,0)-np.roll(c,1,0);d/=np.linalg.norm(d,axis=1)[:,None];nn=np.stack([d[:,1],-d[:,0]],1);sg=1 if ((c-cc)*nn).sum()>0 else -1;e=c+nn*sg*bord;v=[(x,y,z+.03) for x,y in c]+[(x,y,z+.03) for x,y in e]+[(x,y,z-.3) for x,y in c]+[(x,y,z-.3) for x,y in e];f=[]
    for i in range(n):j=(i+1)%n;f+=[(i,j,n+j,n+i),(2*n+i,2*n+j,j,i),(n+i,n+j,3*n+j,3*n+i)]
    bis(poser(maille('marg',v,f,mb,True)),.02)
def courbe(pts,n=12):  # Catmull-Rom fermée
    p=np.asarray(pts,float);k=len(p);o=[]
    for i in range(k):
        a,b,c,d=p[i-1],p[i],p[(i+1)%k],p[(i+2)%k]
        for t in np.linspace(0,1,n,endpoint=False):o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.array(o)
def mer(y0,y1,x=400,z=0,c1='#0c6f8c',c2='#49c6c4',vagues=.35,ech=.35,rive=None,mousse=0,rough=.08):
    m=bpy.data.materials.new('mer');m.use_nodes=True;g=N(m.node_tree);p=[q for q in g.n if q.type=='BSDF_PRINCIPLED'][0];inp(p,'Roughness',rough);inp(p,'IOR',1.33);ge=g('ShaderNodeNewGeometry');sx=g('ShaderNodeSeparateXYZ');g.k(ge.outputs['Position'],sx.inputs[0]);mr=g('ShaderNodeMapRange');mr.inputs[1].default_value=y0;mr.inputs[2].default_value=y0+(rive or 40);g.k(sx.outputs[1],mr.inputs[0]);col=ramp(g,mr.outputs[0],[(0,c2),(1,c1)])
    n=g('ShaderNodeTexNoise');n.inputs['Scale'].default_value=ech;n.inputs['Detail'].default_value=7;mp=g('ShaderNodeMapping');mp.inputs['Scale'].default_value=(.45,1.5,1);g.k(ge.outputs['Position'],mp.inputs[0]);g.k(mp.outputs[0],n.inputs['Vector']);b=g('ShaderNodeBump');b.inputs['Strength'].default_value=vagues;b.inputs['Distance'].default_value=1.2;g.k(n.outputs[0],b.inputs['Height']);g.k(b.outputs[0],p.inputs['Normal'])
    if mousse:
        w=g('ShaderNodeTexNoise');w.inputs['Scale'].default_value=1.6;w.inputs['Detail'].default_value=9;g.k(mp.outputs[0],w.inputs['Vector']);k=ramp(g,w.outputs[0],[(.60-.1*mousse,'#000000'),(.68-.1*mousse,'#ffffff')]);mx=g('ShaderNodeMixRGB');g.k(k,mx.inputs[0]);g.k(col,mx.inputs[1]);mx.inputs[2].default_value=hx('#ffffff');col=mx.outputs[0]
    g.k(col,p.inputs['Base Color']);return poser(maille('mer',[(-x,y0,z),(x,y0,z),(x,y1,z),(-x,y1,z)],[(0,1,2,3)],m))
# ---------- lumière
def ciel(stops,soleil=None,force=1.0,nuages=.0,cn='#ffffff',ech=2.2,etoiles=0,cb='#d8c8d8',seuil=.52):  # dégradé vertical + lueur + nuages
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;g=N(w.node_tree);g.n.clear();o=g('ShaderNodeOutputWorld');bg=g('ShaderNodeBackground');bg.inputs[1].default_value=force;g.k(bg.outputs[0],o.inputs[0]);tc=g('ShaderNodeTexCoord');sx=g('ShaderNodeSeparateXYZ');g.k(tc.outputs['Generated'],sx.inputs[0]);mr=g('ShaderNodeMapRange');mr.inputs[1].default_value=-.05;mr.inputs[2].default_value=.75;g.k(sx.outputs[2],mr.inputs[0]);col=ramp(g,mr.outputs[0],stops)
    if soleil:
        d,c,k,ex=soleil;d=V(d).normalized();dt=g('ShaderNodeVectorMath',operation='DOT_PRODUCT');dt.inputs[1].default_value=d;g.k(tc.outputs['Generated'],dt.inputs[0]);mx=g('ShaderNodeMath',operation='MAXIMUM');mx.inputs[1].default_value=0;g.k(dt.outputs['Value'],mx.inputs[0]);pw=g('ShaderNodeMath',operation='POWER');pw.inputs[1].default_value=ex;g.k(mx.outputs[0],pw.inputs[0]);a=g('ShaderNodeMixRGB',blend_type='ADD');q=g('ShaderNodeMath',operation='MULTIPLY');q.inputs[1].default_value=k;g.k(pw.outputs[0],q.inputs[0]);g.k(q.outputs[0],a.inputs[0]);a.use_clamp=False;g.k(col,a.inputs[1]);a.inputs[2].default_value=hx(c);col=a.outputs[0]
    if nuages:
        dv=g('ShaderNodeMath',operation='ADD');dv.inputs[1].default_value=.12;g.k(sx.outputs[2],dv.inputs[0]);X=g('ShaderNodeMath',operation='DIVIDE');Y=g('ShaderNodeMath',operation='DIVIDE');g.k(sx.outputs[0],X.inputs[0]);g.k(dv.outputs[0],X.inputs[1]);g.k(sx.outputs[1],Y.inputs[0]);g.k(dv.outputs[0],Y.inputs[1]);cv=g('ShaderNodeCombineXYZ');g.k(X.outputs[0],cv.inputs[0]);g.k(Y.outputs[0],cv.inputs[1]);n=g('ShaderNodeTexNoise');n.inputs['Scale'].default_value=ech*.4;n.inputs['Detail'].default_value=9;n.inputs['Roughness'].default_value=.58;n.inputs['Distortion'].default_value=.3;g.k(cv.outputs[0],n.inputs['Vector']);k=ramp(g,n.outputs[0],[(seuil-.04,'#000000'),(seuil+.16,'#ffffff')],'EASE');m2=g('ShaderNodeMath',operation='MULTIPLY');m2.inputs[1].default_value=nuages;g.k(k,m2.inputs[0]);cc=ramp(g,n.outputs[0],[(seuil,cb),(seuil+.2,cn)]);mm=g('ShaderNodeMixRGB');g.k(m2.outputs[0],mm.inputs[0]);g.k(col,mm.inputs[1]);g.k(cc,mm.inputs[2]);col=mm.outputs[0]
    if etoiles:
        vo=g('ShaderNodeTexVoronoi');vo.inputs['Scale'].default_value=130;g.k(tc.outputs['Generated'],vo.inputs['Vector']);k=ramp(g,vo.outputs[0],[(0,'#ffffff'),(.09,'#000000')]);a=g('ShaderNodeMixRGB',blend_type='ADD');a.inputs[0].default_value=etoiles;a.use_clamp=False;g.k(col,a.inputs[1]);g.k(k,a.inputs[2]);col=a.outputs[0]
    g.k(col,bg.inputs[0])
JOUR=[(0,'#cfe9f2'),(.12,'#a5d8ee'),(.45,'#5fb2e2'),(1,'#2b78c4')]
def soleil(d,e=4,c=(1,.93,.82),doux=.02):
    l=bpy.data.lights.new('s','SUN');l.energy=e;l.color=c;l.angle=doux;o=poser(l);o.rotation_euler=V(d).to_track_quat('Z','Y').to_euler();return o
def panneau(p,cible,t,e,c=(1,1,1)):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.size=t;l.color=c;o=poser(l,p);o.rotation_euler=(V(cible)-V(p)).to_track_quat('-Z','Y').to_euler();return o
def jour(d=(-.5,-.6,.75),e=4.2,n=.0,f=.75,**k):ciel(JOUR,(d,'#fff0d0',.5,60),f,n,**k);soleil(d,e)
def nuage(p,s,seed=0,c=None):
    g=np.random.default_rng(seed);P=[]
    for i in range(16):x=g.normal(0,.55);h=max(0,.55-abs(x)*.42);P.append(((x*1.5,g.normal(0,.2),g.uniform(0,h)),)*2+(g.uniform(.16,.30)*(1.35-abs(x)*.5),)*2)
    o=corps(P,c or mat('nuage','#ffffff',rough=1,em=.35),.045,3,p,(0,0,0),s);t=bpy.data.textures.new('n','CLOUDS');t.noise_scale=.22;t.noise_depth=3;d=o.modifiers.new('d','DISPLACE');d.texture=t;d.strength=.22;return o
def montagnes(y,h,x0,x1,c,seed=0,z=0,n=160,pic=None):
    g=np.random.default_rng(seed);ph=g.uniform(0,6,8);v=[];f=[];m=mat('mont'+c,c,rough=1,em=.35,spec=0)
    for i in range(n+1):
        t=i/n;x=x0+(x1-x0)*t;q=sum(math.sin(t*(3+k*5)+ph[k])/(k+1.6) for k in range(8))*.22+.5
        if pic:q=.35*q+sum(a*max(0,1-abs(t-b)/w)**1.25 for a,b,w in pic)
        v+=[(x,y,z-5),(x,y,z+h*q)]
        if i:f.append((2*i-2,2*i,2*i+1,2*i-1))
    return poser(maille('mont',v,f,m))
def brume(y0,y1,d=.01,c='#ffffff',x=80,h=30,z=0,an=.3):
    m=bpy.data.materials.new('brume');m.use_nodes=True;g=N(m.node_tree);g.n.clear();o=g('ShaderNodeOutputMaterial');v=g('ShaderNodeVolumePrincipled');inp(v,'Density',d);inp(v,'Color',hx(c));inp(v,'Anisotropy',an);g.k(v.outputs[0],o.inputs['Volume']);boite((0,(y0+y1)/2,z+h/2),(2*x,y1-y0,h),m,0)
def camera(p,c,f=35,flou=None,dist=None):
    q=bpy.data.cameras.new('c');q.lens=f;q.clip_end=3000;o=poser(q,p);o.rotation_euler=(V(c)-V(p)).to_track_quat('-Z','Y').to_euler();S.camera=o
    if flou:q.dof.use_dof=True;q.dof.aperture_fstop=flou;q.dof.focus_distance=dist or (V(c)-V(p)).length
    return o
def rendu(nom,exp=0.,lueur=.0):
    S.view_settings.exposure=exp;d='/tmp/' if float(os.environ.get('Q','1'))<.8 else 'out/';os.makedirs(d,exist_ok=True);S.render.filepath=d+nom+'.png';t=time.time();bpy.ops.render.render(write_still=True);print('FAIT',nom,round(time.time()-t),'s',flush=True)
def ecume(pts,larg,z=.03,ech=1.4,nom='dent',dens=.5,c='#ffffff'):  # ruban d'écume troué ; pts [(x,y)], larg (gauche,droite)
    m=MATS.get(nom)
    if not m:
        m=bpy.data.materials.new(nom);m.use_nodes=True;g=N(m.node_tree);p=[q for q in g.n if q.type=='BSDF_PRINCIPLED'][0];inp(p,'Base Color',hx(c));inp(p,'Roughness',.8);inp(p,'Subsurface Weight',.2)
        ge=g('ShaderNodeNewGeometry');n=g('ShaderNodeTexNoise');n.inputs['Scale'].default_value=ech;n.inputs['Detail'].default_value=10;n.inputs['Roughness'].default_value=.68;n.inputs['Distortion'].default_value=1.0;g.k(ge.outputs['Position'],n.inputs['Vector']);a=g('ShaderNodeAttribute',attribute_name='v');ad=g('ShaderNodeMath',operation='ADD');g.k(n.outputs[0],ad.inputs[0]);mu=g('ShaderNodeMath',operation='MULTIPLY');g.k(a.outputs['Fac'],mu.inputs[0]);mu.inputs[1].default_value=.55;g.k(mu.outputs[0],ad.inputs[1]);r=ramp(g,ad.outputs[0],[(1.30-dens,'#000000'),(1.42-dens,'#ffffff')]);g.k(r,p.inputs['Alpha']);MATS[nom]=m
    P=np.asarray(pts,float);d=np.gradient(P,axis=0);d/=np.linalg.norm(d,axis=1)[:,None]+1e-9;nn=np.stack([-d[:,1],d[:,0]],1);v=[];f=[];att=[];K=8;la=np.asarray(larg,float)
    for i in range(len(P)):
        for j in range(K+1):
            t=j/K;w=la if la.ndim==1 else la[i];q=P[i]+nn[i]*(-w[1]+(w[0]+w[1])*t);v.append((q[0],q[1],z));att.append(math.sin(pi*t)**.8)
        if i:
            for j in range(K):b=(i-1)*(K+1)+j;f.append((b,b+1,b+K+2,b+K+1))
    return poser(maille('ec',v,f,m,True,att))

def verre_fin(nom='verre',c='#f2fbfa',k=1.35):
    if bpy.data.materials.get(nom):return bpy.data.materials[nom]
    m=bpy.data.materials.new(nom);m.use_nodes=True;g=N(m.node_tree);g.n.clear();o=g('ShaderNodeOutputMaterial');t=g('ShaderNodeBsdfTransparent');t.inputs[0].default_value=hx(c);b=g('ShaderNodeBsdfGlossy');b.inputs['Roughness'].default_value=.02;lw=g('ShaderNodeLayerWeight');lw.inputs[0].default_value=.32;mu=g('ShaderNodeMath',operation='MULTIPLY');mu.inputs[1].default_value=.75;g.k(lw.outputs['Facing'],mu.inputs[0]);lp=g('ShaderNodeLightPath');mi=g('ShaderNodeMath',operation='MULTIPLY');iv=g('ShaderNodeMath',operation='SUBTRACT');iv.inputs[0].default_value=1;g.k(lp.outputs['Is Shadow Ray'],iv.inputs[1]);g.k(mu.outputs[0],mi.inputs[0]);g.k(iv.outputs[0],mi.inputs[1]);x=g('ShaderNodeMixShader');g.k(mi.outputs[0],x.inputs[0]);g.k(t.outputs[0],x.inputs[1]);g.k(b.outputs[0],x.inputs[2]);g.k(x.outputs[0],o.inputs[0]);return m
