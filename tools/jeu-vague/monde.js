// La vague de Balangan : le monde en 3D. Les règles du jeu sont dans src/jeu/vague/index.html.
import { T, V, C, PI, clamp, ss, lerpC, hash, U, DECL, PLI, plie, pieces, mat, BRUIT, CIELF } from './outils.js';

const SKY = [
  [0, '#1f86cf', '#ffdca0', '#ffedc4', 3.3, '#8a9a6a'],
  [.4, '#3f78c2', '#ffbc74', '#ffd79a', 3.1, '#8a8060'],
  [.7, '#54489a', '#ff9a62', '#ffa66b', 2.6, '#6b5a72'],
  [.9, '#2e2a72', '#f07a62', '#ff9166', 1.5, '#473f72'],
  [1, '#141338', '#7a4076', '#b9688c', .7, '#2c2a58']];
const pal = t => { let i = 0; while (i < SKY.length - 2 && t > SKY[i + 1][0]) i++; const a = SKY[i], b = SKY[i + 1], k = clamp((t - a[0]) / (b[0] - a[0])); return { top: lerpC(a[1], b[1], k), hor: lerpC(a[2], b[2], k), sun: lerpC(a[3], b[3], k), f: a[4] + (b[4] - a[4]) * k, gr: lerpC(a[5], b[5], k) }; };


const mix = (a, b, k) => a + (b - a) * k;
let R, S, cam, ciel, eau, cote, sillage, pts, lumS, lumH, lumF, inst = {}, surf, os = {}, W = 0, H = 0, dpr = 2, horloge = 0, part = [], prev = null, secousse = 0, cadence = [], niveau = 0, m0 = 0, verrou = false, essaiFixe = false, trace = [], camP = null, tubeK = 0;
const G = {}, m4 = new T.Matrix4(), q0 = new T.Quaternion(), e0 = new T.Euler();

// ---------- Forme de la vague ----------
// d = distance devant la mousse. Tout près de la mousse, la crête se jette en avant et forme le tube.
const X0 = 3.6;
const haut = d => mix(1.5, 4.7, ss(-13, -7, d)) * mix(1, .5, ss(34, 120, d)) * (1 + .05 * Math.sin(d * .11 + horloge * .5));
const raide = d => 1 - .62 * ss(16, 62, d), boucle = d => (1 - ss(1.5, 13, d)) * ss(-13, -7, d);
function face(u, d, o) { const h = haut(d), s = raide(d), a = u * PI / 2; o.x = X0 - mix(7.6 * u, 6 * Math.sin(a), s); o.y = h * mix(ss(0, 1, u), 1 - Math.cos(a), s); return o; }
function levre(s, d, o) { const h = haut(d); face(1, d, o); const x = o.x; o.x = x + 3.15 * (1 - Math.cos(PI * s)); o.y = h + 1.15 * Math.sin(PI * s) - h * Math.pow(s, 2.7); return o; }
const A = V(0, 0, 0), B = V(0, 0, 0), N1 = V(0, 0, 0);
function repere(u, d) { // point de la vague et direction qui en sort
  face(u, d, A); const e = .03; face(Math.min(1, u + e), d, B); const bx = B.x, by = B.y; face(Math.max(0, u - e), d, B); const tx = bx - B.x, ty = by - B.y, l = Math.hypot(tx, ty) || 1; N1.set(ty / l, -tx / l, 0); return { x: A.x, y: A.y, n: N1.clone(), t: V(tx / l, ty / l, 0) };
}
const CF = 13, CV = 22, CL = 15, CO = 9, CB = 13, NC = CF + CV + CL + CO + CB, NR = 136;

