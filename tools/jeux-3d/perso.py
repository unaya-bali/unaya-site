from lib import *
def peau(n='peau',a='#b9774d',b='#c98a5e'):return mat(n,a,b,ech=6,rough=.48,sss=.25)
def tete(p,rz=0,s=1,pk=None,chev='#1b120e',casque=None,sourire=1,coupe='court',rx=0,ry=0,foulard=None,yeux=1):
    """tête tournée vers -Y ; p = centre du crâne ; rayon ≈ .115"""
    pk=pk or peau();L=[]
    L.append(corps([((0,0,.02),(0,.012,.03),.108,.108),((0,-.018,-.05),(0,-.02,-.055),.088,.08),((0,-.032,-.092),(0,-.032,-.092),.050,.050),((0,-.105,-.015),(0,-.122,-.035),.014,.021),((-.016,-.105,-.04),(.016,-.105,-.04),.013,.013),((-.108,.01,-.01),(-.118,.018,.015),.022,.026),((.108,.01,-.01),(.118,.018,.015),.022,.026)],pk,.0075,5))
    ch=mat('ch'+chev,chev,rough=.42,sheen=.3)
    if casque:
        L.append(corps([((0,.012,.05),(0,.02,.045),.142,.142)],mat('cas'+casque,casque,rough=.15,coat=1),.010,3));L[-1].scale=(1,1.08,.98)
        c=boite((0,-.12,.085),(.21,.08,.016),mat('vis','#1c1c22',rough=.3),.007,(.25,0,0));L.append(c)
        for x in(-.10,.10):L.append(tube([(x*1.08,-.01,-.0),(x*.9,-.035,-.08),(x*.25,-.055,-.145)],.006,mat('sangle','#26201e',rough=.8),6))
    else:
        q=[((0,.02,.055),(0,.035,.05),.116,.116),((0,.06,.0),(0,.065,-.03),.092,.075)]
        if coupe=='court':q+=[((-.05,-.055,.105),(.05,-.05,.115),.034,.040),((-.085,-.02,.08),(-.095,.0,.03),.035,.022),((.085,-.02,.08),(.095,.0,.03),.035,.022)]
        if coupe=='chignon':q+=[((-.06,-.045,.095),(0,-.055,.122),.032,.03),((.06,-.045,.095),(0,-.055,.122),.032,.03),((0,.13,.03),(0,.145,.02),.062,.055),((-.09,-.01,.06),(-.098,.02,0),.03,.022),((.09,-.01,.06),(.098,.02,0),.03,.022)]
        if coupe=='long':q+=[((-.06,-.045,.095),(0,-.055,.122),.032,.03),((.06,-.045,.095),(0,-.055,.122),.032,.03),((-.085,.04,.03),(-.08,.075,-.22),.05,.04),((.085,.04,.03),(.08,.075,-.22),.05,.04),((0,.08,.0),(0,.1,-.24),.075,.06)]
        if coupe!='chauve':L.append(corps(q,ch,.009,4))
    if foulard:L.append(tour([(.118,.035),(.127,.05),(.130,.085),(.118,.115),(.10,.12)],tissu('foul'+foulard,foulard,foulard),(0,.012,0),40));L.append(corps([((0,-.125,.09),(.0,-.135,.15),.026,.012),((0,-.125,.09),(.045,-.128,.135),.022,.008),((0,-.125,.09),(-.045,-.128,.135),.022,.008)],tissu('foul'+foulard,foulard,foulard),.006,3))
    if yeux:
        for x in(-.040,.040):
            L.append(boule((x,-.0925,.012),(.0205,.014,.0165),mat('oeil','#ffffff',rough=.08,coat=1),n=3));L.append(boule((x*.98,-.1030,.0118),(.0138,.0060,.0142),mat('iris','#3a1d0e',rough=.08,coat=1),n=3));L.append(boule((x-.0045,-.1086,.0165),(.0040,.002,.0040),mat('eclat','#ffffff',em=2),n=2))
            L.append(tube([(x+d*.024,-.098-.012*(1-d*d)+.0,.017+.0115*(1-d*d)) for d in np.linspace(-1,1,9)],[.0020+.0030*(1-abs(d)) for d in np.linspace(-1,1,9)],ch,6))
            L.append(tube([(x+d*.026,-.099-.007*(1-d*d),.050+.007*(1-d*d)) for d in np.linspace(-1,1,9)],[.002+.0035*(1-d*d) for d in np.linspace(-1,1,9)],ch,6))
    if sourire:
        lv=mat('levre','#a04a3c',rough=.35,sss=.2);w=.036;P=[(d*w,-.1045+.021*d*d,-.064-.0105*(1-d*d)*sourire) for d in np.linspace(-1,1,13)]
        L.append(tube(P,[.0025+.0035*(1-abs(d)) for d in np.linspace(-1,1,13)],lv,8))
        if sourire>9:L.append(boule((0,-.099,-.071),(.027,.010,.009),mat('dents','#fffaf0',rough=.2),n=3))
    return vide(p,(rx,ry,rz),s,L)
