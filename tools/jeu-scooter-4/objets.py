# Les objets du bord de route, sculptés pour le jeu (repère du jeu : x, y vers le haut, z vers l'arrière). python3 objets.py [nom ...]
import bpy,bmesh,sys,math,random,json,base64,numpy as np
from mathutils import Vector as V,Matrix,Euler,Quaternion,noise
from mathutils.bvhtree import BVHTree
from math import sin,cos,pi
bpy.ops.wm.read_factory_settings(use_empty=True);C=bpy.context.scene.collection
Y=V((0,1,0))
def h2(c):
    c=c.lstrip('#');c=''.join(x*2 for x in c) if len(c)==3 else c;return np.array([int(c[i:i+2],16)/255 for i in(0,2,4)])
class Pc:
    """assemble des morceaux : points, normales, couleur, rugosité, métal, lumière, ombre figée"""
    def __init__(s,sd=1):s.P=[];s.N=[];s.K=[];s.M=[];s.F=[];s.O=[];s.W=[];s.t=0;s.r=random.Random(sd)
    def pts(s,co,no,fl,col,ro=.8,me=0,em=0,ao=None):
        b=len(s.P);c=h2(col) if isinstance(col,str) else col
        for i,(p,q) in enumerate(zip(co,no)):
            s.P.append(tuple(p));s.N.append(tuple(q));k=c[i] if isinstance(c,list) else c;s.K.append(k);s.M.append((ro,me,em));s.W.append(s.t);s.O.append(1 if ao is None else ao if not isinstance(ao,list) else ao[i])
        for f in fl:
            for i in range(1,len(f)-1):s.F.append((f[0]+b,f[i]+b,f[i+1]+b))
        return s
    def mesh(s,bm,col,ro=.8,me=0,em=0,plat=False,T=None,var=0,ao=None):
        if T is not None:bm.transform(T)
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
        bm.normal_update();c=h2(col) if isinstance(col,str) else col
        if plat:
            co=[];no=[];fl=[];cc=[]
            for f in bm.faces:
                b=len(co);k=c*(1+var*(s.r.random()-.5))
                for v in f.verts:co.append(v.co.copy());no.append(f.normal.copy());cc.append(k)
                fl.append(tuple(range(b,len(co))))
            s.pts(co,no,fl,cc,ro,me,em,ao)
        else:
            bm.verts.index_update();s.pts([v.co.copy() for v in bm.verts],[v.normal.copy() for v in bm.verts],[tuple(v.index for v in f.verts) for f in bm.faces],[c*(1+var*(s.r.random()-.5)) for v in bm.verts] if var else c,ro,me,em,ao)
        bm.free();return s
    def box(s,w,h,d,col,p,r=(0,0,0),bev=.02,ro=.8,me=0,em=0,var=.08,seg=1):
        bm=bmesh.new();bmesh.ops.create_cube(bm,size=1,matrix=Matrix.Diagonal((w,h,d,1)))
        if bev:bmesh.ops.bevel(bm,geom=list(bm.edges),offset=min(bev,min(w,h,d)*.45),segments=seg,affect='EDGES',profile=.6)
        return s.mesh(bm,col,ro,me,em,seg==1,Matrix.Translation(p)@Euler(r).to_matrix().to_4x4(),var)
    def sph(s,rx,ry,rz,col,p,r=(0,0,0),ro=.7,me=0,em=0,n=12,var=0):
        if DET<1:
            if max(rx,ry,rz)<.03:return s
            n=5
        bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=n,v_segments=max(5,n*2//3),radius=1);return s.mesh(bm,col,ro,me,em,False,Matrix.Translation(p)@Euler(r).to_matrix().to_4x4()@Matrix.Diagonal((rx,ry,rz,1)),var)
    def cone(s,a,b,h,col,p,r=(0,0,0),ro=.8,me=0,em=0,n=12,plat=False,var=0):
        bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=True,segments=n,radius1=a,radius2=max(b,1e-4),depth=h);bm.transform(Matrix.Rotation(-pi/2,4,'X'))
        if not plat:
            e=[x for x in bm.edges if len(x.link_faces)==2 and x.calc_face_angle(0)>.9];bmesh.ops.split_edges(bm,edges=e)
        return s.mesh(bm,col,ro,me,em,plat,Matrix.Translation(p)@Euler(r).to_matrix().to_4x4(),var)
    def tube(s,pts,r,col,n=8,ro=.85,var=0,ovale=1,me=0,em=0,ao=None):
        if DET<1:
            if (max(r) if isinstance(r,list) else r)<.012:return s
            n=max(4,n//2)
        pts=[V(p) for p in pts];r=r if isinstance(r,list) else [r]*len(pts);ref=None;co=[];no=[];fl=[];cc=[];c=h2(col) if isinstance(col,str) else [h2(x) if isinstance(x,str) else x for x in col] if isinstance(col,list) else col
        for i,p in enumerate(pts):
            d=(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]).normalized();u=(d.cross(V((1,0,0))) if abs(d.x)<.9 else d.cross(Y)).normalized() if ref is None else (ref-d*ref.dot(d)).normalized();ref=u;w=d.cross(u)
            for k in range(n):t=2*pi*k/n;q=u*cos(t)+w*sin(t)*ovale;co.append(p+q*r[i]);no.append(q.normalized());cc.append((c[i] if isinstance(c,list) else c)*(1+var*(s.r.random()-.5)))
        for i in range(len(pts)-1):
            for k in range(n):a=i*n+k;b=i*n+(k+1)%n;fl.append((a,b,b+n,a+n))
        return s.pts(co,no,fl,cc,ro,me,em,ao)
    def feuille(s,p,d,n,L,w,col,ctr=None,mix=.7,pli=.25,ro=.6,ao=1,pointe=1):
        """feuille à deux faces pliée : 4 triangles, éclairée comme la masse du feuillage"""
        d=d.normalized();t=d.cross(n).normalized();n=t.cross(d).normalized();m=p+d*L*.45;co=[p,m+t*w+n*pli*w,p+d*L-n*pli*L*.5*pointe,m-t*w+n*pli*w,m-n*0];q=n
        if ctr is not None:q=((p+d*L*.4-ctr).normalized()*mix+n*(1-mix)*(1 if n.dot(p-ctr)>0 else -1)).normalized()
        return s.pts(co,[q]*5,[(0,1,4),(1,2,4),(2,3,4),(3,0,4)] if pli>.3 else [(0,1,2),(0,2,3)],col,ro,0,0,ao)
def rampe(a,b,t):return h2(a)*(1-t)+h2(b)*t
def ombre(o,rayon=.5,force=.9,n=28,sol=True):
    """ombre de contact calculée une fois pour toutes"""
    P=[V(p) for p in o.P];F=list(o.F)
    if sol:b=len(P);P+= [V((-9,-.02,-9)),V((9,-.02,-9)),V((9,-.02,9)),V((-9,-.02,9))];F+=[(b,b+1,b+2),(b,b+2,b+3)]
    T=BVHTree.FromPolygons(P,F);D=[]
    for i in range(n):z=1-(i+.5)/n;a=i*2.39996;r=math.sqrt(1-z*z);D.append(V((r*cos(a),r*sin(a),z)))
    for i in range(len(o.P)):
        q=V(o.N[i]);R=q.to_track_quat('Z','Y');k=0;p=P[i]+q*.012
        for d in D:
            h=T.ray_cast(p,R@d,rayon)
            if h[0] is not None:k+=1-h[3]/rayon
        o.O[i]*=max(.18,1-force*k/n*1.25)
DET=1
def chair(o,prim,vox,cible,lisse=6,ro=.8,bruit=0):
    """prim = (forme, couleur) ; les formes sont fondues en une seule peau, chaque point prend la couleur de la forme la plus proche"""
    cible*=DET;vox*=1 if DET==1 else 1.5
    bm=bmesh.new()
    for a,b,ra,rb,col in prim:
        a=V(a);b=V(b);k=max(2,int((b-a).length/(min(ra,rb)*.35))+1)
        for i in range(k):t=i/(k-1);bmesh.ops.create_icosphere(bm,subdivisions=2,radius=ra*(1-t)+rb*t,matrix=Matrix.Translation(a.lerp(b,t)))
    me=bpy.data.meshes.new('c');bm.to_mesh(me);bm.free();ob=bpy.data.objects.new('c',me);C.objects.link(ob)
    m=ob.modifiers.new('r','REMESH');m.mode='VOXEL';m.voxel_size=vox;m=ob.modifiers.new('s','SMOOTH');m.factor=.5;m.iterations=lisse;bpy.context.view_layer.update()
    nf=len(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).data.polygons)*2;m=ob.modifiers.new('d','DECIMATE');m.ratio=min(1,cible/nf);bpy.context.view_layer.update()
    e=bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()));bpy.data.objects.remove(ob);cc=[]
    for v in e.vertices:
        w=[];
        for a,b,ra,rb,col in prim:
            a=V(a);b=V(b);ab=b-a;t=max(0,min(1,(v.co-a).dot(ab)/(ab.length_squared or 1)));w.append((abs((v.co-a-ab*t).length-(ra*(1-t)+rb*t)),col))
        w.sort(key=lambda x:x[0]);d0,d1=w[0][0],w[1][0];k=max(0,min(.5,.5-(d1-d0)/(vox*5)));q=h2(w[0][1])*(1-k)+h2(w[1][1])*k;cc.append(q*(1+bruit*noise.noise(v.co*22)))
    o.pts([v.co.copy() for v in e.vertices],[v.normal.copy() for v in e.vertices],[tuple(p.vertices) for p in e.polygons],cc,ro)
A={}
def objet(f):A[f.__name__]=f;return f