function modeles() {
  let o;
  o = pieces(); { const cv = new T.CatmullRomCurve3([V(0, -.3, 0), V(.12, 2.4, 0), V(.5, 5, .1), V(1.1, 7.3, .1)]); o.add(new T.TubeGeometry(cv, 14, .16, 8), '#9a7a58'); for (let i = 1; i < 15; i++) { const p = cv.getPoint(i / 15); o.cyl(.178 - .003 * i, .16, .07, '#7d6143', p.toArray(), [0, 0, 0], 0, 8); }
    for (let k = 0; k < 13; k++) { const pos = [], n = 13, long = 2.9 + (k % 3) * .35, up = k > 8 ? 1.35 : .75 - (k % 2) * .35, a = k * 2.399; const pt = u => [u * long * (1 - .14 * u), up * u * 1.9 - 2.5 * u * u, 0]; for (let i = 0; i < n; i++) { const u = i / n, v = (i + 1) / n, w = (.06 + .52 * Math.sin(PI * Math.min(1, u * .92 + .1))) , A = pt(u), B = pt(v), M = pt(u + .75 / n); for (const s of [1, -1]) { pos.push(...A, ...B, M[0] + .22, M[1] - .3 * w - .06, s * w); } }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); o.add(g, ['#3f8f35', '#58a83e', '#2f7a33', '#79bb48'][k % 4], [1.1, 7.3, .1], [0, a, 0]); }
    for (let k = 0; k < 5; k++) o.sph(.17, .19, .17, k % 2 ? '#8a5a30' : '#a9793c', [1.1 + .24 * Math.cos(k * 1.3), 7.08, .1 + .24 * Math.sin(k * 1.3)]); } G.palm = [o.fin(), mat(.7, 0, ['1.5', '.075'], 'palm')];
  const toit = (o, w, d, y, h, c = ['#b8935c', '#9c7947']) => { for (let k = 0; k < 4; k++) { const f = 1 - k * .2; o.add(new T.CylinderGeometry(.34 * f, .74 * f, h * .34, 4, 1), c[k % 2], [0, y + k * h * .235, 0], [0, PI / 4, 0], [w * (1 - .07 * k), 1, d * (1 - .07 * k)]); } o.box(w * .3, .16, .2, '#7a5b34', [0, y + h * .86, 0]); };
  o = pieces(); o.box(3, .35, 2.5, '#8d8389', [0, .17, 0]); o.box(2.6, .14, 2.1, '#a87c50', [0, .72, 0]); for (const x of [-1.15, 1.15]) for (const z of [-.9, .9]) o.cyl(.07, .08, 2, '#6d4b31', [x, 1.35, z]); toit(o, 2.7, 2.3, 2.45, 1.75); o.box(.9, .12, .6, '#c2543f', [-.5, .85, 0]); o.sph(.17, .22, .17, '#ffd58a', [.75, 1.95, .6], [0, 0, 0], 1.4); G.hut = [o.fin(), mat(.85)];
  // Parasol de plage
  o = pieces(); o.cyl(.03, .03, 2.3, '#f3e6d6', [0, 1.15, 0]); for (let k = 0; k < 8; k++) o.add(new T.ConeGeometry(1.25, .5, 1, 1, true, 0, PI / 4), k % 2 ? '#e8604a' : '#fff4e4', [0, 2.35, 0], [0, k * PI / 4, 0]); o.box(.6, .12, 1.8, '#fbf6ee', [.9, .3, 0]); G.parasol = [o.fin(), mat(.8)]; G.parasol[1].side = T.DoubleSide;
  // Récif
  o = pieces(); for (let k = 0; k < 7; k++) { const g = new T.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const f = .74 + .4 * hash(Math.round(p.getX(i) * 40) + k, Math.round(p.getY(i) * 40)); p.setXYZ(i, p.getX(i) * f, p.getY(i) * f, p.getZ(i) * f); } g.computeVertexNormals(); o.add(g, ['#4a4148', '#5d5157', '#3a3239'][k % 3], [(k - 3) * .26, .12 + .2 * hash(k), .34 * Math.sin(k * 2.4)], [k, k, 0], .36 + .26 * hash(k, 2)); } for (let k = 0; k < 9; k++) o.sph(.09, .05, .09, k % 2 ? '#7fae4c' : '#c98a50', [(hash(k) - .5) * 1.4, .5 + .2 * hash(k, 3), (hash(k, 1) - .5) * .7]); for (let k = 0; k < 26; k++) { const a = k * .2417 * 1.0, r = 1.12 + .16 * hash(k, 7); o.sph(.2, .07, .17, '#f7ffff', [r * 1.15 * Math.cos(a), .02, r * .8 * Math.sin(a)], [0, k, 0], .35); } G.roche = [o.fin(), mat(.7)];
  // Tortue
  o = pieces(); o.sph(.42, .2, .52, '#5b7f3a', [0, .08, 0]); for (let k = 0; k < 12; k++) { const a = k * 2.4, r = .1 * Math.sqrt(k); o.add(new T.CylinderGeometry(.085, .1, .05, 6), k % 2 ? '#7f9f4a' : '#8a6b36', [r * 1.05 * Math.cos(a), .27 - r * r * .55, r * 1.3 * Math.sin(a)], [r * Math.sin(a), 0, -r * Math.cos(a)]); } o.tor(.44, .05, '#d8c68a', [0, .05, 0], [PI / 2, 0, 0]); o.sph(.13, .12, .17, '#a8b867', [0, .14, -.66]); for (const s of [-1, 1]) { o.sph(.026, .03, .02, '#1f1a20', [s * .09, .19, -.74]); o.sph(.4, .035, .15, '#93a957', [s * .62, .06, -.3], [0, s * .6, s * .22]); o.sph(.2, .03, .1, '#93a957', [s * .42, .04, .48], [0, -s * .7, 0]); } G.tortue = [o.fin().rotateY(.5).scale(1.25, 1.25, 1.25), mat(.6)];
  // Surfeur couché qui rame
  o = pieces(); planche(o, '#ffd45e', '#e8604a'); o.cap([0, .2, .1], [0, .27, -.42], .15, '#2f9aa3', [1.2, 1, 1]); o.sph(.13, .14, .14, '#a56c4d', [0, .46, -.68]); o.sph(.137, .12, .145, '#2a1c1c', [0, .5, -.66]); for (const s of [-1, 1]) { o.cap([s * .09, .17, .15], [s * .1, .14, .95], .065, '#a56c4d'); o.cap([s * .17, .28, -.38], [s * .42, .16, -.66], .05, '#a56c4d'); o.cap([s * .42, .16, -.66], [s * .44, 0, -1], .042, '#a56c4d'); } o.sph(.17, .12, .2, '#e8604a', [0, .19, .22]); G.surfeur = [o.fin().rotateY(PI * .82).scale(1.12, 1.12, 1.12), mat(.5)];
  // Tronc flottant
  o = pieces(); o.cap([-.85, .06, 0], [.85, .12, .1], .17, '#8a6746'); o.cap([.3, .15, .05], [.6, .5, 0], .055, '#7a5a3c'); for (const s of [-1, 1]) o.cyl(.16, .16, .03, '#c9a374', [s * 1, s > 0 ? .125 : .055, s > 0 ? .11 : 0], [0, 0, PI / 2]); for (let k = 0; k < 5; k++) o.sph(.06, .04, .09, '#4b9247', [(k - 2) * .3, .24, .05]); G.bois = [o.fin(), mat(.85)];
  // Jukung, la pirogue balinaise à balanciers
  o = pieces(); { const g = new T.SphereGeometry(1, 18, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i); p.setY(i, Math.min(p.getY(i), .15) + .55 * z * z * z * z); } g.computeVertexNormals(); o.add(g, '#f7f2ee', [0, .32, 0], [0, 0, 0], [.34, .42, 1.75]); } o.tor(.62, .05, '#e8604a', [0, .4, 0], [PI / 2, 0, 0]); o.box(.4, .1, .12, '#2f9aa3', [0, .42, -.5]); o.box(.4, .1, .12, '#ffc93c', [0, .42, .4]); for (const s of [-1, 1]) { o.cap([s * 1.05, .1, -1.3], [s * 1.05, .1, 1.3], .06, '#ffc93c'); for (const z of [-.6, .6]) o.cap([0, .5, z], [s * 1.05, .14, z], .035, '#d6b255'); o.sph(.07, .09, .05, '#1f1a20', [s * .13, .72, 1.5]); } o.cyl(.03, .03, 1.7, '#d6b255', [0, 1.2, -.2]); { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, .6, -.2, 0, 2, -.2, 0, .75, 1.1, 0, 2, -.2, 0, .6, -.2, 0, .75, 1.1], 3)); g.computeVertexNormals(); o.add(g, '#ff9a3c', [.01, 0, 0]); } G.pirogue = [o.fin().rotateY(.35), mat(.6)]; G.pirogue[1].side = T.DoubleSide;
  // Fleur de frangipanier
  o = pieces(); for (let k = 0; k < 5; k++) { const a = k * PI * .4; for (const [r, w, c, y] of [[.21, .15, '#fffaf0', 0], [.1, .09, '#ffcf3f', .025]]) o.sph(w, .035, r * .85, c, [r * Math.sin(a), y, r * Math.cos(a)], [0, a, .22], .55); } o.sph(.05, .05, .05, '#ff9a2e', [0, .04, 0], [0, 0, 0], .6); G.fleur = [o.fin().rotateX(PI / 2).scale(1.35, 1.35, 1.35), mat(.5)];
  // Dauphin
  o = pieces(); o.sph(.27, .29, .95, '#6f8fa3', [0, 0, 0]); o.sph(.2, .2, .7, '#dfe9ee', [0, -.11, -.1]); o.sph(.09, .08, .25, '#6f8fa3', [0, -.06, -1.02]); o.add(new T.ConeGeometry(.17, .42, 5), '#5a798d', [0, .37, .1], [.5, 0, 0], [.35, 1, 1]); for (const s of [-1, 1]) { o.sph(.3, .03, .12, '#5a798d', [s * .33, -.14, -.25], [0, s * .6, s * -.4]); o.sph(.27, .03, .13, '#5a798d', [s * .2, .02, 1.02], [0, -s * .5, 0]); o.sph(.022, .028, .018, '#1f1a20', [s * .19, .02, -.72]); } G.dauphin = [o.fin().scale(1.2, 1.2, 1.2), mat(.35)];
}
function planche(o, c = '#fbf6ee', b = '#d2784f') { const g = new T.SphereGeometry(1, 18, 26), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), y = p.getY(i); p.setXYZ(i, p.getX(i) * (1 - .22 * Math.max(0, -z)), y + (z < 0 ? 2.6 * z * z * z * z : 0), z); } g.computeVertexNormals(); o.add(g, c, [0, .05, 0], [0, 0, 0], [.27, .042, 1.02]); const h = g.clone(); o.add(h, b, [0, .056, 0], [0, 0, 0], [.04, .043, .995]); for (const s of [-1, 0, 1]) o.add(new T.ConeGeometry(.07, .16, 4), '#3f8f9a', [s * .13, -.05, .82 - .1 * Math.abs(s)], [PI + .4, 0, 0], [.2, 1, 1]); return o; }