def main(p,d,m,s=1,ouv=0):  # petite main : paume + doigts le long de d
    p=V(p);d=V(d).normalized();u=d.orthogonal().normalized();w=d.cross(u);q=[(p,p+d*.045*s,.031*s,.030*s)]
    for i in range(4):a=(i-1.5)*.016*s;q.append((p+d*.05*s+u*a,p+d*(.105-.008*abs(i-1.4))*s+u*a*1.25+w*.012*s,.0095*s,.0075*s))
    q.append((p+u*.026*s,p+d*.05*s+u*.048*s,.011*s,.008*s));return corps([(tuple(a),tuple(b),r1,r2) for a,b,r1,r2 in q],m,.006,2)
def poils(o,n,L,c1,c2,ray=.0011,comb=(0,0,-1),k=.55,seg=5,masque=None,seed=0,frise=.25,rough=.55):
    dg=bpy.context.evaluated_depsgraph_get();dg.update();me=o.evaluated_get(dg).to_mesh();me.calc_loop_triangles();v=np.array([q.co for q in me.vertices]);nn=np.array([q.normal for q in me.vertices]);t=np.array([q.vertices for q in me.loop_triangles]);a,b,c=v[t[:,0]],v[t[:,1]],v[t[:,2]];ar=np.linalg.norm(np.cross(b-a,c-a),axis=1);g=np.random.default_rng(seed);ix=g.choice(len(t),n,p=ar/ar.sum());r=g.random((n,2));f=r.sum(1)>1;r[f]=1-r[f];w=np.stack([1-r.sum(1),r[:,0],r[:,1]],1)
    P=(v[t[ix]]*w[:,:,None]).sum(1);No=(nn[t[ix]]*w[:,:,None]).sum(1);No/=np.linalg.norm(No,axis=1)[:,None]
    if masque is not None:ga=masque(P,No);keep=ga>g.random(n)*.98;P,No,ga=P[keep],No[keep],ga[keep];lo=.35+.65*ga
    else:lo=np.ones(n)
    n=len(P);C=comb(P) if callable(comb) else np.tile(np.array(comb,float),(n,1));C=C-No*(C*No).sum(1)[:,None];C/=np.linalg.norm(C,axis=1)[:,None]+1e-9;D=No*(1-k)+C*k+g.normal(0,.12,(n,3));D/=np.linalg.norm(D,axis=1)[:,None];ln=L*lo*g.uniform(.65,1.15,n);pts=np.zeros((n,seg,3));fr=g.normal(0,1,(n,3))
    for i in range(seg):
        s=i/(seg-1);pts[:,i]=P+D*(ln*s)[:,None]+(C*.5-No*.18)*(ln*s*s)[:,None]+fr*(ln*frise*.25*s*s)[:,None]
    h=bpy.data.hair_curves.new('poils');h.add_curves([seg]*n);h.position_data.foreach_set('vector',pts.reshape(-1).astype(np.float32));ra=h.attributes.get('radius') or h.attributes.new('radius','FLOAT','POINT');rr=np.tile(np.linspace(1,.12,seg),n)*ray;ra.data.foreach_set('value',rr.astype(np.float32));at=h.attributes.new('v','FLOAT','POINT');at.data.foreach_set('value',(np.repeat(g.uniform(0,.55,n),seg)+np.tile(np.linspace(0,.45,seg),n)).astype(np.float32))
    h.materials.append(mat('poil'+c1+c2,c1,c2,rough=rough,feuille=.001,rnd=0,sheen=.3));ob=bpy.data.objects.new('poils',h);ob.matrix_world=o.matrix_world.copy();bpy.context.scene.collection.objects.link(ob)
    if o.parent:ob.parent=o.parent;ob.matrix_basis=o.matrix_basis.copy()
    return ob
def lunettes(p,r=(0,0,0),s=1):
    n=mat('monture','#17120f',rough=.15,coat=1);L=[]
    for x in(-.075,.075):
        pr=[(x+.062*math.copysign(abs(math.cos(t))**.8,math.cos(t)),0,.047*math.copysign(abs(math.sin(t))**.85,math.sin(t))) for t in np.linspace(0,2*pi,33)];L.append(tube(pr,.008,n,8));L.append(boule((x,0,0),(.060,.006,.045),mat('verrel','#2a1638','#c1562a',ech=9,rough=.05,coat=1),n=3))
        L.append(tube([(x*1.8,0,.018),(x*1.9,.03,.02),(x*1.85,.15,.012),(x*1.8,.19,-.02)],.007,n,8))
    L.append(tube([(-.022,0,.018),(0,-.004,.026),(.022,0,.018)],.007,n,8));return vide(p,r,s,L)