# ---------- Végétation ----------
VERT=['#3f7d2e','#56973a','#6fae45','#2f6a2b','#87b94e']
def palme(o,top,a,el,lg,n,col,seche=0,larg=1,W=.62):
    d=V((cos(a),0,sin(a)));N=n+2;ax=[top+d*lg*(i/N)*cos(el*.6)+Y*lg*(sin(el)*(i/N)-(.62+.35*el+seche*.5)*(i/N)**2) for i in range(N+1)];r=o.r
    o.tube(ax[::3]+[ax[-1]],[.05*(1-.85*i/len(ax[::3])) for i in range(len(ax[::3])+1)],'#8a9a4a' if not seche else '#8f6f42',4)
    for i in range(1,N):
        t=i/N;dr=(ax[i+1]-ax[i-1]).normalized();sd=dr.cross(Y).normalized();up=sd.cross(dr).normalized();L=(W*sin(pi*min(1,t*.86+.12))+.1)*larg*(.92+.16*r.random());w=.045*larg*(18/n)
        for s in(-1,1):
            b=ax[i];di=(sd*s*.86+dr*.55+up*.12).normalized();m=b+di*L*.5+up*.03;tip=b+di*L-Y*L*(.34+.3*seche);q=(up*.75+di*.2+(b-top).normalized()*.25).normalized();k=rampe(col[0],col[1],min(1,.15+.55*t+.35*r.random()))
            o.pts([b-dr*w*.6,b+dr*w*.6,m+dr*w,tip,m-dr*w],[q]*5,[(0,1,2,4),(4,2,3)] if n>10 else [(4,2,3),(0,2,4)],[k*.8,k*.8,k,k*1.1,k],.45,ao=.55+.45*min(1,t*1.8))
def tronc(o,h,pen,n,k,r0=.17,c=('#8d7657','#a58d6b')):
    pts=[];rr=[];cc=[]
    for i in range(k+1):
        t=i/k;p=V((pen*t**1.8,h*t-.2*(1-t),.12*sin(t*3)));pts.append(p);rr.append((r0-.055*t+.09*math.exp(-t*11))*(1.07 if i%2 else .97));cc.append(rampe(*c,.5+.5*(i%2))*(.92+.16*o.r.random()))
    o.tube(pts,rr,cc,n);return pts[-1]
@objet
def palm(o):
    top=tronc(o,7.2,1.1,9,26);r=o.r
    for k in range(17):palme(o,top,k*2.4+.3*r.random(),1.15-.1*k+.1*r.random(),2.5+.5*r.random(),17,(('#3c7a2f','#6da842'),('#4b8a35','#85b84c'),('#33702d','#5f9c3e'))[k%3])
    for k in range(3):palme(o,top-Y*.1,k*2.1+1,-.75,1.7,11,('#9a7a45','#b8975a'),1,.8)
    for k in range(7):o.sph(.13,.15,.13,('#7f9a3c','#9aa845','#a8793c')[k%3],top+V((.2*cos(k*.9),-.16-.08*(k%2),.2*sin(k*.9))),n=8,ro=.5)
@objet
def palm2(o):
    top=tronc(o,7.2,1.1,5,5)
    for k in range(11):palme(o,top,k*2.4,.95-.14*k,2.75,6,(('#3c7a2f','#6da842'),('#4b8a35','#85b84c'))[k%2],0,1,.7)
def masse(o,boules,n,L,cols,fleur=None,tx=0,coeur='#274f24',cn=10,pli=.25):
    """feuillage : un cœur sombre, puis des feuilles posées sur chaque boule"""
    r=o.r;ctr=sum((V(b[0]) for b in boules),V())/len(boules);tot=sum(b[1]**2 for b in boules);bas=min(b[0][1]-b[1] for b in boules);haut=max(b[0][1]+b[1] for b in boules)
    for c,R in boules:
        bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=1,radius=R*.74);[setattr(v,'co',v.co*(.9+.2*r.random())) for v in bm.verts];o.mesh(bm,coeur,.95,T=Matrix.Translation(c),ao=.55)
        for i in range(int(n*R*R/tot)):
            u=V((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1))).normalized();u.y=u.y if u.y>-.55 else -u.y;p=V(c)+u*R*r.uniform(.72,1.02)
            if any((p-V(c2)).length<R2*.72 for c2,R2 in boules):continue
            d=(u*.55+V((r.gauss(0,1),r.gauss(0,1)-.35,r.gauss(0,1)))*.55).normalized();h=(p.y-bas)/(haut-bas);fl=fleur and noise.noise(p*1.3+V((3,1,2)))*.6+u.y*.35+tx>.2 and r.random()<.85
            col=h2(r.choice(fleur)) if fl else rampe(cols[0],cols[1],max(0,min(1,.15+.6*h+.35*r.random())));o.feuille(p,d,u,L*(.75+.5*r.random())*(.8 if fl else 1),L*.3*(1.25 if fl else 1),col,V(c)*.6+ctr*.4,.78,pli,.5,.5+.5*min(1,h*1.25+.12))
def branches(o,noeuds,c='#6d5a47'):
    for a,b,r0,r1 in noeuds:a=V(a);b=V(b);m=a.lerp(b,.5)+V((.08*o.r.gauss(0,1),.05,.08*o.r.gauss(0,1)));o.tube([a,m,b],[r0,(r0+r1)/2,r1],c,8,.95,.18)
B_=[((0,5.05,0),1.35),((1.35,4.5,.35),1.12),((-1.35,4.55,.1),1.15),((.35,4.4,-1.25),1.05),((-.35,4.35,1.2),1.08),((.75,5.5,-.5),.85),((-.8,5.5,.45),.85),((1.95,3.95,-.5),.7),((-2.0,3.95,-.4),.72)]
@objet
def arbre(o):
    branches(o,[((0,-.2,0),(.1,2.3,0),.3,.21),((.1,2.2,0),(1.3,4.3,.3),.15,.06),((.08,2.1,0),(-1.3,4.3,.1),.16,.06),((.1,2.3,0),(.3,4.2,-1.1),.13,.05),((.1,2.3,0),(-.3,4.3,1.1),.13,.05),((.1,2.3,0),(0,4.8,0),.15,.06)]);masse(o,B_,1500,.42,('#2f6428','#7fae48'))
@objet
def arbre2(o):o.tube([(0,-.2,0),(.1,2.4,0),(0,4.2,0)],[.28,.2,.1],'#6d5a47',5);masse(o,B_,210,.95,('#2f6428','#7fae48'),cn=6)
def frangi_(o,n,k):
    r=o.r;T=[]
    def pousse(a,d,L,R,g):
        b=a+d*L;o.tube([a,a.lerp(b,.5)+V((0,.03,0)),b],[R,R*.92,R*.85],'#9c9184' if g<3 else '#a8a08c',k,.9,.12)
        if g==3:T.append((b,d));return
        for i in range(3 if g<2 else 2):an=i*2.2+r.random()*1.2+g;q=(d*.75+V((cos(an),.28,sin(an)))*.78).normalized();pousse(b,q,L*.66,R*.7,g+1)
    pousse(V((0,-.1,0)),V((.08,1,.02)).normalized(),1.25,.16,0)
    for b,d in T:
        for i in range(n):an=i*2.4+r.random();q=(d*.5+V((cos(an),.25,sin(an)))).normalized();o.feuille(b,q,(d+Y*.5).normalized(),.44+.12*r.random(),.085,rampe('#3a7a34','#79b04c',r.random()),b-d*.5,.55,.25,.4,.65+.35*r.random())
        if r.random()<(.7 if n>5 else .5):
            for i in range(4 if n>5 else 2):
                p=b+d*.16+V((r.gauss(0,.09),r.uniform(0,.1),r.gauss(0,.09)))
                if n>5:
                    for e in range(5):q=V((cos(e*1.257),.35,sin(e*1.257)));o.feuille(p,q,Y,.095,.036,'#fff8ec',None,ro=.6)
                    o.sph(.022,.015,.022,'#ffc832',p+Y*.012,n=5)
                else:o.feuille(p-V((.08,0,0)),V((1,.1,0)),Y,.18,.08,'#fff4dc')
@objet
def frangi(o):frangi_(o,9,6)
@objet
def frangi2(o):frangi_(o,4,3)
def banane_(o,nb,seg):
    r=o.r
    for q in range(3):
        x,z=.45*cos(q*2.1),.45*sin(q*2.1);H=(2.1,1.6,1.25)[q];b=V((x,0,z));top=b+V((x*.25,H,z*.25));o.tube([b-Y*.1,b.lerp(top,.5),top],[.14,.12,.075],['#7d8f4a','#93a457','#a9bb62'],7 if seg>4 else 4)
        for k in range(nb-q):
            a=k*2.4+q;el=1.25-.17*k;L=1.95-.25*q;d=V((cos(a),0,sin(a)));sd=V((-sin(a),0,cos(a)));ax=[top+d*L*(i/seg)*cos(el*.55)+Y*L*(sin(el)*(i/seg)-(.75)*(i/seg)**2) for i in range(seg+1)];kc=rampe('#3f8a34','#86bf4a',r.random())
            for i in range(seg):
                for s in(-1,1):
                    f=lambda u:.31*min(1,(sin(pi*min(1,u*.9+.08)))**.6)*(1 if u<.97 else .25);u0,u1=i/seg,(i+1)/seg;j=.02+.1*(r.random()<.35);p=[ax[i],ax[i+1],ax[i+1]+sd*s*f(u1)-d*0-Y*.09,ax[i]+sd*s*f(u0+.02)-Y*.09]
                    if i:p[3]=p[3]+(ax[i+1]-ax[i])*j
                    n=(Y*.8+sd*s*.3-d*.1).normalized();o.pts(p,[n]*4,[(0,1,2,3)],[kc*1.12,kc*1.12,kc*.86,kc*.86],.4,ao=.6+.4*u1)
            o.tube(ax[::2] if seg>4 else ax,[.03*(1-.7*i/len(ax)) for i in range(len(ax[::2] if seg>4 else ax))],'#b9cc72',3)