function construit(canvas) {
  R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.02;
  S = new T.Scene(); S.fog = new T.Fog('#fca', 60, 330); U.uFog.value.set(60, 330); U.uBend.value.set(0, 0); cam = new T.PerspectiveCamera(66, .5, .1, 1200); modeles();
  lumS = new T.DirectionalLight('#fff', 3); lumH = new T.HemisphereLight('#fff', '#276', 1.6); lumF = new T.DirectionalLight('#fff', 1); S.add(lumS, lumS.target, lumH, lumF, lumF.target);
  ciel = new T.Mesh(new T.SphereGeometry(500, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, depthTest: false, uniforms: U, vertexShader: `varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}`, fragmentShader: DECL + BRUIT + CIELF + `varying vec3 d;
  void main(){vec3 v=normalize(d);float e=v.y+.012,az=atan(v.x,-v.z)-uBend.x*55.;
   vec3 c=refl(e*2.1);float s=max(dot(v,uSun),0.);
   float n=0.,l=0.,m=smoothstep(.0,.13,e);if(e>0.){vec2 p=v.xz/(v.y+.27)*1.25+vec2(uT*.012,0.);n=fbm(p);l=fbm(p+uSun.xz*vec2(.16,.2));}
   float k=smoothstep(.5-.25*uPluie,.76-.25*uPluie,n)*m;vec3 nu=mix(mix(uTop,uHor,.5)*.8,uSunC*1.1+uHor*.25,clamp((n-l)*3.2+.42+.4*pow(s,12.),0.,1.));nu=mix(nu,vec3(.2,.22,.29)*(1.-.6*uNuit),uPluie*.8);c=mix(c,nu,k*.9);
   c+=uSunC*(pow(s,900.)*9.+smoothstep(.9991,.99925,s)*3.+pow(s,90.)*.42+pow(s,9.)*.1)*(1.-.85*uPluie)*(1.-.5*k);
   c+=uFlash*vec3(.75,.8,1.)*(.4+n);
   vec2 gg=vec2(az,e)*95.,g=floor(gg);float hz=h2(g+7.);vec2 of=.3+.4*vec2(h2(g+1.),h2(g+3.));float st=step(.955,hz)*smoothstep(.13+.1*h2(g+5.),0.,length(gg-g-of));c+=st*1.5*uNuit*smoothstep(.12,.4,e)*(1.-k)*(.55+.45*sin(uT*2.+g.x*3.));
   float a=abs(az-.13),vol=.205/(1.+pow(a*6.2,1.45));vol=min(vol,.168+.006*sin(az*90.))+.004*ns(vec2(az*60.,1.));
   float r1=.05+.028*ns(vec2(az*7.+9.,2.))+.012*ns(vec2(az*28.,4.)),r2=.024+.022*ns(vec2(az*13.+2.,8.))+.006*ns(vec2(az*70.,5.));
   vec3 br=mix(uHor,uTop,.45);float px=.0018;
   vec3 cv=mix(uHor*.95,mix(uTop,uHor,.3)*.6,smoothstep(0.,.17,e));cv*=1.-.13*ns(vec2(az*55.+e*30.,e*12.));c=mix(c,cv,smoothstep(px,-px,e-vol));
   float me=0.;{me=smoothstep(.06,-.03,az);r1=mix(r1,-.1,me);r2=mix(r2,-.1,me);}
   c=mix(c,mix(uHor*.92,mix(uTop,vec3(.14,.32,.2),.68)*.7,smoothstep(0.,.07,e)),smoothstep(px,-px,e-r1));
   c=mix(c,mix(uHor*.9,vec3(.09,.24,.12)*(1.-.6*uNuit)+uHor*.14,smoothstep(0.,.045,e)),smoothstep(px,-px,e-r2));
   if(me>0.){vec3 ea=mix(vec3(.02,.3,.42),uHor,.35)*(1.-.5*uNuit);float hx=.012;ea+=uSunC*smoothstep(.1,0.,abs(az-uSun.x)*(1.+3.*max(0.,e)))*(.35+.65*ns(vec2(az*160.,e*900.+uT*1.5)))*.9*(1.-uPluie);ea=mix(uHor,ea,smoothstep(-.12,.012,.012-e)*.0+.9);c=mix(c,ea,smoothstep(.0012,-.0012,e-hx)*me);}
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }` })); ciel.renderOrder = -10; ciel.frustumCulled = false; S.add(ciel);
  U.uS = { value: V(0, 0, 0) }; U.uD0 = { value: 0 }; U.uTube = { value: 0 };
  // L'eau
  { const n = NC * NR, g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3).setUsage(T.DynamicDrawUsage)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(n * 3), 3).setUsage(T.DynamicDrawUsage)); g.setAttribute('pd', new T.BufferAttribute(new Float32Array(n * 2), 2).setUsage(T.DynamicDrawUsage)); const ix = []; for (let r = 0; r < NR - 1; r++) for (let c = 0; c < NC - 1; c++) { const a = r * NC + c; ix.push(a, a + 1, a + NC, a + 1, a + NC + 1, a + NC); } g.setIndex(ix);
    eau = new T.Mesh(g, new T.ShaderMaterial({ side: T.DoubleSide, uniforms: U, vertexShader: DECL + `attribute vec2 pd;varying vec3 w,nn;varying vec2 p;varying float vz;void main(){w=(modelMatrix*vec4(position,1.)).xyz;nn=normal;p=pd;vec4 mvPosition=viewMatrix*vec4(w,1.);vz=-mvPosition.z;gl_Position=projectionMatrix*mvPosition;}`,
      fragmentShader: DECL + BRUIT + CIELF + `uniform vec3 uS;uniform float uTube;varying vec3 w,nn;varying vec2 p;varying float vz;
      float dent(vec2 q){float a=ns(q),b=ns(q*2.13+5.2);return pow(1.-abs(a*2.-1.),5.)*.75+pow(1.-abs(b*2.-1.),6.)*.55;}
      void main(){float d=p.y,h=clamp(w.y/4.7,0.,1.25),fa=smoothstep(-.05,.12,p.x)*(1.-smoothstep(1.95,2.1,p.x)),lev=smoothstep(.95,1.1,p.x)*(1.-smoothstep(1.98,2.05,p.x));
       vec2 q=vec2(w.z*.62,(p.x>0.?p.x*3.1:(3.6-w.x)*.42)-uT*.8);
       vec3 n=normalize(nn);float pr=1./(1.+vz*.045);n=normalize(n+(vec3(ns(q*3.4),ns(q*3.1+9.),ns(q*3.7+4.))-.5)*(.42-.18*fa)*pr*pr);vec3 v=normalize(cameraPosition-w);if(dot(n,v)<0.)n=-n;
       float jour=1.-.8*uNuit;
       vec3 fond=vec3(.012,.17,.25),mil=vec3(.02,.4,.46),clair=vec3(.12,.86,.72);
       vec3 c=mix(fond,mil,smoothstep(0.,.55,h));
       float ray=ns(vec2(w.z*5.5+ns(q*2.)*1.5,p.x*2.2-uT*1.1)),ray2=ns(vec2(w.z*17.,p.x*3.-uT*1.6));
       float tr=smoothstep(.22,1.,h)*fa;tr=max(tr,lev*.95);c=mix(c,clair,tr*(.5+.32*ray));
       c+=uSunC*tr*tr*(.13+.16*ray)*(.6+.8*uTube);
       c*=mix(1.,.8+.4*ray*.7+.12*ray2,fa);
       if(p.x<.05)c=mix(c,vec3(.05,.56,.56),smoothstep(6.,17.,w.x)*.8);
       c*=(uTop*.45+uHor*.55)*.55+vec3(.52);c*=jour;
       c*=.78+.3*max(0.,dot(n,uSun));
       float fr=.03+.97*pow(1.-max(dot(n,v),0.),4.5);vec3 rf=reflect(-v,n);c=mix(c,refl(abs(rf.y)*1.2)*mix(.6,1.,smoothstep(-.25,.15,rf.y)),fr*(.62-.3*uTube*fa));
       c+=uSunC*pow(max(dot(rf,uSun),0.),90.)*1.7*(1.-uTube*.7);
       // écume : dentelle sur la face, bourrelet sous la lèvre, crête qui fume
       float de=dent(q*1.25)*.8+dent(q*2.7+3.)*.4;
       float ec=smoothstep(20.,1.,d)*(.32+.55*smoothstep(.45,0.,p.x)*fa+.35*lev)+.1*fa;ec+=smoothstep(.86,1.,p.x)*(1.-smoothstep(1.,1.3,p.x))*.5*ns(vec2(w.z*1.1-uT*.6,2.));
       ec+=smoothstep(5.5,0.,abs(w.x-3.4))*(1.-smoothstep(.1,.45,p.x))*smoothstep(24.,0.,d)*.5;ec+=smoothstep(12.5,15.5,w.x+sin(uT*.7+w.z*.07)*1.4)*step(p.x,0.)*.75;
       float f=smoothstep(1.-ec,1.35-ec*.6,de+.12);
       float bord=smoothstep(1.8,1.99,p.x)*(1.-smoothstep(2.02,2.3,p.x))*smoothstep(16.,9.,d);f=max(f,bord*(.55+.6*ns(vec2(w.z*4.,uT*3.))));
       f=max(f,smoothstep(-4.,-9.,d));f=max(f,smoothstep(1.25,.2,abs(w.x-3.75))*step(p.x,.3)*smoothstep(3.5,.5,d)*(.5+.7*ns(w.xz*3.+uT*4.)));
       vec3 bl=mix(vec3(.96,1.,1.),uHor,.3)*(.72+.35*ns(q*5.)+.12*n.y)*(1.-.62*uNuit)+vec3(.05,.55,1.)*uNuit*1.15;c=mix(c,bl,clamp(f,0.,1.)*.95);
       vec3 so=(w-uS)*vec3(1.,1.,.55);c*=1.-.42*smoothstep(.85,.1,length(so));
       c=mix(c,uHor,smoothstep(uFog.x,uFog.y,vz)*.92);gl_FragColor=vec4(c,1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
      }` })); eau.frustumCulled = false; S.add(eau); }
  // Plage et falaise de Balangan
  { const g = new T.PlaneGeometry(1, 1, 60, 90), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) + .5, v = p.getY(i) + .5; p.setXYZ(i, 14 + Math.pow(u, 1.5) * 120, 0, 14 - Math.pow(v, 1.6) * 380); g.attributes.normal.setXYZ(i, 0, 1, 0); }
    const REL = BRUIT + `float HP(vec2 p){float b=-.35+max(0.,p.x-15.)*.055,e=33.+7.*ns(vec2(p.y*.03,1.))+3.*ns(vec2(p.y*.11,5.));float k=smoothstep(e,e+4.5,p.x);return b+k*(11.+6.*ns(vec2(p.y*.022,8.)))+smoothstep(e-6.,e,p.x)*1.2*ns(p*.5)+k*1.6*ns(p*.28);}`;
    cote = new T.Mesh(g, plie(new T.MeshStandardMaterial({ roughness: .95 }), { key: 'cote', vdecl: REL + 'varying vec3 vW;\n', fdecl: REL + 'varying vec3 vW;\n', normal: `vec2 pw=vec2(position.x,(modelMatrix*vec4(position,1.)).z);float h0=HP(pw);{float hx=HP(pw+vec2(.5,0.)),hz=HP(pw+vec2(0.,1.));objectNormal=normalize(vec3(h0-hx,.5,(h0-hz)*.5));}`, begin: 'transformed.y=h0;vW=vec3(pw.x,h0,pw.y);',
      color: `float pe=HP(vW.xz+vec2(.6,0.))-vW.y;float ro=smoothstep(.35,.9,pe);vec3 sa=mix(vec3(.62,.5,.36),vec3(.95,.84,.66),smoothstep(14.5,19.,vW.x))*(.92+.16*ns(vW.xz*4.));vec3 fa2=mix(vec3(.78,.7,.57),vec3(.5,.43,.37),ns(vec2(vW.z*.35,vW.y*1.6)))*(.8+.35*ns(vec2(vW.z*1.7,vW.y*.5)));vec3 he=mix(vec3(.2,.42,.14),vec3(.5,.6,.24),ns(vW.xz*.6));vec3 co=mix(sa,fa2,ro);co=mix(co,he,smoothstep(8.5,10.5,vW.y)*(1.-ro*.75));co=mix(co,he*.8,ro*.45*smoothstep(.6,.75,ns(vec2(vW.z*.5,vW.y*.4+3.))));diffuseColor.rgb=co;` })); cote.frustumCulled = false; S.add(cote); }
  // Trace blanche derrière la planche
  { const n = 46, g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('k', new T.BufferAttribute(new Float32Array(n * 4), 2)); const ix = []; for (let i = 0; i < n - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(ix); sillage = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: U, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, vertexShader: `attribute vec2 k;varying vec2 q;varying vec3 w;void main(){q=k;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`, fragmentShader: DECL + BRUIT + `varying vec2 q;varying vec3 w;void main(){float b=1.-abs(q.y*2.-1.),t=q.x;float a=smoothstep(0.,.35,b)*(1.-t)*(.35+.9*ns(w.xz*5.+w.y*4.));a*=mix(1.,smoothstep(.75,.1,b)+.2,smoothstep(.05,.5,t));gl_FragColor=vec4(mix(vec3(.95,1.,1.),uHor,.2)*(1.-.5*uNuit)+vec3(.05,.5,1.)*uNuit,clamp(a,0.,1.)*.48);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })); sillage.frustumCulled = false; sillage.renderOrder = 2; S.add(sillage); }
  const nb = { palm: 34, hut: 12, parasol: 22, roche: 14, tortue: 12, surfeur: 14, bois: 12, pirogue: 8, fleur: 44, dauphin: 3 };
  for (const k in nb) { const m = new T.InstancedMesh(G[k][0], G[k][1], nb[k]); m.count = 0; m.frustumCulled = false; m.instanceMatrix.setUsage(T.DynamicDrawUsage); inst[k] = m; S.add(m); }
  // Le surfeur : chaque os est placé à chaque image, pieds collés à la planche
  surf = new T.Group(); const ajoute = (o, r = .5) => { const m = new T.Mesh(o.fin(), mat(r)); surf.add(m); return m; }, peau = '#c58a63', short = '#2f9aa3', haut1 = '#fdf8f1';
  { const o = planche(pieces()); for (const z of [-.24, .46]) o.sph(.12, .045, .065, peau, [-.02, .115, z]); os.planche = ajoute(o, .3); }
  const segment = (l, r, c, plus) => { const o = pieces(); o.add(new T.CapsuleGeometry(r, l, 4, 10), c); plus && plus(o, l); return ajoute(o); };
  for (const j of ['av', 'ar']) { os['cui' + j] = segment(.4, .088, short); os['tib' + j] = segment(.4, .06, peau); os['bra' + j] = segment(.25, .058, haut1); os['avb' + j] = segment(.25, .043, peau, (o, l) => o.sph(.05, .075, .04, peau, [0, l / 2 + .07, 0])); }
  { const o = pieces(); o.add(new T.CapsuleGeometry(.145, .3, 5, 14), haut1, [0, 0, 0], [0, 0, 0], [.86, 1, 1.18]); o.sph(.15, .11, .17, short, [0, -.25, 0]); o.cap([0, .17, -.15], [0, .17, .15], .075, haut1); o.cyl(.05, .06, .12, peau, [0, .31, 0]); os.torse = ajoute(o); const x = document.createElement('canvas'); x.width = x.height = 128; const c = x.getContext('2d'); c.strokeStyle = '#b4735a'; c.lineCap = 'round'; c.lineWidth = 11; c.beginPath(); c.moveTo(24, 16); c.lineTo(24, 66); c.arc(64, 66, 40, PI, 0, true); c.lineTo(104, 16); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(43, 16); c.lineTo(43, 65); c.arc(64, 65, 21, PI, 0, true); c.lineTo(85, 16); c.stroke(); c.fillStyle = '#b4735a'; c.beginPath(); c.arc(64, 36, 8, 0, 7); c.fill(); const t = new T.CanvasTexture(x); t.colorSpace = T.SRGBColorSpace; const m = new T.Mesh(new T.PlaneGeometry(.19, .19), plie(new T.MeshStandardMaterial({ map: t, transparent: true, polygonOffset: true, polygonOffsetFactor: -4 }), { key: 'logo' })); m.position.set(.137, .06, 0); m.rotation.y = PI / 2; os.torse.add(m); }
  { const o = pieces(); o.sph(.115, .14, .125, peau, [0, 0, 0]); o.sph(.125, .125, .135, '#3a2420', [.018, .035, 0]); o.sph(.07, .06, .07, '#3a2420', [.11, .08, 0]); o.sph(.022, .028, .018, peau, [-.118, -.02, 0]); for (const s of [-1, 1]) o.sph(.012, .016, .013, '#1f1a20', [-.105, .015, s * .045]); os.tete = ajoute(o); }
  S.add(surf);
  U.uPx = { value: 1 };
  { const N = 420, g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('co', new T.BufferAttribute(new Float32Array(N * 4), 4)); g.setAttribute('ta', new T.BufferAttribute(new Float32Array(N), 1)); pts = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: U, vertexShader: DECL + `uniform float uPx;attribute vec4 co;attribute float ta;varying vec4 c;void main(){c=co;vec4 mvPosition=viewMatrix*vec4(position,1.);${PLI}gl_Position=projectionMatrix*mvPosition;gl_PointSize=min(ta*uPx/max(.5,-mvPosition.z),uPx*.07);}`, fragmentShader: `varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,r);gl_FragColor=vec4(c.rgb,c.a*a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` })); pts.frustumCulled = false; pts.renderOrder = 5; S.add(pts); }
}

const poseN = (k, x, y, z, n, ry = 0, s = 1) => { const m = inst[k]; if (m.count >= m.instanceMatrix.count) return; const Z = V(0, 0, 1), X = V().crossVectors(n, Z).normalize(); Z.crossVectors(X, n); m4.makeBasis(X, n, Z); q0.setFromRotationMatrix(m4); q0.multiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), ry)); m4.compose(V(x, y, z), q0, V(s, s, s)); m.setMatrixAt(m.count++, m4); };
const HAUT = V(0, 1, 0);
const point = (p, v, c, a, s, t, g = 0) => { if (part.length < 380) part.push({ p, v, c: C(c), a, s, t, t0: t, g }); };
function taille(w, h) { W = w; H = h; const e = Math.min(dpr, devicePixelRatio || 1); R.setPixelRatio(e); R.setSize(w, h, false); cam.aspect = w / h; U.uPx.value = h * e * .8; }
function qualite(n) { niveau = n; dpr = [2, 1.35, 1, 1][n]; W = 0; }

function formeEau(D, lead) {
  const g = eau.geometry, P = g.attributes.position.array, N = g.attributes.normal.array, Q = g.attributes.pd.array, o = { x: 0, y: 0 };
  for (let r = 0; r < NR; r++) { const f = r / (NR - 1), z = 9 - 9.5 * f - 330 * Math.pow(f, 3.1), d = lead - z, wz = z - D, bo = boucle(d), h = haut(d); let i = r * NC;
    const met = (x, y, p) => { P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = wz; Q[i * 2] = p; Q[i * 2 + 1] = d; i++; };
    const br = 1 - ss(-9, -6, d);
    for (let c = 0; c < CF; c++) { const u = 1 - c / CF, x = X0 + 62 * Math.pow(u, 2.1); met(x, .13 * u * Math.sin(x * .55 - horloge * 1.3 + wz * .13) + .1 * Math.sin(wz * .22 + horloge) * Math.min(1, u * 3), -.3 * u); }
    for (let c = 0; c < CV; c++) { const u = c / (CV - 1); face(u, d, o); const b = br * .5 * Math.sin(wz * 2 + u * 9 + horloge * 5); met(o.x + b, o.y + Math.abs(b), u); }
    for (let c = 0; c < CL; c++) { const s = (c + 1) / CL * bo; levre(s, d, o); const j = .14 * s * Math.sin(wz * 1.7 + horloge * 2.2) + .07 * s * Math.sin(wz * 4.1 - horloge * 3); met(o.x + j, o.y + j * .5, 1 + (bo > .02 ? s / bo * .999 : 0) * Math.min(1, bo * 3)); }
    for (let c = 0; c < CO; c++) { const s = (1 - (c + 1) / CO) * bo; levre(s, d, o); const ep = .1 + .42 * (1 - s); met(o.x - ep * .55 * Math.cos(PI * s), o.y + ep * (.35 + .6 * Math.sin(PI * s)) * (bo > .02 || c === CO - 1 ? 1 : 1), 2.05 + .3 * c / CO); }
    levre(0, d, o); const x0 = o.x - .3, y0 = o.y + .2; for (let c = 0; c < CB; c++) { const u = (c + 1) / CB, x = 70 * Math.pow(u, 2), e = Math.exp(-x / 7); met(x0 - x, y0 * e + (1 - e) * (.35 * Math.sin(x * .3 + horloge * .8 + wz * .05) - .2), 2.5 + u); } }
  for (let r = 0; r < NR; r++) for (let c = 0; c < NC; c++) { const i = r * NC + c, a = r ? i - NC : i, b = r < NR - 1 ? i + NC : i, e = c ? i - 1 : i, f = c < NC - 1 ? i + 1 : i; const rx = P[b * 3] - P[a * 3], ry = P[b * 3 + 1] - P[a * 3 + 1], rz = P[b * 3 + 2] - P[a * 3 + 2], cx = P[f * 3] - P[e * 3], cy = P[f * 3 + 1] - P[e * 3 + 1]; let nx = -rz * cy, ny = rz * cx, nz = rx * cy - ry * cx; const l = Math.hypot(nx, ny, nz) || 1; if (l < 1e-6 && i) { N[i * 3] = N[i * 3 - 3]; N[i * 3 + 1] = N[i * 3 - 2]; N[i * 3 + 2] = N[i * 3 - 1]; } else { N[i * 3] = nx / l; N[i * 3 + 1] = ny / l; N[i * 3 + 2] = nz / l; } }
  g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = g.attributes.pd.needsUpdate = true;
}

const relie = (m, p, q) => { m.position.copy(p).add(q).multiplyScalar(.5); m.quaternion.setFromUnitVectors(HAUT, q.clone().sub(p).normalize()); };
function plieOs(A0, Z, a, c, pol) { const dir = Z.clone().sub(A0), l = Math.min(a + c - .005, dir.length()), u = dir.normalize(), p = pol.clone().addScaledVector(u, -pol.dot(u)).normalize(), k = (l * l + a * a - c * c) / (2 * l); return A0.clone().addScaledVector(u, k).addScaledVector(p, Math.sqrt(Math.max(0, a * a - k * k))); }
let effets = [], dauphinT = 7, dauphinZ = 0, pos = { cr: 0, le: 0, br: 0 };

function dessine(canvas, g, w, h, dt, accueil) {
  if (horloge > 2.5 && !verrou && !essaiFixe && dt > 0 && dt < .2) { cadence.push(dt); if (cadence.length > 70) { const m = cadence.sort((a, b) => a - b)[35]; cadence = []; if (!niveau) m0 = m; if (niveau === 2 && m > m0 * .88) { qualite(0); verrou = true; } else if (m > .024 && niveau < 2) qualite(niveau + 1); } }
  if (w !== W || h !== H) taille(w, h);
  horloge += dt; const neuf = !prev || prev.g !== g; if (neuf) { prev = { g, u: g.u }; part = []; trace = []; camP = null; dauphinT = horloge + 6; tubeK = 0; }
  const D = g.dist, d0 = -D, cyc = g.t / 150, t = clamp(.22 + .78 * (.5 - .5 * Math.cos(cyc * 2 * PI))), P = pal(t), nuit = ss(.6, .97, t), lead = Math.max(-3, g.lead);
  U.uT.value = horloge % 1000; U.uTop.value.copy(P.top); U.uHor.value.copy(P.hor); U.uSunC.value.copy(P.sun).multiplyScalar(clamp(1.1 - .9 * nuit)); U.uNuit.value = nuit; S.fog.color.copy(P.hor);
  const el = .3 - .33 * t; U.uSun.value.set(-.2, el, -1).normalize();
  lumS.color.copy(P.sun); lumS.intensity = P.f * 1.05; lumS.position.set(-26, 12 + 40 * Math.max(.12, el), d0 - 45); lumS.target.position.set(0, 1, d0); lumH.color.copy(P.top).lerp(P.hor, .5); lumH.groundColor.set('#2c8a86').multiplyScalar(1 - .5 * nuit); lumH.intensity = 2.6 - 1.1 * nuit; lumF.color.copy(P.hor).lerp(C('#ffffff'), .5); lumF.intensity = 1.9 - 1 * nuit; lumF.position.set(6, 9, d0 + 12); lumF.target.position.set(0, 1, d0);
  tubeK += ((g.tubeT > 0 && g.lead < 7 ? 1 : 0) - tubeK) * Math.min(1, dt * 3); U.uTube.value = tubeK;
  formeEau(D, lead);

  // Le surfeur sur la vague
  const rp = repere(g.u, lead), air = g.air > 0 ? Math.sin(PI * clamp(1 - g.air / .85)) : 0, vit = g.v / 14, base = V(rp.x + (g.air > 0 ? air * .9 : 0), rp.y + air * 2.3, d0);
  const du = g.air > 0 ? g.av * .5 : g.du, long = 7.2; // longueur de la pente en mètres
  const F = V(0, 0, -g.v).addScaledVector(rp.t, du * long).normalize(); let n = rp.n.clone(); if (air) n.lerp(HAUT, .6 * air); // la planche penche dans les virages
  const incl = clamp(-du * .42, -.55, .55); let X = V().crossVectors(F, n).normalize(); n = V().crossVectors(X, F).normalize(); m4.makeBasis(X, n, F.clone().negate()); surf.quaternion.setFromRotationMatrix(m4); surf.quaternion.multiply(q0.setFromAxisAngle(V(0, 0, 1), -incl)); if (g.air > 0) surf.quaternion.multiply(q0.setFromAxisAngle(HAUT, 2 * PI * ss(0, 1, 1 - g.air / .85)));
  surf.position.copy(base).addScaledVector(n, .03); if (g.fin) { surf.quaternion.multiply(q0.setFromEuler(e0.set(g.fin * 5, g.fin * 3, g.fin * 4))); surf.position.y += .8 * Math.sin(Math.min(PI, g.fin * 3)); }
  const cli = g.inv > 0 && g.inv < 1.05 && Math.floor(horloge * 12) % 2; surf.visible = !cli;
  { pos.cr += ((clamp(.08 + Math.abs(du) * .15 + tubeK * .2 + (g.air > 0 ? .22 : 0) + (g.inv > .7 ? .2 : 0), 0, .34)) - pos.cr) * Math.min(1, dt * 9 + (neuf ? 1 : 0)); pos.br += ((du > .1 ? 1 : du < -.1 ? -1 : 0) - pos.br) * Math.min(1, dt * 6); const c = pos.cr, o1 = .02 * Math.sin(horloge * 4.3), tr = g.inv > .4 ? .16 * Math.sin(horloge * 22) : 0;
    const haut0 = HAUT.clone().applyQuaternion(surf.quaternion.clone().invert()), ax = V(0, 1, 0).lerp(haut0, g.air > 0 ? .15 : .62); ax.z *= .35; ax.normalize(); // le corps reste presque droit, même quand la planche est très penchée
    const bas = ax.clone().multiplyScalar(.93 - c).add(V(.03 + tr * .4, 0, .1)), hau = ax.clone().multiplyScalar(.42 - c * .1).add(V(-.12 - c * .7 - incl * .3, 0, -.1 - .1 * pos.br)).add(bas), dirT = hau.clone().sub(bas).normalize(), cen = bas.clone().addScaledVector(dirT, .25); os.torse.position.copy(cen); os.torse.quaternion.setFromUnitVectors(HAUT, dirT);
    const pf = [V(-.02, .13, -.24), V(-.02, .13, .46)], hz = [-.09, .11]; ['av', 'ar'].forEach((k, i) => { const hp = bas.clone().add(V(0, -.02, hz[i])), ge = plieOs(hp, pf[i], .44, .43, V(-.75, .15, i ? .55 : -.6)); relie(os['cui' + k], hp, ge); relie(os['tib' + k], ge, pf[i]); });
    const ep = [cen.clone().addScaledVector(dirT, .17).add(V(0, 0, -.19)), cen.clone().addScaledVector(dirT, .17).add(V(0, 0, .19))]; const mains = [ep[0].clone().add(V(-.2 - .1 * tubeK, -.16 + .2 * pos.br + o1 + tr, -.5)), ep[1].clone().add(V(.02 - .5 * tubeK, .08 - .24 * pos.br - o1 - tr, .5 - .2 * tubeK))]; ['av', 'ar'].forEach((k, i) => { const co = plieOs(ep[i], mains[i], .3, .34, V(.4, -.8, 0)); relie(os['bra' + k], ep[i], co); relie(os['avb' + k], co, mains[i].clone().sub(co).setLength(.3).add(co)); });
    os.tete.position.copy(cen).addScaledVector(dirT, .47).add(V(-.02, 0, -.02)); os.tete.rotation.set(0, -.95, 0); }
  U.uS.value.set(rp.x, rp.y, d0);

  // Objets
  for (const k in inst) inst[k].count = 0;
  for (const o of g.ob) { if (o.gone) continue; const rel = o.d - D; if (rel < -7 || rel > 175) continue; const e = repere(Math.max(0, o.u), lead + rel), z = -o.d, ti = horloge * 2 + o.d; if (o.k === 'fleur') { const y = .42 + .08 * Math.sin(ti * 1.4); poseN('fleur', e.x + e.n.x * y, e.y + e.n.y * y, z, HAUT, .5 * Math.sin(ti * .9)); continue; } const y = o.k === 'roche' ? -.06 : .04 + .04 * Math.sin(ti); poseN(o.k, e.x + e.n.x * y + (o.u < 0 ? .5 : 0), e.y + e.n.y * y, z, o.k === 'roche' || o.k === 'pirogue' ? HAUT : e.n, o.k === 'tortue' ? .25 * Math.sin(ti * .7) : o.k === 'roche' ? o.r * 6 : .12 * Math.sin(ti * .8), o.k === 'roche' ? .95 + .25 * o.r : 1); if (o.k === 'roche' && rel < 40 && Math.random() < dt * 14) point(V(e.x + (Math.random() - .5) * 1.4, e.y + .3, z), V((Math.random() - .5), 1.8 + Math.random() * 1.8, .6), '#f2ffff', .6, .35, .7, 6); }
  for (let k = Math.floor((D - 10) / 9); k < (D + 330) / 9; k++) { const z = -k * 9, r = hash(k, 1), pl = x => -.35 + (x - 15) * .055; if (r < .33) poseN('parasol', 19 + 5 * hash(k, 2), pl(21), z, HAUT, hash(k, 4)); if (hash(k, 9) < .13) poseN('hut', 27 + 2 * hash(k, 3), pl(28), z, HAUT, -.5, 1.35); if (hash(k, 6) < .55) { const x = 25 + 6 * hash(k, 7); poseN('palm', x, pl(x) - .1, z + 3, HAUT, r * 6, .85 + .4 * hash(k, 8)); } }
  if (horloge > dauphinT + 1.9) { dauphinT = horloge + 14 + Math.random() * 12; dauphinZ = D + 30; } if (horloge > dauphinT && !accueil) { if (horloge - dauphinT < .05) dauphinZ = D + 34; const a = (horloge - dauphinT) / 1.9; for (let k = 0; k < 2; k++) { const b = clamp(a * 1.25 - k * .22); if (b > 0 && b < 1) { const m = inst.dauphin, y = 3.6 * b * (1 - b) * 2 - .5; e0.set((.5 - b) * 2.1, .35, 0); q0.setFromEuler(e0); m4.compose(V(7.5 + k * 1.7 - a * 1.5, y, -(dauphinZ + a * 24 + k * 2.2)), q0, V(1, 1, 1)); m.setMatrixAt(m.count++, m4); if (y < .1 && Math.random() < .7) point(V(7.5 + k * 1.7, .1, -(dauphinZ + a * 24 + k * 2.2)), V((Math.random() - .5) * 2, 2 + Math.random(), -8), '#ffffff', .7, .5, .6, 6); } } }
  for (const k in inst) inst[k].instanceMatrix.needsUpdate = true;
  cote.position.z = Math.floor(d0 / 6) * 6;

  // Trace de la planche
  if (!g.air && !g.fin && dt) { const q = V(rp.x, rp.y, d0 + .75), der = trace[0]; if (!der || der.p.distanceTo(q) > .38) trace.unshift({ p: q, n: rp.n.clone(), u: g.u, d: D, l: .1 + .1 * Math.abs(du), c: 0 }); if (trace.length > 45) trace.pop(); }
  { const a = sillage.geometry.attributes, N = 46; for (let i = 0; i < N; i++) { const e = trace[Math.min(i, trace.length - 1)]; let k = Math.min(1, i / 44); if (!e) { a.position.setXYZ(i * 2, 0, -50, d0); a.position.setXYZ(i * 2 + 1, 0, -50, d0); continue; } const f = repere(Math.min(1, e.u + i * .0025), lead + e.d - D), la = e.l + i * .011; a.position.setXYZ(i * 2, f.x + f.t.x * la + f.n.x * .03, f.y + f.t.y * la + f.n.y * .03, e.p.z); a.position.setXYZ(i * 2 + 1, f.x - f.t.x * la + f.n.x * .03, f.y - f.t.y * la + f.n.y * .03, e.p.z); if (i >= trace.length - 1) k = 1; a.k.setXY(i * 2, k, 0); a.k.setXY(i * 2 + 1, k, 1); } a.position.needsUpdate = a.k.needsUpdate = true; }

  // Gerbes d'eau
  const jet = (nb, f, s = 1) => { for (let i = 0; i < nb; i++) point(V(rp.x, rp.y + .06, d0 + .7), V(0, 0, -g.v * .72).addScaledVector(rp.t, (Math.random() * .9 + .25) * f).addScaledVector(rp.n, (.6 + Math.random() * 2.2) * s).add(V((Math.random() - .5) * 1.4, Math.random() * 1.2, (Math.random() - .5) * 1.6)), Math.random() < .7 ? '#ffffff' : '#bff3f0', .8, .07 + Math.random() * .15, .55 + Math.random() * .4, 7.5); };
  if (dt && !g.air && !g.fin) { const f = Math.abs(du) * vit; if (Math.random() < .35 + f) jet(Math.round(f * 7 + 1), du > 0 ? -2.2 : 3.6, .5 + f); }
  if (dt) for (let i = 0; i < (niveau > 1 ? 2 : 5); i++) { const d = 7 + Math.random() * 40, z = d0 - (d - lead); if (z < d0 + 6) { face(1, d, A); point(V(A.x - .1, A.y + .15, z), V(-1.2 - Math.random() * 2.2, 1.1 + Math.random() * 1.6, (Math.random() - .5)), '#ffffff', .3 + .25 * ss(26, 8, d), .5 + Math.random() * .7, .9, 2); } }
  if (dt && lead < 13) for (let i = 0; i < 5; i++) { const d = -4 + Math.random() * 10, s = boucle(d); if (s > .5) { levre(s, d, A); point(V(A.x, Math.max(.2, A.y), d0 - (d - lead)), V((Math.random() - .3) * 3, Math.random() * 3, -4 * Math.random()), '#f4ffff', .5, .3 + Math.random() * .5, .5, 7); } }
  for (const e of effets) { if (e[0] === 'fleur') for (let i = 0; i < 16; i++) { const a = i * .393; point(base.clone().add(V(0, .7, -.6)), V(Math.cos(a) * 2.4, Math.sin(a) * 2.4 + 1, -g.v), i % 3 ? '#fff6dc' : '#ffc83c', 1, .2, .6, 3); } if (e[0] === 'choc') { secousse = 1; jet(46, 4, 2); } if (e[0] === 'air') jet(30, 5, 1.4); if (e[0] === 'pose') { jet(40, 3, 2); secousse = Math.max(secousse, .45); } if (e[0] === 'sortie') { jet(50, 5, 2.2); for (let i = 0; i < 40; i++) point(V((Math.random() - .5) * 5, Math.random() * 4.5, d0 + 3), V((Math.random() - .5) * 3, 1, -g.v * 1.9), '#ffffff', .55, .8, .7, 2); } if (e[0] === 'fin') { secousse = 1; } } effets = [];
  if (g.fin && dt) for (let i = 0; i < 16; i++) point(V((Math.random() - .5) * 5, Math.random() * 4, d0 + 2.5 * Math.random()), V((Math.random() - .5) * 5, Math.random() * 4, -g.v - Math.random() * 6), '#ffffff', .8, 1.2 + Math.random() * 1.4, .8, 4);
  if (nuit > .3 && dt && Math.random() < .5) point(V(-6 + Math.random() * 16, Math.random() * 5, d0 - 5 - Math.random() * 30), V(0, .2, 0), '#7fd8ff', .8 * nuit, .14, 1.6);
  { const gp = pts.geometry.attributes; let k = 0; part = part.filter(e => { e.t -= dt; if (e.t <= 0) return false; e.v.y -= e.g * dt; e.p.addScaledVector(e.v, dt); const u = e.t / e.t0; if (k < 420) { gp.position.setXYZ(k, e.p.x, e.p.y, e.p.z); const l = nuit * .5; gp.co.setXYZW(k, e.c.r * (1 - l), e.c.g * (1 - l * .4), e.c.b, e.a * Math.min(1, u * 2)); gp.ta.setX(k++, e.s * (1.7 - .7 * u)); } return true; }); pts.geometry.setDrawRange(0, k); gp.position.needsUpdate = gp.co.needsUpdate = gp.ta.needsUpdate = true; }

  // Caméra : derrière le surfeur, et dans le tube quand la crête passe au-dessus
  const tb = 1 - ss(7.5, 13, lead); secousse = Math.max(0, secousse - dt * 2.4); const sc = secousse * secousse;
  const cx = mix(base.x * .8 + 1.35, .15 + base.x * .42, tb), cy = mix(base.y * .82 + 1.95, 1.6 + base.y * .26, tb), but = V(cx, cy, 0), vis = V(mix(base.x * .86 + .1, base.x * .7 + .25, tb), mix(base.y * .72 + .85, base.y * .55 + 1.0, tb), 0); if (!camP) camP = { p: but.clone(), v: vis.clone() }; camP.p.lerp(but, Math.min(1, dt * 5)); camP.v.lerp(vis, Math.min(1, dt * 6));
  cam.fov = (accueil ? 60 : 64) + 5 * clamp(vit - .7) + (w / h > .6 ? 0 : 2); cam.position.set(camP.p.x + sc * .2 * Math.sin(horloge * 57), camP.p.y + sc * .16 * Math.sin(horloge * 43), d0 + mix(6, 4.9, tb)); cam.up.set(-.055 * (1 - tb) - .05 * du, 1, 0).normalize(); cam.lookAt(camP.v.x, camP.v.y, d0 - 5); if (accueil) cam.setViewOffset(w, h, 0, h * .17, w, h); else cam.clearViewOffset(); cam.updateProjectionMatrix(); ciel.position.copy(cam.position);
  R.render(S, cam);
}
window.Monde = { init(c) { try { construit(c); c.addEventListener('webglcontextlost', e => { e.preventDefault(); window.Monde.ok = false; }); window.Monde.ok = true; } catch (e) { console.warn('3D indisponible', e); window.Monde.ok = false; } return window.Monde.ok; }, dessine, effet: (...a) => effets.push(a), fixe(d) { essaiFixe = true; if (d) { dpr = d; W = 0; } }, info: () => ({ niveau, verrou, dpr, appels: R.info.render.calls, tri: R.info.render.triangles }) };
