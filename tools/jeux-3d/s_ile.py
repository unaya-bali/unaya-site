import inspect,s_acc
from s_acc import *
def roche(z0=-.12):
    m=mat('roc','#2f2722','#9c8468',ech=.38,rough=.95,bump=3,bech=1.3,det=9);prof=[(.001,0),(9.5,0),(11.6,-.15),(12.3,-.9),(12.6,-2),(14.6,-5),(15.6,-9),(14.4,-14),(11.6,-19),(8.2,-24),(4.6,-28.5),(1.6,-31.5),(.001,-32.5)]
    P=[]
    for (a,b),(c,d) in zip(prof,prof[1:]):
        n=max(2,int(math.hypot(c-a,d-b)/.45));P+=[(a+(c-a)*i/n,b+(d-b)*i/n) for i in range(n)]
    P.append(prof[-1]);o=tour(P,m,(0,1.2,z0),150);t=bpy.data.textures.new('r1','VORONOI');t.noise_scale=5.0;t2=bpy.data.textures.new('r2','CLOUDS');t2.noise_scale=2.2;t2.noise_depth=5
    vg=o.vertex_groups.new(name='g')
    for v in o.data.vertices:
        w=min(1,max(0,-(v.co.z)/2.2));vg.add([v.index],w,'REPLACE')
    for t_,s_ in((t,3.4),(t2,2.0)):d=o.modifiers.new('d','DISPLACE');d.texture=t_;d.strength=s_;d.mid_level=.45;d.texture_coords='GLOBAL';d.vertex_group='g'
    return o
def em(nom,stops,z0,z1,alpha=None):  # aplat lumineux dégradé selon la hauteur (objet), alpha = (haut,bas)
    m=bpy.data.materials.new(nom);m.use_nodes=True;g=N(m.node_tree);[g.n.remove(x) for x in list(g.n)];o=g('ShaderNodeOutputMaterial');tc=g('ShaderNodeNewGeometry');sp=g('ShaderNodeSeparateXYZ');g.k(tc.outputs['Position'],sp.inputs[0]);mr=g('ShaderNodeMapRange');mr.inputs[1].default_value=z0;mr.inputs[2].default_value=z1;g.k(sp.outputs[2],mr.inputs[0]);e=g('ShaderNodeEmission');g.k(ramp(g,mr.outputs[0],stops),e.inputs[0]);e.inputs[1].default_value=1
    if alpha:
        a=g('ShaderNodeMapRange');a.inputs[3].default_value=alpha[0];a.inputs[4].default_value=alpha[1];g.k(mr.outputs[0],a.inputs[0]);t=g('ShaderNodeBsdfTransparent');x=g('ShaderNodeMixShader');g.k(a.outputs[0],x.inputs[0]);g.k(t.outputs[0],x.inputs[1]);g.k(e.outputs[0],x.inputs[2]);g.k(x.outputs[0],o.inputs[0])
    else:g.k(e.outputs[0],o.inputs[0])
    return m
def ile():
    ZE=-2.6;roche()
    # la mer coupée : surface, fond bleu derrière, voile bleu devant
    fo=boite((0,34,-60),(400,.1,2*(60+ZE)),em('fondmer',[(0,'#1c8fa8'),(.14,'#0f6d8c'),(.45,'#0b4763'),(1,'#082c44')],ZE,-48),0)
    vo=boite((0,-17,-60+ZE/2),(400,.05,120+ZE),em('voile',[(0,'#3fc3cc'),(.2,'#1a8ea8'),(1,'#0a3a56')],ZE,-40,(.10,.55)),0)
    n=200;X,Y=np.meshgrid(np.linspace(-60,60,n),np.linspace(-17,34,90));Z=ZE+.10*np.sin(X*.9+Y*.6)+.07*np.sin(X*1.9-Y*1.3);v=np.stack([X,Y,Z],-1).reshape(-1,3)
    s=poser(maille('surf',v,[(j*n+i,j*n+i+1,(j+1)*n+i+1,(j+1)*n+i) for j in range(89) for i in range(n-1)],mat('surfm','#1d9fb2','#5fd6d2',ech=.5,rough=.12,bump=.3,bech=2,spec=.6),True));s.visible_shadow=False;vo.visible_shadow=False;fo.visible_shadow=False
    s2=boite((0,500,ZE-.1),(3000,932,.05),mat('surfm','#1d9fb2','#5fd6d2'),0);s2.visible_shadow=False
    # ligne d'eau
    tube([(x,-17.05,ZE+.10*math.sin(x*.9-10.2)+.07*math.sin(x*1.9+22.1)) for x in np.linspace(-40,40,400)],.09,mat('ligne','#e9fffb',rough=.3,em=.8),8)
    # lumière sous l'eau
    for x,y,e in((-26,-10,5200),(22,-14,3800),(0,-15,2600)):
        l=bpy.data.lights.new('u','AREA');l.energy=e;l.size=14;l.color=(.55,.95,1);q=poser(l,(x,y,-6));q.rotation_euler=(V((0,1,-14))-V((x,y,-6))).to_track_quat('-Z','Y').to_euler();q.visible_camera=False
    g=np.random.default_rng(3)
    # poissons et bulles
    fi=mat('poisson','#ffb03a','#ff7a3a',rough=.4,em=.25)
    for i in range(26):
        x,y,z=-11+g.normal(0,2.6),-13+g.normal(0,1),-13+g.normal(0,1.6);k=g.uniform(.7,1.1);vide((x,y,z),(0,g.uniform(-.2,.2),0),k,[boule((0,0,0),(.42,.10,.20),fi,n=2),plaque([[(-.38,0),(-.72,.22),(-.72,-.22)]],.03,fi,(0,0,0))])
    for x,y,h,d in((-9.2,3.6,6.6,.3),(9.0,4.2,7.0,2.9),(-7.4,8.6,7.4,.4),(7.4,8.8,7.4,2.7)):palmier((x,y,-.1),h,.09,d)
    massif([(10.6*math.cos(a),1.2+10.2*math.sin(a)) for a in np.linspace(-.5,pi+.5,34)],3,1.0);massif([(9.6*math.cos(a),1.2+9.6*math.sin(a)) for a in np.linspace(-1.2,-.45,8)]+[(-9.6*math.cos(a),1.2+9.6*math.sin(a)) for a in np.linspace(-1.2,-.45,8)],8,.7)
src=inspect.getsource(s_acc.mavilla).replace('def mavilla(','def mv2(')
lig=[]
for l in src.split('\n'):
    if 'pelouse(-13,' in l:l="    dl=lambda x,y:x*x+(y-1.2)**2>10.9**2 or (abs(x)<6.3 and -4.7<y<8.2)\n    pelouse(-11,11,-10,12.2,0,.08,3600,trou=dl,sol=False)"
    elif "'solv'" in l:continue
    elif 'palmier((x,y,0),h,.07,d)' in l:continue
    elif 'jungle(16' in l:continue
    lig.append(l)
exec('\n'.join(lig))
if __name__=='__main__':
    import sys
    if 'og' in sys.argv:mv2('sec',False,False,ile,'cout-og',(1334,700),((-22,-78,6),(-13.5,1,-5.5),50),.15)
    else:mv2('sec',False,False,ile,'cout-ile',(1112,1500),((-7,-78,6),(0,1,-13.2),55),.15)