@objet
def banane(o):banane_(o,8,10)
@objet
def banane2(o):banane_(o,5,4)
BB=[((0,.62,0),.62),((.62,.5,.1),.5),((-.62,.52,-.05),.52),((.2,.85,-.22),.42),((-.3,.88,.18),.42),((1.02,.36,-.1),.33),((-1.02,.36,.12),.34)]
@objet
def bush(o):masse(o,BB,1150,.17,('#2f5f2a','#6f9f42'),['#d8327c','#ec5a9b','#f58ab8','#c4246c'],.12)
@objet
def bush2(o):masse(o,BB,150,.4,('#2f5f2a','#6f9f42'),['#d8327c','#ec5a9b','#c4246c'],.12)

# ---------- Autel, penjor ----------
def chaume(o,w,d,y,h,n=4,cols=('#4a3a2c','#6b543c'),k=16):
    for e in range(n):
        f=1-e*.22;y0=y+e*h*.22;W,D=w*f/2,d*f/2;w2,d2=W*.42,D*.42;H=h*.36
        o.pts([V((-W,y0,D)),V((W,y0,D)),V((W,y0,-D)),V((-W,y0,-D)),V((-w2,y0+H,d2)),V((w2,y0+H,d2)),V((w2,y0+H,-d2)),V((-w2,y0+H,-d2))],[V((-.4,.6,.7)),V((.4,.6,.7)),V((.4,.6,-.7)),V((-.4,.6,-.7))]*2,[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(3,2,1,0)],cols[0],.95)
        for s in range(4):
            a=[V((-W,y0,D)),V((W,y0,D)),V((W,y0,-D)),V((-W,y0,-D))];p,q=a[s],a[(s+1)%4];nn=(q-p).cross(Y).normalized()*-1;nn=nn if nn.dot((p+q)/2-V((0,y0,0)))>0 else -nn;L=max(4,int(k*(q-p).length/ w))
            for i in range(L):
                u=i/L;c=p.lerp(q,u);c2=p.lerp(q,(i+1.25)/L);t=c.lerp(c2,.5);kk=rampe(*cols,o.r.random());b=.045*w*(.7+.8*o.r.random());o.pts([c-nn*.12*w*f+Y*.13*h,c2-nn*.12*w*f+Y*.13*h,c2+nn*.02-Y*b,c+nn*.02-Y*b*.6],[(nn+Y*.7).normalized()]*4,[(0,1,2,3),(3,2,1,0)],[kk,kk,kk*.85,kk*.85],.95)
@objet
def shrine(o):
    P1,P2,P3='#8d8379','#a39a8f','#776e66'
    for w,h,y,c in((1.12,.16,.08,P3),(.98,.14,.23,P1),(.84,.12,.36,P2),(.66,.1,.47,P1)):o.box(w,h,w,c,(0,y,0),bev=.025)
    o.box(.5,1.05,.5,P2,(0,1.02,0),bev=.02);o.box(.62,.08,.62,P1,(0,.56,0));
    for sx in(-1,1):
        for sz in(-1,1):o.box(.1,1.0,.1,P1,(sx*.25,1.02,sz*.25));o.cone(.07,.02,.16,P1,(sx*.46,.5,sz*.46),n=4,plat=True)
    # tissu à carreaux (poleng), un peu flottant, noué d'un ruban jaune
    for f in range(4):
        a=f*pi/2;R=Matrix.Rotation(a,3,'Y');K=9
        for i in range(K):
            for j in range(8):
                q=lambda u,v:R@V((-.34+.68*u,.72+.62*v,.315+.018*sin(u*14+f)*(1-v)));p=[q(i/K,j/8),q((i+1)/K,j/8),q((i+1)/K,(j+1)/8),q(i/K,(j+1)/8)];o.pts(p,[R@V((.25*sin(i*1.6+f),.1,1)).normalized()]*4,[(0,1,2,3)],('#1b181d','#f4f0ea','#8b868a')[0 if (i+j)%2 else 1 if i%2==0 else 2],.9)
    o.box(.74,.07,.74,'#e7b53a',(0,1.35,0),bev=.02)
    for w,h,y,c in((.72,.1,1.55,P1),(.9,.1,1.65,P2),(1.0,.08,1.74,P3)):o.box(w,h,w,c,(0,y,0),bev=.02)
    o.box(.6,.5,.06,'#8c5a2c',(0,2.02,-.24));[o.box(.06,.5,.5,'#8c5a2c',(s*.27,2.02,0)) for s in(-1,1)];o.box(.4,.34,.04,'#d8a441',(0,2.0,-.19),ro=.4,me=.4)
    for i in range(5):o.box(.06,.05,.05,'#d8a441',(-.24+.12*i,2.25,.24),ro=.4,me=.4)
    chaume(o,1.25,1.25,2.32,1.0,4);o.cone(.07,.0,.32,'#d8a441',(0,3.2,0),n=8,ro=.35,me=.5);o.sph(.075,.06,.075,'#d8a441',(0,3.06,0),n=8,ro=.35,me=.5)
    for k in range(9):a=k*2.4;q=.05*math.sqrt(k)*1.6;o.sph(.035,.022,.035,('#ffd23f','#ee4a83','#fff8ee','#ff7a3d')[k%4],(q*cos(a),1.815,.36+q*.5*sin(a)),n=6)
    o.box(.3,.03,.24,'#7cae42',(0,1.79,.36));o.tube([(.09,1.8,.4),(.14,2.1,.44)],.007,'#a5572f',4);o.sph(.014,.014,.014,'#ff7a33',(.142,2.115,.44),n=5,em=1)
    # parasol à franges
    o.tube([(.78,-.05,.25),(.78,2.85,.25)],.022,'#8a6a3c',6);o.cone(.6,.02,.3,'#f2c23c',(.78,2.78,.25),n=16)
    for i in range(32):a=i*pi/16;b=a+pi/16;c=V((.78,2.63,.25));o.pts([c+V((.6*cos(a),0,.6*sin(a))),c+V((.6*cos(b),0,.6*sin(b))),c+V((.62*cos((a+b)/2),-.2,.62*sin((a+b)/2)))],[V((cos(a),.1,sin(a)))]*3,[(0,1,2),(2,1,0)],('#fff4d0','#d8432f')[i%2],.8)
@objet
def penjor(o):
    c=[(0,0,0),(.03,1.5,0),(.08,3,0),(.2,4.6,0),(.55,6.1,0),(1.15,7.05,0),(1.8,7.1,0),(2.2,6.55,0)];cv=[]
    for i in range(len(c)-1):
        p=[V(c[max(0,min(len(c)-1,i+j))]) for j in(-1,0,1,2)]
        for k in range(4):t=k/4;cv.append(.5*((2*p[1])+(p[2]-p[0])*t+(2*p[0]-5*p[1]+4*p[2]-p[3])*t*t+(3*p[1]-p[0]-3*p[2]+p[3])*t**3))
    cv.append(V(c[-1]));n=len(cv);o.tube(cv,[(.062-.042*i/n)*(1.12 if i%3==0 else 1) for i in range(n)],[h2('#c9a552' if i%3 else '#a07c36') for i in range(n)],7,.6);r=o.r;P=('#efdc9a','#f8edc4','#d9bd6a','#c8b45a')
    for i in range(4,n):
        p=cv[i];d=(cv[min(n-1,i+1)]-cv[i-1]).normalized()
        for k in range(5):
            a=k*1.257+i;u=V((cos(a),0,sin(a)));u=(u-d*u.dot(d)).normalized();q=p+d*(.18*r.random());L=r.uniform(.22,.42);o.feuille(q,(u*.9-Y*.75).normalized(),(u+Y).normalized(),L,.035,r.choice(P),None,0,.2,.7,.85)
        if i%3==0:
            for s in(-1,1):b=p+V((0,0,s*.03));o.pts([b,b+V((.05,-.05,s*.14)),b+V((.0,-.42,s*.17)),b+V((-.05,-.05,s*.14))],[V((0,.2,s))]*4,[(0,1,2,3),(3,2,1,0)],P[1],.7)
    e=cv[-1];o.tube([e,e-Y*.3],.012,'#8a6a3c',4);o.sph(.13,.17,.13,'#f3e3a8',e-Y*.42,n=8)
    for k in range(12):a=k*pi/6;u=V((cos(a),0,sin(a)));o.pts([e+u*.13-Y*.45,e+V((cos(a+.4),0,sin(a+.4)))*.13-Y*.45,e+u*.2-Y*(1.0+.25*(k%2))],[u]*3,[(0,1,2),(2,1,0)],P[k%3],.7)
    for k in range(6):w=.17-.012*k;y=.95-.0*k;o.box(w*2.1,.13,.025,('#e8c867','#f8edc4')[k%2],(.0,2.35-k*.15,.085),bev=.004)
    o.box(.34,.3,.3,'#c9a552',(0,1.35,.17),bev=.02);chaume(o,.5,.45,1.55,.32,2,('#a88338','#d6b765'),8)

# ---------- Animaux ----------
@objet
def dog(o):
    a,b,s='#b97a43','#ecd2a8','#8f5a30';p=[((0,.55,-.3),(0,.56,.1),.155,.165,a),((0,.53,.1),(0,.6,.27),.17,.135,a),((0,.47,-.12),(0,.49,.2),.12,.13,b),((0,.62,.27),(0,.8,.42),.105,.1,a),((0,.88,.45),(0,.87,.5),.125,.115,a),((0,.83,.56),(0,.8,.7),.075,.05,b),((0,.77,.55),(0,.765,.66),.05,.036,b),((0,.66,.36),(0,.56,.33),.075,.08,b)]
    for x in(-1,1):
        p+=[((x*.095,.52,.2),(x*.1,.3,.2),.075,.045,a),((x*.1,.3,.2),(x*.1,.07,.21),.04,.034,b),((x*.1,.04,.215),(x*.1,.035,.27),.042,.036,b),((x*.1,.52,-.3),(x*.115,.33,-.3),.105,.062,a),((x*.115,.33,-.3),(x*.115,.2,-.4),.052,.036,a),((x*.115,.2,-.4),(x*.115,.05,-.36),.036,.034,b),((x*.115,.035,-.35),(x*.115,.032,-.3),.042,.036,b)]
    chair(o,p,.021,2300,5,.85,.12);n='#1d161a'
    o.sph(.03,.024,.024,n,(0,.825,.752),n=8,ro=.25)
    for x in(-1,1):
        o.sph(.022,.025,.014,n,(x*.055,.905,.602),n=8,ro=.12);o.sph(.007,.007,.004,'#fff',(x*.05,.915,.616),n=5,em=.4)
        e=V((x*.085,.96,.44));o.pts([e+V((-x*.05,.0,.03)),e+V((x*.045,-.02,.0)),e+V((x*.05,.17,-.01)),e+V((0,.02,-.05))],[V((0,.2,1)),V((x*.6,.1,.7)),V((x*.4,.6,.5)),V((0,.1,-1))],[(0,1,2),(1,3,2),(3,0,2)],[h2(s),h2(s),h2(s)*.8,h2(s)],.9);e+=V((0,.012,.021));o.pts([e+V((-x*.025,.02,.012)),e+V((x*.028,.0,-.006)),e+V((x*.04,.115,-.022))],[V((0,.1,1))]*3,[(0,1,2),(2,1,0)],'#d79a86',.9)
    bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=False,segments=14,radius1=.118,radius2=.108,depth=.045);o.mesh(bm,'#c5382d',.6,T=Matrix.Translation((0,.715,.352))@Matrix.Rotation(-1.05,4,'X'));o.sph(.022,.026,.01,'#e0a83c',(0,.655,.44),n=6,me=.6,ro=.3)
