from lib import *
def terrasses(cam=True):
    # vallée en gradins : hauteur quantifiée
    n=9;ec=.46
    def H(x,y):return 1.0+.16*(y)+.0*x+1.1*math.sin(x*.16+1.2+y*.05)+.055*abs(x-2)*max(0,(y-4)*.12)+.5*math.sin(y*.21+x*.09)
    # maillage : grille, niveau arrondi avec petite pente
    nx,ny=420,360;xs=np.linspace(-34,34,nx);ys=np.linspace(-3,60,ny);X,Y=np.meshgrid(xs,ys);Z=np.vectorize(H)(X,Y)/ec;fl=np.floor(Z);fr=Z-fl;st=np.clip((fr-.84)/.16,0,1);Zq=(fl+st*st*(3-2*st))*ec+np.where(fr<.10,.13*np.sin(np.pi*np.clip(fr/.10,0,1)*.5+np.pi/2*0+.0)**.0*(fr<.10),0)
    v=np.stack([X,Y,Zq],-1).reshape(-1,3);f=[(j*nx+i,j*nx+i+1,(j+1)*nx+i+1,(j+1)*nx+i) for j in range(ny-1) for i in range(nx-1)]
    m=mat('talus','#4e7a22','#7c9f36',ech=1.2,rough=.9,bump=.8,bech=6);poser(maille('terr',v,f,m,True))
    g=np.random.default_rng(1);r=vert('riz')
    # riz : touffes sur les plats, eau visible sur certaines terrasses
    tv=[];tf=[];att=[]
    for i in range(16):
        q,k=ruban(.42*g.uniform(.7,1.1),.011,4,g.uniform(.4,1.2),.4,lambda t:1-t**2);M=rot(0,0,g.uniform(0,6.28))@rot(g.uniform(1.0,1.5),0,0);b=len(tv);tv+=(np.asarray(q)@M.T+[g.normal(0,.03),g.normal(0,.03),0]).tolist();tf+=[[a+b for a in w] for w in k];att+=[g.uniform(.2,1)]*len(q)
    T=[];A=[]
    pts=0
    eaux=set([int(k) for k in np.unique(fl) if int(k)%4==1])
    w=mat('eauriz','#5f7f78','#93b0a5',ech=.4,rough=.04)
    wv=[];wf=[]
    tuf=maille('riz',tv,tf,r,True,att)
    # patches de riz pour limiter les objets : instancier la touffe
    y=-1.5
    while y<34:
        pas=.19+max(0,y)*.014;x=-(9+y*.75)
        while x<9+y*.75:
            px=x+g.uniform(-.3,.3)*pas;py=y+g.uniform(-.3,.3)*pas;z=H(px,py)/ec;k=math.floor(z);a=z-k
            if .12<a<.80:poser(tuf,(px,py,k*ec),(0,0,g.uniform(0,6.28)),g.uniform(.8,1.15)*(1+max(0,y)*.03)*(.45 if k in eaux else 1));pts+=1
            x+=pas
        y+=pas
    print('riz',pts,len(eaux))
    # eau : plans au niveau des terrasses inondées
    for k in eaux:
        idx=[]
        for j in range(ny-1):
            for i in range(nx-1):
                if fl[j,i]==k and fr[j,i]<.90:idx.append((j*nx+i,j*nx+i+1,(j+1)*nx+i+1,(j+1)*nx+i))
        if idx:
            u=sorted({a for q in idx for a in q});mp={a:b for b,a in enumerate(u)};vv=v[u].copy();vv[:,2]=k*ec+.05;poser(maille('ez',vv,[[mp[a] for a in q] for q in idx],w))
    return H,ec
if __name__=='__main__':
    neuf(1200,900,80)
    H,ec=terrasses();ciel([(0,'#ffe9c4'),(.10,'#ffd9a6'),(.32,'#9fd3ea'),(1,'#3f93d2')],((.45,1,.22),'#ffdf9e',1.6,40),.85,.7,cn='#fff6e6',cb='#e9d3c8',ech=2);soleil((.75,.75,.55),5.2,(1,.84,.60),.03);soleil((-.6,-.7,.6),.7,(.8,.9,1),.3)
    z=lambda x,y:math.floor(H(x,y)/ec)*ec
    for x,y,h,p,d in[(-7.5,12,7,.12,2.6),(-8.6,13,5.6,.1,3.4),(8.8,15,7.5,.14,.4),(10.5,16,6,.08,1.8),(3.8,24,7,.1,2),(-2.5,30,7.5,.1,1),(-13,25,8,.1,0),(15,28,8,.12,3),(-6,36,7,.1,3),(8,38,8,.1,3),(20,36,8,.1,0),(-20,36,8,.1,0)]:palmier((x,y,z(x,y)),h,p,d)
    def cabane(x,y,s=1):
        q=z(x,y)
        for a in(-.8,.8):
            for b in(-.6,.6):boite((x+a*s,y+b*s,q+.9*s),(.1,.1,1.8*s),bois(),.01)
        boite((x,y,q+.7*s),(1.9*s,1.5*s,.1),bois(),.01);toit4(x-1.35*s,x+1.35*s,y-1.1*s,y+1.1*s,q+1.7*s,1.05*s,'paille',n=2600,rangs=8,l=.45)
    cabane(4.2,11.5,1.15);cabane(-4.5,21,1.2)
    jungle(47,-45,45,7,2.6,8,2,.35);jungle(41,-45,-16,6,2.6,7,3,.3);jungle(41,17,45,6,2.6,7,4,.3)
    montagnes(260,75,-260,260,'#8fb4c0',3,0,pic=[(.75,.66,.24),(.42,.30,.2)]);montagnes(160,34,-200,200,'#6f9f92',5,0)
    # café au premier plan
    b=bois('rail','#7a4a28','#b57d48');cz=4.86;boite((0,-6.1,cz-.06),(6,.34,.1),b,.02)
    c=mat('ceram','#f4ede0','#e4d9c6',ech=60,rough=.3,coat=.5);k=(-.50,-6.1,cz)
    tour([(.001,.0),(.05,.0),(.085,.012),(.10,.022),(.098,.026),(.05,.012),(.001,.010)],c,k,64);tour([(.001,.014),(.032,.014),(.040,.03),(.052,.075),(.056,.098),(.053,.098),(.048,.075),(.036,.035),(.001,.03)],c,k,64);tour([(.001,0),(.050,0)],mat('cafe','#5a2d12','#c98f55',ech=30,dist=2,rough=.15),(k[0],k[1],cz+.088),48)
    tube([(k[0]+.05+.035*math.sin(t),k[1],cz+.06-.028*math.cos(t)) for t in np.linspace(.2,2.95,14)],.006,c,8)
    camera((-.35,-7.35,5.62),(.30,6,2.9),28,flou=9,dist=9);rendu('riz',.25)