@objet
def queue(o):
    pts=[(0,0,0),(0,.1,-.11),(0,.22,-.17),(0,.33,-.13),(0,.38,-.05)];o.tube(pts,[.045,.048,.045,.034,.012],[h2('#b97a43')]*3+[h2('#ecd2a8')]*2,8,.9)
@objet
def hen(o):
    a,b,c='#a8431f','#d9803a','#6d2a16';p=[((0,.36,-.12),(0,.37,.08),.15,.165,a),((0,.42,.1),(0,.5,.19),.13,.09,b),((0,.5,.19),(0,.67,.23),.075,.058,b),((0,.72,.245),(0,.73,.255),.07,.066,b),((0,.42,-.22),(0,.52,-.3),.1,.06,c)]
    for x in(-1,1):p+=[((x*.075,.27,.0),(x*.075,.2,.01),.065,.035,a)]
    chair(o,p,.02,1100,4,.75,.18);r=o.r
    for x in(-1,1): # ailes en plumes
        for i in range(11):q=V((x*(.155+.012*(i%3)),.45-.028*(i%4),.1-.028*i));o.feuille(q,V((x*.12,-.32,-1)),V((x,.25,0)),.19,.04,rampe('#7d2f17','#c4602c',r.random()),None,ro=.5,pli=.2)
        o.sph(.014,.015,.009,'#1b1418',(x*.06,.745,.295),n=6,ro=.1);o.sph(.028,.034,.014,'#d5342f',(x*.05,.69,.29),n=6);k='#e0a040';o.tube([(x*.075,.21,.01),(x*.075,.1,.0),(x*.075,.02,.02)],.012,k,5)
        for q in(-.75,0,.75):o.tube([(x*.075,.018,.02),(x*.075+.075*sin(q),.01,.02+.075*cos(q))],[.01,.005],k,4)
        o.tube([(x*.075,.018,.02),(x*.075,.01,-.03)],[.009,.004],k,4)
    for i in range(26):an=r.uniform(-1.2,1.2);y=r.uniform(.42,.64);q=V((.1*sin(an)*(1.55-1.3*(y-.42)/.22*.6),y,.19+.09*cos(an)*(1.3-(y-.42)*2)));o.feuille(q,V((sin(an)*.35,-1,.25*cos(an))),V((sin(an),.2,cos(an))),.1,.024,rampe('#d9803a','#f0b25a',r.random()),None,ro=.5)
    for i in range(13):u=(i-6)/6;L=.34+.1*cos(u*2);o.feuille(V((u*.045,.5,-.27)),V((u*.42,1.0-.35*abs(u),-.62-.3*(i%2))),V((u,.4,-1)),L,.036,('#1f4f42','#2f7a5f','#123a33','#5a2418')[i%4],None,ro=.3,pli=.2)
    for i in range(5):o.sph(.014,.034-.006*abs(i-1.6),.022,'#d5282c',(0,.808-.008*abs(i-1.5),.3-i*.027),n=6)
    o.cone(.022,.002,.075,'#e9b23c',(0,.722,.345),(pi/2,0,0),n=6);o.sph(.014,.034,.012,'#d5282c',(0,.665,.31),n=6)

# ---------- À ramasser ----------
@objet
def cle(o):
    L='#d9a63c';bm=bmesh.new();n,m=22,8
    vs=[[bm.verts.new(((.15+.032*cos(b))*cos(a),.8+(.15+.032*cos(b))*sin(a)*.92,.026*sin(b))) for b in [2*pi*j/m for j in range(m)]] for a in [2*pi*i/n for i in range(n)]]
    for i in range(n):
        for j in range(m):bm.faces.new((vs[i][j],vs[(i+1)%n][j],vs[(i+1)%n][(j+1)%m],vs[i][(j+1)%m]))
    o.mesh(bm,L,.22,1);o.tube([(0,.66,0),(0,.62,0),(0,.6,0),(0,.57,0),(0,.55,0),(0,.2,0),(0,.18,0)],[.032,.055,.05,.055,.034,.032,.02],L,10,.22,me=1)
    for y,w in((.25,.13),(.33,.09),(.4,.12)):o.box(w,.045,.03,L,(w/2+.015,y,0),bev=.008,ro=.22,me=1,var=0)
    o.tube([(-.1,.7,.02),(-.2,.62,.05),(-.26,.52,.07)],.011,'#8c2f24',5);R=Matrix.Translation((-.29,.34,.08))@Euler((0,.2,-.22)).to_matrix().to_4x4();bm=bmesh.new();bmesh.ops.create_cube(bm,size=1,matrix=Matrix.Diagonal((.2,.32,.045,1)));bmesh.ops.bevel(bm,geom=list(bm.edges),offset=.02,segments=2,affect='EDGES');o.mesh(bm,'#5a2a40',.45,T=R)
    # le symbole Unaya sur le porte-clés
    for rr,w in((.062,.011),(.034,.005)):
        pts=[V((-rr,.085,.03))]+[V((-rr*cos(t),-.02-rr*sin(t),.03)) for t in [pi*i/8 for i in range(9)]]+[V((rr,.085,.03))];o.tube([R@p for p in pts],w,'#e6bd94',4,.4,ovale=1,me=.6)
    o.sph(.013,.013,.008,'#e6bd94',R@V((0,.05,.03)),n=6)
@objet
def serv(o):
    for k in range(3):
        y=.09+k*.165;w,d=.58-.03*k,.42-.02*k;c=('#fbf7ee','#e2a98f','#fbf7ee')[k]
        for q in range(3):
            bm=bmesh.new();bmesh.ops.create_cube(bm,size=1,matrix=Matrix.Diagonal((w,.056,d,1)));bmesh.ops.subdivide_edges(bm,edges=list(bm.edges),cuts=3,use_grid_fill=True);[setattr(v,'co',v.co+V((0,.008*noise.noise(v.co*9+V((k,q,0))),0))) for v in bm.verts];bm.normal_update();e=[x for x in bm.edges if x.calc_face_angle(0)>1];bmesh.ops.bevel(bm,geom=e,offset=.022,segments=2,affect='EDGES',profile=.5);o.mesh(bm,h2(c)*(1-.05*(q==1)),.95,T=Matrix.Translation((.004*q,y-.05+q*.052,0)))
        o.box(w*.9,.012,.03,('#c98f72','#fbf7ee','#c98f72')[k],(0,y+.06,d/2+.005),bev=.004)
    for k in range(5):a=k*1.257;q=V((cos(a),.28,sin(a)));o.feuille(V((0,.545,0)),q,Y,.13,.048,'#fffaf0',None,pli=.32,ro=.6)
    o.sph(.026,.016,.026,'#ffc832',(0,.556,0),n=7)
@objet
def fleur(o):
    n=18;co=[];no=[];fl=[];cc=[]
    for j in range(5):
        for i in range(n):a=2*pi*i/n;t=j/4;R=.045+.12*t+(.012*sin(a*6) if j>2 else 0);co.append(V((R*cos(a),.05+.42*t+(.03*sin(a*3+1) if j==4 else 0),R*sin(a))));no.append(V((cos(a),-.15,sin(a))).normalized());cc.append(rampe('#d9bd8f','#efdcb6',(i*7%5)/5))
    for j in range(4):
        for i in range(n):a=j*n+i;b=j*n+(i+1)%n;fl+=[(a,a+n,b+n,b)]
    o.pts(co,no,fl,cc,.9);o.tube([V((.092*cos(a),.26,.092*sin(a))) for a in [2*pi*i/12 for i in range(13)]],.014,'#b8432f',5);r=o.r
    for s in(-1,1):o.feuille(V((s*.02,.26,.1)),V((s,.35,.1)),V((0,0,1)),.11,.04,'#b8432f',None)
    for k in range(11):
        a=k*2.4;q=.062*math.sqrt(k);p=V((q*cos(a),.6-q*.5,q*sin(a)));u=(V((cos(a)*q*5,1,sin(a)*q*5))).normalized();c=('#e63f7c','#ffb52e','#fdf3e6','#ff7040','#c92a6c')[k%5];t1=u.cross(V((1,0,.1))).normalized();t2=u.cross(t1)
        for ring,(m,L,op) in enumerate(((6,.085,.25),(5,.06,.9),(3,.035,2.2))):
            for i in range(m):b=2*pi*i/m+ring*.5;d=(t1*cos(b)+t2*sin(b)+u*op).normalized();o.feuille(p+u*.012*ring,d,(u+d*-.4).normalized(),L,L*.42,h2(c)*(1.05-.12*ring+.08*r.random()),None,pli=.32,ro=.65,ao=.75+.25*(ring<1))
        o.sph(.014,.012,.014,'#ffd24a',p+u*.035,n=5)
        if k>3:o.feuille(p-u*.05,(V((cos(a+.5),.35,sin(a+.5)))).normalized(),u,.17,.045,rampe('#2f6a2b','#6fae45',r.random()),None,ro=.5)


# ---------- Les gens ----------  (o.t : 0 fixe, 1 bras qui bouge, 2 tissu dont la couleur change, 3 les deux)
def drap(o,prof,colf,nx=22,ro=.9,pl=0,cx=0,cz=0):
    """tissu en rond : prof = (y, demi-largeur, demi-profondeur, décalage z), couleur selon (tour, hauteur), pl = plis"""
    if DET<1:nx=max(9,nx//2);prof=[prof[0]]+prof[1:-1][::2]+[prof[-1]]
    n=len(prof);co=[];no=[];cc=[];fl=[]
    for j,(y,a,b,dz) in enumerate(prof):
        for i in range(nx):t=2*pi*i/nx;k=1+pl*sin(t*7+j*.25)*(1-j/(n-1));co.append(V((cx+a*k*cos(t),y,cz+dz+b*k*sin(t))));cc.append(h2(colf(i/nx,j/(n-1))) if isinstance(colf(i/nx,j/(n-1)),str) else colf(i/nx,j/(n-1)))
    for j in range(n):
        for i in range(nx):p=co[j*nx+(i+1)%nx]-co[j*nx+(i-1)%nx];q=co[min(n-1,j+1)*nx+i]-co[max(0,j-1)*nx+i];m=q.cross(p).normalized();c=V((cx,co[j*nx+i].y,cz+prof[j][3]));no.append(m if m.dot(co[j*nx+i]-c)>0 else -m)
    for j in range(n-1):
        for i in range(nx):a=j*nx+i;b=j*nx+(i+1)%nx;fl.append((a,a+nx,b+nx,b))
    o.pts(co,no,fl,cc,ro)
P1_,P2_='#bd8961','#cf9d76'
def tete(o,y,z=0,p=P1_,femme=0,cheveu='#1c1518',barbe=0,k=1):
    c=V((0,y,z));chair(o,[(c+V((0,-.035,.01)),c+V((0,.045,-.008)),.106*k,.122*k,p),(c+V((0,-.085,.045)),c+V((0,-.07,.05)),.045*k,.05*k,p),(c+V((0,-.2,-.012)),c+V((0,-.08,-.01)),.046*k,.05*k,p),(c+V((0,-.005,.118*k)),c+V((0,-.028,.128*k)),.013,.019,p),(c+V((-.118*k,-.01,.0)),c+V((-.12*k,.015,-.004)),.02,.024,p),(c+V((.118*k,-.01,.0)),c+V((.12*k,.015,-.004)),.02,.024,p)],.0135,1000,3,.6)
    for x in(-1,1):
        o.sph(.0165,.02,.01,'#fbf7f2',c+V((x*.043,.018,.104*k)),n=8,ro=.3);o.sph(.0105,.0145,.007,'#1a1214',c+V((x*.043,.017,.1125*k)),n=7,ro=.1);o.tube([c+V((x*.024,.052,.112*k)),c+V((x*.045,.06,.107*k)),c+V((x*.066,.051,.093*k))],.0052,cheveu,4)
    o.pts([c+V(((i/6-.5)*.066,-.052-.017*sin(pi*i/6),.1215*k-abs(i/6-.5)*.026)) for i in range(7)]+[c+V(((i/6-.5)*.066,-.05-.002*sin(pi*i/6),.1235*k-abs(i/6-.5)*.026)) for i in range(7)],[V((0,0,1))]*14,[(i,i+1,i+8,i+7) for i in range(6)],'#fdf6f0',.4)
    o.tube([c+V(((i/6-.5)*.078,-.052-.024*sin(pi*i/6),.119*k-abs(i/6-.5)*.026)) for i in range(7)],.0045,'#a24c42' if femme else '#7d4233',4)
    H=[(c+V((0,.052,-.035)),c+V((0,.072,-.012)),.119*k,.117*k,cheveu),(c+V((0,-.02,-.055)),c+V((0,.03,-.05)),.095*k,.11*k,cheveu)]
    for x in(-1,1):H+=[(c+V((x*.085,.07,.045))*1,c+V((x*.02,.112,.055)),.036,.042,cheveu)]+([(c+V((x*.108,.045,.03)),c+V((x*.108,-.03,-.03)),.026,.04,cheveu)] if femme else [(c+V((x*.108,.045,.02)),c+V((x*.108,.02,-.02)),.02,.03,cheveu)])
    if femme:H+=[(c+V((-.03,-.03,-.17)),c+V((.03,-.01,-.175)),.066,.066,cheveu)]
    chair(o,H,.016,620,3,.42)
    if femme:
        for x in(-1,1):o.sph(.013,.016,.01,'#e8b94a',c+V((x*.124,-.045,.005)),n=6,ro=.25,me=.6)
def bras(o,x,E,H,p=P1_,manche=None,lm=.55,r=.04,epy=1.25,tag=0,main=None):
    S_=V((x*.165,epy,0));E=V(E);H=V(H);k=o.t;o.t=1 if tag else 0;d=(H-E).normalized();chair(o,[(S_.lerp(E,.3),E,r,r*.84,p),(E,H,r*.82,r*.62,p),(H,H+d*.055,r*.72,r*.66,p),(H+d*.05,H+d*.1,r*.45,r*.3,p),(H+d*.01,H+d*.045+V((-x*.03,.01,.025)),r*.32,r*.26,p)],.0135,520,2,.6)
    if manche is not None:o.t=(3 if tag else 2) if manche=='T' else (1 if tag else 0);M=S_.lerp(E,lm) if lm<=1 else E.lerp(H,lm-1);pts=[S_+V((-x*.035,.012,0)),S_.lerp(M,.45) if lm<=1 else E,M];o.tube(pts,[r*1.62,r*1.5,r*1.42 if lm<=1 else r*1.2],'#f4efe8' if manche=='T' else manche,10,.9)
    o.t=k
def torse(o,col,y0=.84,larg=1,col2=None,tag=0):
    k=o.t;o.t=tag;c='#f4efe8' if col=='T' else col;drap(o,[(y0,.152*larg,.108,0),(.95,.148*larg,.102,0),(1.06,.158*larg,.108,.004),(1.16,.17*larg,.108,.002),(1.235,.166*larg,.092,-.004),(1.285,.112*larg,.07,-.008),(1.315,.056,.052,-.01)],lambda u,v:c,20);o.t=k
def pied(o,x,z=0,p=P1_,tong='#3a3f55'):
    o.box(.082,.018,.2,tong,(x,.012,z+.045),bev=.008);chair(o,[((x,.05,z),(x,.035,z+.09),.036,.03,p),((x,.045,z),(x,.13,z-.005),.034,.032,p)],.014,160,2,.6);o.tube([(x-.03,.03,z+.03),(x,.065,z+.085),(x+.03,.03,z+.03)],.006,tong,4)
def jambes(o,p,G):
    for x,(hy,kn,ft) in zip((-1,1),G):chair(o,[((x*.08,hy,0),kn,.075,.05,p),(kn,ft,.052,.034,p)],.016,420,3,.6)
def batik(a,b,c):
    A_,B_,C_=h2(a),h2(b),h2(c)
    def f(u,v):
        if v<.12:return C_
        k=(int(u*30)+int(v*13)*2)%6;return B_ if k in(0,) else C_ if k==3 else A_*(1.12 if k in(1,5) else 1)
    return f
def poleng(u,v):i=int(u*24);j=int(v*10);return h2('#1d1a1f') if (i+j)%2 else h2('#f2eee8') if i%2 else h2('#8f8a8e')
def tissu(o,prof,colf,nx=22,pl=.025):
    """tissu à motif net : chaque carreau a sa couleur"""
    if DET<1:drap(o,prof,colf,nx,.9,pl);return
    n=len(prof);P=lambda i,j:(lambda t,k:V((prof[j][1]*k*cos(t),prof[j][0],prof[j][3]+prof[j][2]*k*sin(t))))(2*pi*i/nx,1+pl*sin(2*pi*i/nx*7+j*.25)*(1-j/(n-1)));Q=lambda i:V((cos(2*pi*i/nx)/1.2,.05,sin(2*pi*i/nx))).normalized()
    for j in range(n-1):
        for i in range(nx):o.pts([P(i,j),P(i,j+1),P(i+1,j+1),P(i+1,j)],[Q(i),Q(i),Q(i+1),Q(i+1)],[(0,1,2,3)],colf((i+.01)/nx,(j+.01)/(n-1)),.9)
def sarong(o,f,y1=.93,y0=.09,larg=1,ouv=0,n=14):drap(o,[(y0+(y1-y0)*i/(n-1),(.172-.02*(i/(n-1)))*larg-(.0 if i>2 else .006*(3-i)),.135-.024*(i/(n-1)),.012*sin(pi*i/(n-1))) for i in range(n)],f,30)
def frangipane(o,p,e=.055,u=Y):
    for k in range(5):o.feuille(V(p),V((cos(k*1.257),.3,sin(k*1.257))) if u is Y else (V((cos(k*1.257),sin(k*1.257),0))+V(u)*.3),V(u),e,e*.37,'#fff8ec',None,ro=.6,pli=.32)
    o.sph(e*.2,e*.16,e*.2,'#ffc832',V(p)+V(u)*.008,n=5)
@objet
def ibu(o): # en tenue de cérémonie, l'offrande de fruits sur la tête
    sarong(o,batik('#7a2f3c','#d9a441','#4a1c2b'));torse(o,'T',.8,.94,tag=2);tete(o,1.47,0,P2_,1)
    drap(o,[(.93,.158,.115,0),(.965,.16,.117,0),(1.0,.157,.113,0)],lambda u,v:'#e8b43a',18,.7);o.feuille(V((.09,.95,.1)),V((.15,-1,.2)),V((0,0,1)),.34,.03,'#e8b43a',None,ro=.7);o.feuille(V((.07,.95,.105)),V((-.05,-1,.2)),V((0,0,1)),.28,.028,'#d99a2a',None,ro=.7)
    bras(o,1,(.31,1.3,.03),(.2,1.63,.05),P2_,'T',1.5,.036);bras(o,-1,(-.235,1.02,.02),(-.2,.86,.15),P2_,'T',1.7,.036);frangipane(o,(.11,1.55,-.03));[pied(o,x*.065,.05+x*.05,P2_,'#a06a3a') for x in(-1,1)]
    y=1.62;drap(o,[(y,.075,.075,0),(y+.03,.15,.15,0),(y+.075,.185,.185,0),(y+.085,.16,.16,0)],lambda u,v:'#d9a441' if int(u*18)%2 else '#b8432f',18,.4)
    for e,(R,n,c) in enumerate(((.13,9,'#d3342f'),(.12,8,'#f0a22c'),(.105,7,'#8fb63c'),(.09,6,'#d3342f'),(.07,5,'#f0a22c'))):
        for i in range(n):a=2*pi*i/n+e*.4;o.sph(.041,.041,.041,c,(R*cos(a),y+.125+e*.07,R*sin(a)),n=8,ro=.35)
    o.cone(.1,.05,.38,'#8a5a30',(0,y+.27,0),n=8);frangipane(o,(0,y+.5,0),.09)
    for i in range(9):a=i*.7;o.feuille(V((.03*cos(a),y+.46,.03*sin(a))),V((cos(a),.9,sin(a))),V((0,1,0)),.17,.022,('#efdc9a','#7fae48','#f8edc4')[i%3],None)
@objet
def bapak(o): # en udeng, il fait signe
    sarong(o,batik('#3a4a6b','#c9a860','#28324a'),.92,.16);tissu(o,[(.42+.51*i/10,.188-.02*i/10,.151-.026*i/10,.004) for i in range(11)],poleng,24,.02)
    drap(o,[(.9,.17,.124,0),(.945,.171,.125,0)],lambda u,v:'#e8b43a',18);torse(o,'T',.86,1.04,tag=2);tete(o,1.49);o.box(.012,.3,.008,'#d8d2c8',(0,1.1,.113),bev=.002);[o.sph(.008,.008,.005,'#c9b48a',(0,1.0+.07*i,.119),n=5) for i in range(4)]
    bras(o,1,(.33,1.24,.05),(.4,1.53,.1),P1_,'T',.62,.043,tag=1);bras(o,-1,(-.24,1.01,-.02),(-.23,.77,.05),P1_,'T',.62,.043);[pied(o,x*.075,.02) for x in(-1,1)]
    k='#7a2f3c';drap(o,[(1.525,.13,.132,-.012),(1.56,.139,.143,-.012),(1.6,.134,.138,-.016),(1.625,.11,.113,-.02)],lambda u,v:k if int(u*20)%5 else '#d9a441',20,.8);o.feuille(V((.02,1.57,.12)),V((.25,1,.1)),V((0,0,1)),.13,.035,k,None);o.feuille(V((-.01,1.57,.122)),V((-.45,.8,.15)),V((0,0,1)),.1,.03,'#93414f',None);o.sph(.022,.02,.018,'#93414f',(.005,1.575,.132),n=6)
@objet
def petani(o): # le paysan et sa houe
    jambes(o,P1_,((.62,V((-.1,.42,.05)),V((-.1,.1,-.02))),(.62,V((.1,.42,.02)),V((.1,.1,.06)))));[pied(o,-.1,-.02),pied(o,.1,.06)]
    for x in(-1,1):o.tube([(x*.075,.84,0),(x*.095,.62,.03),(x*.102,.46,.04)],[.105,.088,.083],'#54606b',11,.95)
    o.sph(.15,.085,.1,'#54606b',(0,.84,0),n=12);torse(o,'T',.82,1.03,tag=2);tete(o,1.47)
    bras(o,1,(.3,1.05,.08),(.2,1.22,.2),P1_,'T',.6,.043);bras(o,-1,(-.25,1.0,.0),(-.24,.77,.06),P1_,'T',.6,.043)
    o.tube([(.2,1.0,.42),(.2,1.28,.12),(.2,1.66,-.3)],.016,'#9a7346',6);o.box(.18,.2,.022,'#77736e',(.2,1.6,-.4),(.9,0,0),bev=.006,ro=.4,me=.4)
    n=20
    for j in range(5):
        a0,a1=j/5,(j+1)/5;c=('#dcbf80','#c9a865')[j%2];f=lambda q:[V((.315*q*cos(2*pi*i/n),1.72-.17*q**1.15,-.01+.315*q*sin(2*pi*i/n))) for i in range(n)];A_,B_=f(a0+.001),f(a1);N_=[V((cos(2*pi*i/n)*.45,1,sin(2*pi*i/n)*.45)).normalized() for i in range(n)];o.pts(A_+B_,N_*2,[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],c,.9)
    o.cone(.3,.02,.12,'#a88848',(0,1.62,-.01),n=16)
@objet
def anak(o): # l'écolier en uniforme, il fait signe
    b=len(o.P);jambes(o,P2_,((.6,V((-.085,.4,.02)),V((-.085,.1,.0))),(.6,V((.085,.4,.02)),V((.085,.1,.0)))))
    for x in(-1,1):o.tube([(x*.07,.84,0),(x*.088,.6,.012),(x*.092,.5,.015)],[.1,.092,.092],'#b22a2a',11,.95);o.box(.085,.055,.19,'#f4f0ea',(x*.085,.035,.035),bev=.02);o.box(.088,.016,.2,'#1c1a1d',(x*.085,.008,.035),bev=.004);o.tube([(x*.085,.06,0),(x*.085,.17,0)],.042,'#f7f4ee',8)
    o.sph(.15,.09,.11,'#b22a2a',(0,.84,0),n=12);torse(o,'#f7f4ee',.86,.95);tete(o,1.49,0,P2_,k=1.12);o.box(.05,.17,.012,'#b22a2a',(0,1.13,.115),(.05,0,0),bev=.004);o.box(.22,.28,.12,'#2d6f8a',(0,1.08,-.16),bev=.04,seg=2)
    for x in(-1,1):o.tube([(x*.1,1.27,-.08),(x*.105,1.22,.085),(x*.1,1.0,.115)],.014,'#235a70',5)
    bras(o,1,(.32,1.28,.05),(.37,1.57,.09),P2_,'#f7f4ee',.55,.037,tag=1);bras(o,-1,(-.23,1.02,.0),(-.23,.8,.05),P2_,'#f7f4ee',.55,.037)
    for i in range(b,len(o.P)):o.P[i]=tuple(x*.76 for x in o.P[i])
@objet
def warga(o): # assis sur un tabouret, un café à la main
    dy=-.4
    for x in(-1,1):chair(o,[((x*.085,.85+dy,.06),(x*.1,.86+dy,.34),.072,.05,P1_),((x*.1,.84+dy,.35),(x*.1,.1,.32),.05,.034,P1_)],.016,420,3,.6);pied(o,x*.1,.32);o.tube([(x*.08,.86+dy,.0),(x*.092,.865+dy,.16),(x*.097,.862+dy,.27)],[.098,.09,.082],'#3b4756',11,.95)
    o.sph(.155,.085,.12,'#3b4756',(0,.86+dy,0),n=12);b=len(o.P);torse(o,'T',.84,1.04,tag=2);tete(o,1.48,.02);bras(o,1,(.25,1.0,.1),(.12,1.04,.3),P1_,'T',.62,.043);bras(o,-1,(-.25,1.0,.08),(-.11,.9,.3),P1_,'T',.62,.043)
    for i in range(b,len(o.P)):p=o.P[i];o.P[i]=(p[0],p[1]+dy,p[2])
    o.cone(.034,.028,.09,'#e9e4da',(.1,1.09+dy,.35),n=10);o.box(.34,.04,.34,'#d8432f',(0,.36,0),bev=.015)
    for x in(-1,1):
        for z in(-1,1):o.tube([(x*.13,.35,z*.13),(x*.17,0,z*.17)],.022,'#c03a28',6)
@objet
def penjual(o): # le vendeur derrière son chariot
    jambes(o,P1_,((.62,V((-.09,.42,.0)),V((-.09,.1,.0))),(.62,V((.09,.42,.02)),V((.09,.1,.02)))));[pied(o,x*.09,.01) for x in(-1,1)]
    for x in(-1,1):o.tube([(x*.075,.84,0),(x*.09,.45,.01),(x*.09,.16,.0)],[.103,.074,.062],'#3f4a54',10,.95)
    o.sph(.15,.085,.1,'#3f4a54',(0,.84,0),n=12);torse(o,'T',.82,1.04,tag=2);tete(o,1.48);drap(o,[(.6,.13,.03,.115),(.8,.135,.03,.112),(1.0,.13,.03,.108),(1.12,.09,.03,.1)],lambda u,v:'#e8e2d6' if int(u*16)%2 else '#c9503c',16,.95)
    bras(o,1,(.26,1.02,.1),(.17,.96,.34),P1_,'T',.6,.043);bras(o,-1,(-.26,1.02,.1),(-.17,.98,.34),P1_,'T',.6,.043);drap(o,[(1.555,.128,.13,-.012),(1.59,.13,.132,-.012),(1.64,.105,.107,-.018),(1.665,.04,.04,-.02)],lambda u,v:'#d8432f',16);o.box(.15,.012,.1,'#c03a28',(0,1.56,.155),(.18,0,0),bev=.004)
@objet
def gerobak(o): # chariot de soupe « kaki lima »
    B_='#2f8a86';o.box(1.5,.62,.62,B_,(0,.72,0),bev=.02);o.box(1.56,.05,.68,'#c99a66',(0,1.05,0),bev=.01)
    for x in(-.5,0,.5):o.box(.4,.42,.02,'#f3c321' if x else '#f7f2ea',(x,.74,.315),bev=.01);o.box(.32,.34,.02,'#d8432f' if x else '#2f8a86',(x,.74,.325),bev=.01)
    for x in(-.7,.7):
        for z in(-.27,.27):o.box(.045,1.05,.045,'#f7f2ea',(x,1.55,z),bev=.006)
    o.box(1.66,.05,.86,'#d8432f',(0,2.08,0),bev=.01);o.box(1.3,.05,.55,'#f3c321',(0,2.13,0),bev=.01)
    for i in range(14):
        for z in(-1,1):o.box(.118,.13,.014,('#f7f2ea','#d8432f')[i%2],((i-6.5)*.118,1.99,z*.425),bev=.003)
    for y in(1.3,1.55):o.box(.62,.02,.5,'#c99a66',(-.36,y,0),bev=.004)
    for i in range(6):o.sph(.06,.05,.06,('#f1e6d0','#e9d9b8')[i%2],(-.6+.1*i,1.36,.1*(i%2)),n=8)
    for i in range(5):o.cone(.055,.075,.05,('#f7f2ea','#7fc1e8','#e2a98f')[i%3],(-.58+.12*i,1.6,.05),n=10)
    for i in range(5):o.cone(.028,.024,.17,('#d8432f','#5a2418','#8fb63c','#f3c321','#5a2418')[i],(.1+.08*i,1.16,.2),n=8,ro=.3)
    o.cone(.2,.21,.26,'#c9ccd0',(.4,1.2,-.05),n=16,ro=.25,me=.7);o.cone(.215,.05,.07,'#b9bcc0',(.4,1.365,-.05),n=16,ro=.25,me=.7);o.sph(.02,.02,.02,'#1c1a1d',(.4,1.41,-.05),n=6)
    for z in(-.36,.36):o.tube([(-.35+.3*cos(a),.3+.3*sin(a),z) for a in [2*pi*i/18 for i in range(19)]],.028,'#1f1a20',6);[o.tube([(-.35,.3,z),(-.35+.29*cos(a),.3+.29*sin(a),z)],.01,'#c9c3c9',4) for a in [i*pi/4 for i in range(8)]]
    o.box(.06,.42,.06,'#7a4d2b',(.6,.21,0));[o.tube([(.75,.95,z),(1.15,1.0,z)],.022,'#7a4d2b',6) for z in(-.22,.22)];o.tube([(1.15,1.0,-.22),(1.15,1.0,.22)],.02,'#7a4d2b',6);o.sph(.055,.07,.055,'#ffe0a0',(-.05,1.92,.2),n=8,em=1.6)
def moto_(o,col='#f4efe8',tag=2):
    o.t=tag;chair(o,[((0,.62,.62),(0,.6,.2),.13,.165,col),((0,.52,.55),(0,.44,.1),.13,.12,col),((0,.33,.02),(0,.3,-.25),.09,.09,col),((0,.4,-.36),(0,.92,-.5),.12,.1,col),((-.07,.5,-.42),(-.05,.85,-.5),.09,.08,col),((.07,.5,-.42),(.05,.85,-.5),.09,.08,col),((0,.98,-.52),(0,1.02,-.5),.1,.09,col),((0,.52,-.76),(0,.5,-.68),.085,.08,col)],.032,1500,4,.28);o.t=0
    chair(o,[((0,.79,.1),(0,.82,.55),.09,.085,'#2c242c'),((-.06,.79,.15),(-.05,.81,.5),.07,.06,'#2c242c'),((.06,.79,.15),(.05,.81,.5),.07,.06,'#2c242c')],.03,300,3,.7);o.box(.27,.03,.36,'#322a32',(0,.375,-.13),bev=.01)
    for z in(-.72,.62):
        n=20;o.tube([(0,.26+.205*sin(a),z+.205*cos(a)) for a in [2*pi*i/n for i in range(n+1)]],.062,'#1b181b',8,.9)
        for s in(-1,1):o.cone(.13,.13,.012,'#b9b6b9',(s*.028,.26,z),(0,0,pi/2),n=14,ro=.3,me=.6)
    o.tube([(.12,.3,.3),(.14,.3,.55),(.15,.36,.82)],[.035,.05,.055],'#8f8c90',8,.35,me=.5);o.tube([(-.3,1.1,-.42),(-.12,1.08,-.5),(.12,1.08,-.5),(.3,1.1,-.42)],.018,'#c9c3c9',6,.3,me=.6)
    for s in(-1,1):o.tube([(s*.2,1.09,-.46),(s*.33,1.1,-.41)],.028,'#1f1a20',7);o.tube([(s*.2,1.1,-.47),(s*.27,1.3,-.5)],.008,'#2b262b',4);o.sph(.065,.045,.018,'#2b262b',(s*.29,1.33,-.5),n=8);o.sph(.055,.036,.01,'#a9c4d0',(s*.29,1.33,-.485),n=8,ro=.1,me=.5);o.sph(.035,.03,.03,'#ff9a2c',(s*.13,.93,-.585),n=6,em=.5)
    o.sph(.085,.075,.045,'#fff2c8',(0,1.0,-.6),n=10,em=2);o.sph(.12,.045,.03,'#e02a1e',(0,.68,.76),n=8,em=.8);o.box(.2,.12,.012,'#1d1a1f',(0,.5,.84),(-.2,0,0),bev=.004);o.box(.14,.03,.006,'#f2eee8',(0,.5,.849),(-.2,0,0),bev=.001);o.box(.2,.11,.012,'#1d1a1f',(0,.72,-.625),(.1,0,0),bev=.004);o.box(.13,.028,.006,'#f2eee8',(0,.72,-.634),(.1,0,0),bev=.001)
@objet
def moto(o):moto_(o);o.tube([(-.1,.28,.1),(-.24,.01,.14)],.014,'#5d5a57',5)
@objet
def bike(o): # le scooter d'en face, avec son conducteur (il avance vers -z puis est retourné)
    moto_(o,'#2f9aa3',0);b=len(o.P)
    for x in(-1,1):chair(o,[((x*.09,.94,.2),(x*.17,.84,-.16),.08,.055,P1_),((x*.17,.84,-.17),(x*.13,.44,-.12),.052,.036,P1_)],.02,380,3,.6);o.tube([(x*.085,.94,.22),(x*.13,.9,.0),(x*.16,.86,-.1)],[.105,.095,.085],'#584a5e',10,.95);o.box(.08,.05,.2,'#f2efe8',(x*.13,.41,-.17),bev=.02)
    o.sph(.16,.1,.13,'#584a5e',(0,.95,.22),n=12);k=len(o.P);torse(o,'#e9a93a',.84,1.05);tete(o,1.48,.0)
    drap(o,[(1.522,.15,.152,-.024),(1.54,.156,.163,-.02),(1.58,.15,.157,-.02),(1.64,.115,.12,-.022),(1.675,.05,.05,-.024)],lambda u,v:'#f7f2ee' if abs(u-.75)>.05 else '#c2543f',22,.3);bras(o,1,(.3,1.05,.14),(.27,.98,.52),P1_,'#e9a93a',1.3,.045);bras(o,-1,(-.3,1.05,.14),(-.27,.98,.52),P1_,'#e9a93a',1.3,.045)
    for i in range(k,len(o.P)):p=o.P[i];q=o.N[i];o.P[i]=(-p[0],p[1]+.09,-p[2]+.17);o.N[i]=(-q[0],q[1],-q[2])
    for i in range(len(o.P)):p=o.P[i];q=o.N[i];o.P[i]=(-p[0]*1.08,p[1]*1.08,-p[2]*1.08);o.N[i]=(-q[0],q[1],-q[2])
@objet
def monkey(o):
    a,b,f='#8a7460','#d3bda3','#dca98b';p=[((0,.2,-.04),(0,.5,.0),.15,.13,a),((0,.28,.07),(0,.46,.08),.1,.085,b),((0,.68,.03),(0,.73,.02),.125,.125,a),((0,.62,.12),(0,.6,.16),.065,.05,f),((-.045,.7,.115),(.045,.7,.115),.05,.05,f)]
    for x in(-1,1):p+=[((x*.13,.69,.02),(x*.15,.7,.01),.035,.035,f),((x*.12,.48,.02),(x*.2,.33,.1),.052,.042,a),((x*.2,.33,.1),(x*.13,.2,.21),.04,.032,a),((x*.13,.18,.22),(x*.12,.15,.25),.034,.028,f),((x*.1,.16,.02),(x*.2,.24,.17),.075,.055,a),((x*.2,.23,.17),(x*.17,.06,.13),.05,.036,a),((x*.17,.035,.13),(x*.18,.03,.24),.036,.028,f)]
    chair(o,p,.019,2300,4,.85,.22)
    for x in(-1,1):o.sph(.021,.023,.012,'#5a3a1e',(x*.045,.712,.158),n=8,ro=.1);o.sph(.012,.014,.007,'#120d0f',(x*.045,.712,.167),n=6,ro=.1);o.sph(.006,.006,.003,'#fff',(x*.041,.72,.173),n=5,em=.4)
    o.tube([(-.035,.585,.2),(0,.575,.208),(.035,.585,.2)],.005,'#6d3b30',4)
    for i in range(16):u=(i-7.5)/8;o.feuille(V((u*.05,.82-.01*abs(u),.03-.05*(i%2))),V((u*.5,1,.25)),V((0,.3,1)),.09,.014,rampe('#5f4d40','#8a7460',o.r.random()),None)
    o.tube([(0,.14,-.15),(.12,.06,-.3),(.28,.12,-.36),(.36,.3,-.3),(.33,.46,-.24)],[.035,.032,.028,.024,.014],a,7)
@objet
def nut(o):
    n=16;co=[];no=[];fl=[];cc=[]
    for j in range(9):
        t=j/8;y=.03+.52*t;R=.235*math.sin(pi*(.12+.68*t))**.7
        for i in range(n):a=2*pi*i/n;k=1+.045*cos(3*a);co.append(V((R*k*cos(a),y,R*k*sin(a))));no.append(V((cos(a),(.3-t)*-1.1 if t<.3 else (t-.3)*.9,sin(a))).normalized());cc.append(rampe('#5b9a35','#8fc04a',min(1,t+.25*o.r.random())))
    for j in range(8):
        for i in range(n):a=j*n+i;b=j*n+(i+1)%n;fl.append((a,a+n,b+n,b))
    o.pts(co,no,fl,cc,.4);R=.235*math.sin(pi*.8)**.7
    for r0,r1,y,c in((R*1.02,R*.62,.553,'#f6ead0'),(R*.62,.001,.535,'#e6f2f0')):o.pts([V((q*cos(2*pi*i/n),y,q*sin(2*pi*i/n))) for q in(r0,r1) for i in range(n)],[Y]*2*n,[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],c,.25)
    o.tube([(.03,.5,0),(.07,.75,0),(.17,.82,0)],.013,'#ff5b8f',7);o.tube([(-.06,.5,.02),(-.1,.8,.03)],.006,'#c99a66',4)
    for i in range(10):a=2*pi*i/10;b=2*pi*(i+1)/10;m=V((-.1,.82,.03));o.pts([m,m+V((.13*cos(a),-.055,.13*sin(a))),m+V((.13*cos(b),-.055,.13*sin(b)))],[V((cos(a)*.4,1,sin(a)*.4)).normalized()]*3,[(0,1,2)],('#ffb02e','#ee4a83')[i%2],.7)
    frangipane(o,(.1,.565,.08),.08)
@objet
def canang(o):
    for k in range(4):
        R=Matrix.Rotation(k*pi/2,3,'Y');o.pts([R@V(p) for p in((-.24,.0,.24),(.24,0,.24),(.27,.1,.27),(0,.13,.255),(-.27,.1,.27))],[R@V((0,.4,1)).normalized()]*5,[(0,1,2,3,4)],'#a6c95a',.6)
        for i in range(6):o.feuille(R@V((-.2+.08*i,.07,.255)),R@V((0,.8,.7)),R@V((0,0,1)),.1,.02,('#d9e58a','#efe6a8')[i%2],None)
    o.box(.48,.03,.48,'#7cae42',(0,.04,0),bev=0)
    for k,(c) in enumerate(('#fff8ee','#ffc933','#ee4a83','#7a78dc')):
        a0=k*pi/2+.78
        for i in range(8):q=V((.11*cos(a0)+.06*cos(i*2.4)*math.sqrt(i/4),.09+.012*(i%3),.11*sin(a0)+.06*sin(i*2.4)*math.sqrt(i/4)));u=o.r.random()*6;[o.feuille(q,V((cos(u+e*1.257),.45,sin(u+e*1.257))),Y,.055,.021,h2(c)*(.9+.12*o.r.random()),None) for e in range(4)]
    frangipane(o,(0,.14,0),.09);o.tube([(.12,.1,0),(.22,.5,.03)],.007,'#a5572f',4);o.sph(.014,.014,.014,'#ff7a33',(.222,.515,.03),n=5,em=1.6);o.box(.07,.035,.05,'#e2a98f',(-.12,.11,.13),(0,.4,0),bev=.008)
# ---------- Plantes des entrées ----------
@objet
def sanse(o):
    r=o.r
    for i in range(15):
        a=i*2.4;q=.045*math.sqrt(i);b=V((q*cos(a),0,q*sin(a)));H=.55+.75*r.random();d=V((cos(a)*.22+r.gauss(0,.08),1,sin(a)*.22+r.gauss(0,.08))).normalized();t=d.cross(V((cos(a+r.random()*2),0,sin(a+r.random()*2)))).normalized();n_=t.cross(d);S=7;w=lambda u:.052*(min(1,.55+u*2)*(1-u**3))+.002
        for s in(-1,1):
            co=[];cc=[]
            for j in range(S+1):u=j/S;p=b+d*H*u+n_*.05*sin(u*2.4)*H;co+=[p+t*s*w(u)*.68,p+t*s*w(u)];k=rampe('#2f5a34','#6f9a5a',.5+.5*sin(u*26+i))
            co=[];cc=[]
            for j in range(S+1):
                u=j/S;p=b+d*H*u+n_*.05*sin(u*2.4)*H;k=rampe('#2f5a34','#7aa562',.5+.5*sin(u*24+i));co+=[p-n_*.012,p+t*s*w(u)*.72,p+t*s*w(u)*.74,p+t*s*w(u)];cc+=[k,k,h2('#d8cf66'),h2('#d8cf66')]
            o.pts(co,[(n_+V((cos(a),.3,sin(a)))*.6).normalized()]*len(co),[f for j in range(S) for f in((4*j,4*j+1,4*j+5,4*j+4),(4*j+2,4*j+3,4*j+7,4*j+6))],cc,.45)
@objet
def helico(o):
    r=o.r
    for i in range(34):
        x=(i/33-.5)*1.5;z=r.gauss(0,.09);H=.35+.5*r.random();a=r.random()*6.28;d=V((cos(a)*.35,1,sin(a)*.35)).normalized();b=V((x,0,z));p=b+d*H*.45;o.tube([b,p],.008,'#6f9a3f',3);k=r.random();L=H*.85;t=d.cross(V((sin(a),0,cos(a)))).normalized();c=rampe('#3f8a34','#8fc04a',k)
        for s in(-1,1):m1=p+d*L*.35+t*s*.07;m2=p+d*L*.7+V((cos(a),0,sin(a)))*.1+t*s*.055;e=p+d*L*.95+V((cos(a),-.15,sin(a)))*.2;o.pts([p,m1,m2,e,p+d*L*.7+V((cos(a),0,sin(a)))*.1,p+d*L*.35],[(V((cos(a),1.1,sin(a)))+t*s*.35).normalized()]*6,[(0,1,5),(1,2,4,5),(2,3,4)],[c*.75,c,c,c*1.12,c*1.18,c*1.05],.4)
        if i%4==1:
            q=b+V((0,H+.15,.05));o.tube([p,q],.007,'#c98a3a',3)
            for e in range(5):o.feuille(q-Y*.045*e+Y*.09,V((1 if e%2 else -1,.5,.2)),V((0,.2,1)),.12-.012*e,.022,('#f0701f','#ffb12e')[e%2],None,pli=.32)
@objet
def feuil(o):
    r=o.r
    for i in range(20):
        a=i*2.4;q=.12*math.sqrt(i);b=V((q*cos(a),0,q*sin(a)));H=.55+.7*r.random();d=V((cos(a)*.5,1,sin(a)*.5)).normalized();p=b+d*H;o.tube([b,b.lerp(p,.5)+Y*.05,p],[.02,.016,.012],'#5c8a3a',5);u=V((cos(a),-.25,sin(a))).normalized();t=u.cross(Y).normalized();n_=t.cross(u);n_=n_ if n_.y>0 else -n_;L=.34+.14*r.random();c=rampe('#33752f','#74ad42',r.random())
        bords=[(0,0),(-.16,.26),(.12,.42),(.18,.3),(.42,.4),(.46,.26),(.7,.27),(.74,.15),(1.02,0)]
        for s in(-1,1):co=[p+u*L*x+t*s*L*y-n_*.12*L*(x*x)+n_*.09*L*(y>0) for x,y in bords]+[p+u*L*.4,p+u*L*.75];o.pts(co,[(n_+t*s*.3).normalized()]*len(co),[(0,1,2,9),(9,2,3),(9,3,4,5),(9,5,10),(10,5,6,7),(10,7,8)],[c*(.95 if j else .8) for j in range(9)]+[c*1.22,c*1.22],.4)

noms=sys.argv[1:] or list(A);R={}
try:R=json.load(open('objets.json'))
except Exception:pass
AO={**{k:.28 for k in('ibu','bapak','petani','anak','warga','penjual')},'gerobak':.4,'moto':.35,'bike':.35,'monkey':.3,'nut':.2,'canang':.15,'sanse':.4,'helico':.35,'feuil':.4,'shrine':.5,'dog':.35,'hen':.25,'cle':.2,'serv':.25,'fleur':.16,'penjor':.3,'queue':.1}
LOIN=['ibu','bapak','petani','anak','warga','penjual','moto','dog','hen']
for k in [x for n_ in noms for x in ([n_,n_+'2'] if n_ in LOIN else [n_])]:
    DET=.16 if k[:-1] in LOIN and k[-1]=='2' else 1;k0=k[:-1] if DET<1 else k
    o=Pc(sum(map(ord,k)));A[k0](o)
    if k0 in AO:ombre(o,AO[k0],{'penjor':.5,'serv':.38,'fleur':.6}.get(k0,.95),24 if DET==1 else 12,k0 in('shrine','dog','hen','gerobak','moto','bike','ibu','bapak','petani','anak','warga','penjual','monkey'))
    P=np.array(o.P,'f4');mn=P.min(0);mx=P.max(0);q=np.round((P-mn)/(mx-mn)*65535).astype('<u2');q=np.c_[q,np.zeros(len(q),'<u2')].astype('<u2');N=np.array(o.N,'f4');N/=np.linalg.norm(N,axis=1)[:,None]+1e-9
    Nn=np.c_[np.round(N*127),np.zeros(len(N))].astype('i1');K=np.c_[np.clip(np.array(o.K),0,1),np.clip(o.O,.1,1)];M=np.c_[np.clip(np.array(o.M,'f4'),0,1),np.array(o.W)/3]
    I=np.array(o.F,'<u4').ravel();u32=len(P)>65535;I=I if u32 else I.astype('<u2')
    raw=q.tobytes()+Nn.tobytes()+(K*255).astype('u1').tobytes()+(M*255).astype('u1').tobytes()+I.tobytes();R[k]=dict(n=len(P),i=len(I),u32=int(u32),mn=mn.tolist(),mx=mx.tolist(),d=base64.b64encode(raw).decode());print(k,len(P),'points',len(I)//3,'triangles',len(raw)//1024,'Ko')
json.dump(R,open('objets.json','w'));open('objets.js','w').write('export default '+json.dumps(R)+';\n');print(sum(len(v['d']) for v in R.values())//1024,'Ko')
