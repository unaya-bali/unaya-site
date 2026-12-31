// « Le check-in », nouveau décor : le monde en 3D. Moteur repris de Scooter Bali 2. Règles : index.html. le pilote et son scooter : pilote.js (exporté de Blender, voir LISEZMOI.md).
// Refaire le fichier en ligne : voir LISEZMOI.md dans ce dossier.
import * as T from 'three';
import { carte, symbole } from './vrai.js';
import DOS from './dos.json';
import PILOTE from './pilote.js';
import OBJ from './objets.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const V = (x, y, z) => new T.Vector3(x, y, z), C = h => new T.Color(h), PI = Math.PI;
const LW = 1.5, ROAD = 2.45, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const lerpC = (a, b, k) => C(a).lerp(C(b), k), hash = (a, b = 0) => { const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return s - Math.floor(s); };

// Couleurs du ciel pendant que le soleil descend : [temps, haut, horizon, soleil, force, sol]
const SKY = [
  [0, '#1f86cf', '#ffdca0', '#ffedc4', 3.3, '#8a9a6a'],
  [.4, '#3f78c2', '#ffbc74', '#ffd79a', 3.1, '#8a8060'],
  [.7, '#54489a', '#ff9a62', '#ffa66b', 2.6, '#6b5a72'],
  [.9, '#2e2a72', '#f07a62', '#ff9166', 1.5, '#473f72'],
  [1, '#141338', '#7a4076', '#b9688c', .7, '#2c2a58']];
const pal = t => { let i = 0; while (i < SKY.length - 2 && t > SKY[i + 1][0]) i++; const a = SKY[i], b = SKY[i + 1], k = clamp((t - a[0]) / (b[0] - a[0])); return { top: lerpC(a[1], b[1], k), hor: lerpC(a[2], b[2], k), sun: lerpC(a[3], b[3], k), f: a[4] + (b[4] - a[4]) * k, gr: lerpC(a[5], b[5], k) }; };

// Les trois décors. ter = rizières en terrasses, fal = falaise et mer à droite
const BIO = [
  { ter: 1, fal: 0, sol: ['#5c9a35', '#7dbb45'], herbe: ['#4f9a2c', '#b9dc58'], h: .85, deco: ['palm', 'hut', 'palm', 'flag', 'shrine', 'palm', 'penjor'] },
  { ter: 0, fal: 1, sol: ['#a9964a', '#c9b661'], herbe: ['#a08a3a', '#e8d684'], h: .5, deco: ['palm', 'bush', 'shrine', 'palm', 'bush', 'penjor', 'flag'] },
  { ter: 0, fal: 1, sol: ['#3f7d3c', '#5d9d47'], herbe: ['#37802f', '#93c956'], h: .62, deco: ['palm', 'bush', 'arbre', 'shrine', 'penjor', 'arbre', 'palm', 'bush'] }];

const U = { uT: { value: 0 }, uDist: { value: 0 }, uBend: { value: new T.Vector2(0, .0006) }, uB: { value: new T.Vector2(1, 0) }, uSun: { value: V(0, .3, -1) }, uSunC: { value: C('#fff') }, uTop: { value: C('#58a') }, uHor: { value: C('#fda') }, uFog: { value: new T.Vector2(45, 185) }, uNuit: { value: 0 }, uPluie: { value: 0 }, uA: { value: C('#5c9a35') }, uB2: { value: C('#7dbb45') }, uH1: { value: C('#fff') }, uH2: { value: C('#fff') }, uHh: { value: 1 }, uFlash: { value: 0 }, uFin: { value: 900 }, uCap: { value: 0 }, uVr: { value: 0 }, uPhare: { value: new T.Vector2() }, uVert: { value: 0 }, uRiz: { value: null }, uVit: { value: 0 }, uFrein: { value: 0 } };
const DECL = `uniform float uT,uDist,uNuit,uPluie,uHh,uFlash,uFin,uCap,uVr;uniform vec2 uBend,uB,uFog;uniform vec3 uSun,uSunC,uTop,uHor,uA,uB2,uH1,uH2;\n`;
const PLI = `{float q=max(0.,-mvPosition.z-7.);mvPosition.xy+=vec2(uBend.x,-uBend.y)*q*q;}`;
const RELIEF = `
float ea(vec2 p){return max(0.,abs(p.x)-3.4);}
float kt(vec2 p){return max(0.,(ea(p)+1.3*sin(p.y*.045+sign(p.x))+.7*sin(p.y*.11))/5.);}
float HH(vec2 p){float s=sign(p.x),a=ea(p);
 if(uB.x>.5){float k=kt(p);return -.05+(floor(k)+smoothstep(.8,.96,fract(k)))*1.05*smoothstep(0.,2.,a)-.42*smoothstep(0.,.7,a);}
 float h=smoothstep(0.,15.,a)*(2.1+1.5*sin(p.y*.05+s*2.)+.8*sin(p.y*.023+a*.2))-.05;
 if(uB.y>.5&&s>0.){float e=1.9+.7*sin(p.y*.06);h=mix(-.05+.12*smoothstep(0.,e,a),-9.,smoothstep(e,e+2.4,a));}
 return h;}`;
const ea = x => Math.max(0, Math.abs(x) - 3.4);
let bio = BIO[0];
function HH(x, z) { const s = Math.sign(x), a = ea(x), st = (l, h, v) => ss(l, h, v); if (bio.ter) { const k = Math.max(0, (a + 1.3 * Math.sin(z * .045 + s) + .7 * Math.sin(z * .11)) / 5); return -.05 + (Math.floor(k) + st(.8, .96, k % 1)) * 1.05 * st(0, 2, a) - .42 * st(0, .7, a); } if (bio.fal && s > 0) { const e = 1.9 + .7 * Math.sin(z * .06), m = st(e, e + 2.4, a); return (-.05 + .12 * st(0, e, a)) * (1 - m) - 9 * m; } return st(0, 15, a) * (2.1 + 1.5 * Math.sin(z * .05 + s * 2) + .8 * Math.sin(z * .023 + a * .2)) - .05; }

function plie(m, o = {}) { // toutes les matières suivent la même courbe de route
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = DECL + (o.vdecl || '') + s.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + (o.normal || '')).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (o.begin || '')).replace('#include <project_vertex>', '#include <project_vertex>\n' + PLI + 'gl_Position=projectionMatrix*mvPosition;');
    s.fragmentShader = DECL + (o.fdecl || '') + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + (o.color || '')).replace('#include <opaque_fragment>', (o.sortie || '') + '\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => o.key || 'pli';
  return m;
}
const VENT = `{float pv=instanceMatrix[3][0]*1.7+instanceMatrix[3][2]*.3;float hv=max(0.,position.y-VH)*VK;transformed.x+=hv*hv*(sin(uT*1.6+pv)+.5*sin(uT*3.7+pv*2.+position.z));transformed.z+=hv*hv*.6*sin(uT*2.1+pv+position.x);}`;

// ---------- Petites pièces assemblées en un seul objet ----------
function pieces() {
  const L = []; const o = {
    add(g, col, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], em = 0) {
      g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
      if (typeof s === 'number') s = [s, s, s];
      g.applyMatrix4(new T.Matrix4().compose(V(...p), new T.Quaternion().setFromEuler(new T.Euler(...r)), V(...s)));
      const n = g.attributes.position.count, a = new Float32Array(n * 3), e = new Float32Array(n), c = C(col); for (let i = 0; i < n; i++) { a.set([c.r, c.g, c.b], i * 3); e[i] = em; }
      g.setAttribute('color', new T.BufferAttribute(a, 3)); g.setAttribute('lum', new T.BufferAttribute(e, 1)); L.push(g); return o;
    },
    box: (w, h, d, c, p, r, em) => o.add(new T.BoxGeometry(w, h, d), c, p, r, 1, em),
    sph: (rx, ry, rz, c, p, r, em) => o.add(new T.SphereGeometry(1, Math.max(rx,ry,rz)<.06?7:Math.max(rx,ry,rz)<.12?10:16, Math.max(rx,ry,rz)<.06?5:Math.max(rx,ry,rz)<.12?7:11), c, p, r, [rx, ry, rz], em),
    cyl: (a, b, h, c, p, r, em, n = 12) => o.add(new T.CylinderGeometry(a, b, h, n), c, p, r, 1, em),
    cone: (a, h, c, p, r, n = 14) => o.add(new T.ConeGeometry(a, h, n), c, p, r),
    tor: (R, r, c, p, ro, arc = PI * 2) => o.add(new T.TorusGeometry(R, r, 8, 22, arc), c, p, ro),
    cap(a, b, r, c, s = [1, 1, 1]) { const A = V(...a), B = V(...b), d = B.clone().sub(A), g = new T.CapsuleGeometry(r, d.length(), r < .03 ? 1 : 3, r < .03 ? 5 : r < .07 ? 8 : 12); g.scale(...s); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); return o.add(g, c, A.add(B).multiplyScalar(.5).toArray()); },
    L: g => { L.push(g); return o; }, vide: () => !L.length, fin: () => mergeGeometries(L), deux: () => { const g = [], f = []; for (const q of L) { q.computeBoundingSphere(); (q.boundingSphere.radius < .42 ? f : g).push(q); } return [g.length ? mergeGeometries(g) : null, f.length ? mergeGeometries(f) : null]; }
  }; return o;
}
const LUM = { vdecl: 'attribute float lum;varying float vLum;\n', fdecl: 'varying float vLum;\n' };
const mat = (rough = .75, metal = 0, vent, key) => plie(new T.MeshStandardMaterial({ vertexColors: true, roughness: rough, metalness: metal, side: vent ? T.DoubleSide : T.FrontSide }), { key: 'std' + (key || '') + rough, vdecl: LUM.vdecl, fdecl: LUM.fdecl, begin: 'vLum=lum;' + (vent ? VENT.replace('VH', vent[0]).replace('VK', vent[1]) : ''), sortie: 'outgoingLight+=diffuseColor.rgb*vLum*(.35+2.4*uNuit);' + (vent ? 'outgoingLight+=diffuseColor.rgb*uSunC*.16*max(0.,dot(normalize(vViewPosition),vec3(0.,0.,1.)));' : '') });

// ---------- Modèles ----------
const G = {};
function leger() {
  let o = pieces(); { const cv = new T.CatmullRomCurve3([V(0, -.3, 0), V(.12, 2.4, 0), V(.5, 5, .1), V(1.1, 7.3, .1)]); o.add(new T.TubeGeometry(cv, 6, .16, 5), '#8a6d4e'); for (let k = 0; k < 11; k++) { const pos = [], n = 5, long = 2.9 + (k % 3) * .35, up = k > 7 ? 1.35 : .75 - (k % 2) * .35, a = k * 2.399, pt = u => [u * long * (1 - .14 * u), up * u * 1.9 - 2.5 * u * u, 0]; for (let i = 0; i < n; i++) { const u = i / n, v = (i + 1) / n, w = .06 + .5 * Math.sin(PI * Math.min(1, u * .92 + .12)), A = pt(u), B = pt(v), M = pt(u + .75 / n); for (const s of [1, -1]) pos.push(...A, ...B, M[0] + .22, M[1] - .3 * w - .06, s * w); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); o.add(g, ['#3f8f35', '#58a83e', '#2f7a33', '#79bb48'][k % 4], [1.1, 7.3, .1], [0, a, 0]); } } G.palm2 = [o.fin(), G.palm[1]];
  o = pieces(); o.cap([0, 0, 0], [.2, 2.8, 0], .26, '#6d5641'); for (let k = 0; k < 9; k++) o.add(new T.IcosahedronGeometry(1.02, 1), ['#2f7436', '#3f8b3c', '#4f9c44', '#2a6733'][k % 4], [2 * Math.cos(k * 2.4) * (.3 + .07 * k), 4 + .95 * hash(k) + (k < 4 ? .9 : 0), 1.5 * Math.sin(k * 2.4)], [0, k, 0], 1 + .5 * hash(k, 3)); G.arbre2 = [o.fin(), G.arbre[1]];
  o = pieces(); for (let k = 0; k < 9; k++) o.add(new T.IcosahedronGeometry(1, 1), k % 3 ? ['#3b7d3f', '#2f6a36'][k % 2] : '#d8437f', [.95 * Math.cos(k * 2.4), .45 + .5 * hash(k), .55 * Math.sin(k * 2.4)], [k, k, 0], .5 + .25 * hash(k, 2)); G.bush2 = [o.fin(), G.bush[1]];
}
function modeles() {
  let o;
  // Palmier : tronc courbe et palmes découpées
  o = pieces(); { const cv = new T.CatmullRomCurve3([V(0, -.3, 0), V(.12, 2.4, 0), V(.5, 5, .1), V(1.1, 7.3, .1)]); o.add(new T.TubeGeometry(cv, 14, .16, 8), '#9a7a58'); for (let i = 1; i < 15; i++) { const p = cv.getPoint(i / 15); o.cyl(.178 - .003 * i, .16, .07, '#7d6143', p.toArray(), [0, 0, 0], 0, 8); }
    for (let k = 0; k < 13; k++) { const pos = [], n = 13, long = 2.9 + (k % 3) * .35, up = k > 8 ? 1.35 : .75 - (k % 2) * .35, a = k * 2.399; const pt = u => [u * long * (1 - .14 * u), up * u * 1.9 - 2.5 * u * u, 0]; for (let i = 0; i < n; i++) { const u = i / n, v = (i + 1) / n, w = (.06 + .52 * Math.sin(PI * Math.min(1, u * .92 + .1))) , A = pt(u), B = pt(v), M = pt(u + .75 / n); for (const s of [1, -1]) { pos.push(...A, ...B, M[0] + .22, M[1] - .3 * w - .06, s * w); } }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); o.add(g, ['#3f8f35', '#58a83e', '#2f7a33', '#79bb48'][k % 4], [1.1, 7.3, .1], [0, a, 0]); }
    for (let k = 0; k < 5; k++) o.sph(.17, .19, .17, k % 2 ? '#8a5a30' : '#a9793c', [1.1 + .24 * Math.cos(k * 1.3), 7.08, .1 + .24 * Math.sin(k * 1.3)]); } G.palm = [o.fin(), mat(.7, 0, ['1.5', '.075'], 'palm')];
  // Grand arbre
  o = pieces(); o.cap([0, 0, 0], [.2, 2.6, 0], .28, '#6d5641'); o.cap([.2, 2.4, 0], [1.1, 3.8, .2], .15, '#6d5641'); o.cap([.1, 2.2, 0], [-1, 3.7, 0], .16, '#5d4937'); for (let k = 0; k < 11; k++) { const g = new T.IcosahedronGeometry(1, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const f = .86 + .28 * hash(Math.round(p.getX(i) * 50), Math.round(p.getY(i) * 50) + k); p.setXYZ(i, p.getX(i) * f, p.getY(i) * f, p.getZ(i) * f); } o.add(g, ['#2f7436', '#3f8b3c', '#4f9c44', '#2a6733'][k % 4], [2 * Math.cos(k * 2.4) * (.3 + .07 * k), 4 + .95 * hash(k) + (k < 4 ? .9 : 0), 1.5 * Math.sin(k * 2.4)], [0, k, 0], 1 + .5 * hash(k, 3)); } G.arbre = [o.fin(), mat(.8, 0, ['2.', '.05'], 'arbre')];
  // Bougainvillier
  o = pieces(); for (let k = 0; k < 9; k++) o.add(new T.IcosahedronGeometry(1, 2), ['#3b7d3f', '#2f6a36', '#4b9247'][k % 3], [.95 * Math.cos(k * 2.4), .45 + .5 * hash(k), .55 * Math.sin(k * 2.4)], [k, k, 0], .5 + .25 * hash(k, 2)); for (let k = 0; k < 170; k++) { const b = k % 9, R0 = .5 + .25 * hash(b, 2), a = hash(k) * 6.28, y = hash(k, 1) * 1.15 - .15, q = Math.sqrt(Math.max(0, 1 - y * y)); o.add(new T.TetrahedronGeometry(.075 + .04 * hash(k, 6)), ['#e2397d', '#f3639c', '#ff86b4', '#c92a78'][k % 4], [.95 * Math.cos(b * 2.4) + R0 * q * Math.cos(a), .45 + .5 * hash(b) + R0 * y, .55 * Math.sin(b * 2.4) + R0 * q * Math.sin(a)], [k, k * 2, 0]); } G.bush = [o.fin(), mat(.75, 0, ['.2', '.13'], 'bush')];
  // Versions légères pour le lointain
  leger();
  // Petit bale au toit d'alang-alang
  const toit = (o, w, d, y, h, c = ['#b8935c', '#9c7947']) => { for (let k = 0; k < 4; k++) { const f = 1 - k * .2; o.add(new T.CylinderGeometry(.34 * f, .74 * f, h * .34, 4, 1), c[k % 2], [0, y + k * h * .235, 0], [0, PI / 4, 0], [w * (1 - .07 * k), 1, d * (1 - .07 * k)]); } o.box(w * .3, .16, .2, '#7a5b34', [0, y + h * .86, 0]); };
  o = pieces(); o.box(3, .35, 2.5, '#8d8389', [0, .17, 0]); o.box(2.6, .14, 2.1, '#a87c50', [0, .72, 0]); for (const x of [-1.15, 1.15]) for (const z of [-.9, .9]) o.cyl(.07, .08, 2, '#6d4b31', [x, 1.35, z]); toit(o, 2.7, 2.3, 2.45, 1.75); o.box(.9, .12, .6, '#c2543f', [-.5, .85, 0]); o.sph(.17, .22, .17, '#ffd58a', [.75, 1.95, .6], [0, 0, 0], 1.4); G.hut = [o.fin(), mat(.85)];
  // Autel, tissu à carreaux noir et blanc, parasol
  o = pieces(); o.box(1, .35, 1, '#8b8088', [0, .17, 0]); o.box(.76, .32, .76, '#a2979f', [0, .5, 0]); o.box(.52, .9, .52, '#8f858c', [0, 1.1, 0]); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) for (const q of [0, 1, 2]) o.box(q ? .012 : .11, .1, q ? .11 : .012, (i + j) % 2 ? '#1e1a22' : '#f6f2ee', q ? [q === 1 ? .29 : -.29, .84 + j * .1, -.22 + i * .11] : [-.22 + i * .11, .84 + j * .1, .29]); o.box(.92, .14, .92, '#a2979f', [0, 1.62, 0]); o.box(.5, .42, .5, '#c5a15a', [0, 1.9, 0]); toit(o, .72, .72, 2.18, .85, ['#5c4634', '#6e543e']); o.cone(.07, .34, '#e0a83c', [0, 2.98, 0]); for (let k = 0; k < 5; k++) o.sph(.06, .05, .06, ['#f3c33c', '#e0567e', '#fff'][k % 3], [-.24 + k * .12, 1.73, .38]);
  o.cyl(.02, .02, 2.7, '#7a5b34', [.7, 1.35, .1]); o.cone(.62, .34, '#f0c54a', [.7, 2.75, .1], [0, 0, 0], 18); o.cyl(.62, .6, .14, '#fff4d0', [.7, 2.55, .1], [0, 0, 0], .1, 18); o.sph(.09, .13, .09, '#ffcf7a', [-.32, 1.85, .4], [0, 0, 0], 2.2); G.shrine = [o.fin(), mat(.85)];
  // Penjor
  o = pieces(); { const cv = new T.CatmullRomCurve3([V(0, 0, 0), V(.05, 3, 0), V(.25, 5.6, 0), V(1, 7.3, 0), V(1.95, 7.2, 0), V(2.2, 6.3, 0)]); o.add(new T.TubeGeometry(cv, 24, .06, 6), '#d6b255'); for (let i = 1; i < 17; i++) { const p = cv.getPoint(i / 18); for (const s of [1, -1]) o.add(new T.ConeGeometry(.12, .62, 4), i % 2 ? '#f1dc8c' : '#fbf0c4', [p.x + s * .2, p.y - .2, .02], [0, 0, s * .75], [1, 1, .2]); } o.add(new T.OctahedronGeometry(.26), '#fbf0c4', [2.2, 5.95, 0], [0, 0, 0], [1, 1.5, .4]); o.sph(.11, .11, .11, '#e0567e', [2.2, 6, .1]); for (let k = 0; k < 4; k++) o.box(.045, 1, .012, k % 2 ? '#f1dc8c' : '#fff6d8', [2.05 + k * .1, 5.2, 0]); } G.penjor = [o.fin(), mat(.7, 0, ['1.', '.09'], 'penjor')];
  // Drapeau « umbul-umbul » (le tissu vit au vent)
  o = pieces(); o.cyl(.035, .05, 5.6, '#cdb37a', [0, 2.8, 0]); { const g = new T.PlaneGeometry(1, 1, 8, 22), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) + .5, v = p.getY(i) + .5; p.setXYZ(i, u * (.2 + .95 * Math.pow(1 - v, .8)), 1 + v * 4.55, 0); } g.computeVertexNormals(); o.add(g, '#e6503f'); } G.flag = [o.fin(), plie(new T.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: T.DoubleSide }), { key: 'drap', vdecl: 'varying vec3 vP;\n', fdecl: 'varying vec3 vP;\n', begin: `vP=vec3(position.xy,mod(instanceMatrix[3][2],3.));if(position.x>.06){float q=position.x;transformed.z+=q*.42*sin(position.y*2.2-uT*5.+q*3.);transformed.x*=.86+.1*sin(uT*3.+position.y);}`, color: `if(vP.x>.06){vec3 c=vP.z<1.?vec3(.85,.12,.1):vP.z<2.?vec3(.95,.62,.08):vec3(.08,.42,.4);float b=step(.86,fract(vP.y*1.1));diffuseColor.rgb=mix(c,vec3(1.,.93,.72),b);}`, sortie: 'outgoingLight+=diffuseColor.rgb*uSunC*.22;' })];

  // Scooter et pilote (vus de dos)
  const pilote = (c, planche, bras) => { const o = pieces();
    o.sph(.27, .27, .56, c.moto, [0, .62, .38]); o.sph(.2, .19, .4, c.moto2, [0, .5, .42]); o.box(.44, .05, .62, '#322833', [0, .3, -.18]); o.add(new T.CapsuleGeometry(.17, .5, 6, 14), '#3a2a35', [0, .86, .3], [PI / 2, 0, 0], [1.1, 1, .5]);
    o.add(new T.CylinderGeometry(.27, .22, .62, 18, 1, false, PI * .5, PI), c.moto, [0, .62, -.42], [.18, 0, 0], [1, 1, .55]); o.box(.03, .6, .03, '#e9dcc9', [0, .64, -.36], [.18, 0, 0]);
    o.tor(.2, .085, '#1f1a20', [0, .27, .62], [0, PI / 2, 0]); o.cyl(.12, .12, .1, '#b9b2b8', [0, .27, .62], [0, 0, PI / 2]); o.cyl(.05, .065, .5, '#cfc9cf', [.25, .3, .5], [PI / 2 - .1, 0, 0]); o.sph(.19, .08, .05, '#ff3a22', [0, .69, .91], [-.2, 0, 0], 2.4); for (const s of [-1, 1]) o.sph(.045, .045, .04, '#ffb14a', [s * .25, .68, .83], [0, 0, 0], .8); o.box(.26, .13, .02, '#f7f2ee', [0, .47, .93], [-.12, 0, 0]); o.box(.17, .04, .01, '#5a4b56', [0, .47, .945], [-.12, 0, 0]); o.tor(.17, .018, '#d9d3d8', [0, .84, .82], [1.2, 0, 0], PI);
    o.sph(.2, .15, .18, c.short, [0, .98, .22]); for (const s of [-1, 1]) { o.cap([s * .12, .97, .14], [s * .23, .88, -.24], .1, c.short); o.cap([s * .23, .86, -.26], [s * .2, .42, -.2], .066, c.peau); o.sph(.065, .05, .13, '#f1e7db', [s * .2, .36, -.26]); }
    o.cap([0, 1.1, .2], [0, 1.4, .08], .175, c.haut, [1.18, 1, .9]); o.cap([-.14, 1.46, .07], [.14, 1.46, .07], .09, c.haut); o.cyl(.06, .07, .14, c.peau, [0, 1.58, .05]);
    o.sph(.178, .178, .19, c.casque, [0, 1.76, .02]); o.tor(.178, .017, c.bande, [0, 1.73, .02], [PI / 2, 0, 0]); o.box(.035, .19, .012, c.bande, [0, 1.81, .196], [-.35, 0, 0]);
    if (planche) { const g = new T.SphereGeometry(1, 20, 24); o.add(g, '#fbf6ee', [-.44, 1.02, .34], [-.32, .1, .06], [.045, 1.02, .25]); o.add(new T.SphereGeometry(1, 12, 20), '#e0703f', [-.449, 1.02, .345], [-.32, .1, .06], [.046, 1.0, .045]); o.add(new T.ConeGeometry(.09, .2, 4), '#3f8f9a', [-.5, .28, .66], [1.9, 0, 1.2], [1, 1, .2]); }
    else { o.add(new T.BoxGeometry(.42, .34, .36), '#3f8f9a', [0, 1.02, .66]); }
    if (bras) { guidon(o, c, [0, 0, 0]); for (const s of [-1, 1]) { o.cap([s * .22, 1.44, .06], [s * .38, 1.2, -.12], .07, c.haut); o.cap([s * .38, 1.2, -.12], [s * .31, 1.09, -.42], .052, c.peau); } }
    return o; };
  const guidon = (o, c, d) => { const p = (x, y, z) => [x - d[0], y - d[1], z - d[2]]; o.cyl(.022, .022, .68, '#c9c3c9', p(0, 1.07, -.44), [0, 0, PI / 2]); o.sph(.17, .12, .13, c.moto, p(0, 1.05, -.5)); for (const s of [-1, 1]) { o.cyl(.034, .034, .13, '#241c22', p(s * .31, 1.07, -.44), [0, 0, PI / 2]); o.cap(p(s * .24, 1.08, -.46), p(s * .36, 1.3, -.48), .01, '#c9c3c9'); o.sph(.082, .062, .025, '#e8e2e6', p(s * .37, 1.34, -.48)); o.sph(.07, .052, .02, '#8fc3d8', p(s * .37, 1.34, -.462), [0, 0, 0], .25); } o.sph(.085, .085, .05, '#fff2c8', p(0, 1.03, -.62), [0, 0, 0], 2.4); o.tor(.2, .085, '#1f1a20', p(0, .27, -.72), [0, PI / 2, 0]); o.sph(.1, .14, .27, c.moto, p(0, .44, -.72)); return o; };
  G.moi = { moto: '#d2503c', moto2: '#f3e6d6', short: '#33689a', haut: '#fdf8f1', peau: '#c58a63', casque: '#d9a184', bande: '#4d2c46' };
  G.lui = { moto: '#2f9aa3', moto2: '#e8e0d4', short: '#584a5e', haut: '#f2b23c', peau: '#a56c4d', casque: '#f7f2ee', bande: '#c2543f' };
  G.pilote = pilote; G.guidon = guidon; G.bike = [pilote(G.lui, false, true).fin().rotateY(PI).scale(1.12, 1.12, 1.12), mat(.42)];
  // Animaux (de face)
  o = pieces(); { const a = '#c98a50', b = '#f0d3a8', n = '#231a22'; o.cap([0, .5, -.34], [0, .52, .22], .19, a, [1, 1, 1]); o.sph(.15, .16, .3, b, [0, .43, -.02]); for (const s of [-1, 1]) for (const z of [-.42, .24]) { o.cap([s * .11, .45, z], [s * .12, .09, z + .03], .052, a); o.sph(.062, .045, .085, b, [s * .12, .045, z + .06]); } o.cap([0, .58, .26], [0, .76, .4], .115, a); o.sph(.185, .175, .18, a, [0, .86, .44]); o.sph(.095, .08, .13, b, [0, .8, .59]); o.sph(.045, .035, .03, n, [0, .835, .715]); for (const s of [-1, 1]) { o.sph(.034, .042, .02, n, [s * .078, .9, .603]); o.sph(.011, .013, .008, '#fff', [s * .07, .915, .62]); o.cone(.075, .2, '#8a5632', [s * .125, 1.06, .4], [-.1, 0, -s * .25], 7); } o.sph(.045, .012, .06, '#e8768a', [0, .73, .66], [.5, 0, 0]); o.tor(.128, .022, '#d2392f', [0, .69, .345], [PI / 2 - .7, 0, 0]); } G.dog = [o.fin().scale(1.12, 1.12, 1.12), mat(.8)];
  o = pieces(); o.cap([0, 0, 0], [0, .3, -.16], .038, '#c98a50'); o.sph(.045, .07, .045, '#f0d3a8', [0, .33, -.175]); G.queue = [o.fin().scale(1.12, 1.12, 1.12), mat(.8)];
  o = pieces(); { const a = '#c4552f', b = '#e8934a'; o.sph(.2, .19, .27, a, [0, .37, 0]); o.sph(.15, .14, .16, b, [0, .43, .15]); o.cap([0, .46, .17], [0, .66, .24], .075, b); o.sph(.1, .1, .1, b, [0, .73, .25]); o.cone(.035, .12, '#f3b63c', [0, .72, .37], [PI / 2, 0, 0], 8); for (let k = 0; k < 4; k++) o.sph(.022, .055, .04, '#e0252a', [0, .84 - .012 * Math.abs(k - 1.2), .3 - k * .045]); o.sph(.026, .045, .022, '#e0252a', [0, .645, .335]); for (const s of [-1, 1]) { o.sph(.018, .02, .012, '#1f1720', [s * .07, .755, .32]); o.sph(.055, .13, .19, '#97401f', [s * .19, .38, -.03], [.2, 0, 0]); o.cap([s * .07, .2, 0], [s * .07, .03, .03], .014, '#eda33a'); for (const q of [-1, 0, 1]) o.cap([s * .07, .02, .03], [s * .07 + q * .04, .012, .11], .01, '#eda33a'); } for (let k = 0; k < 6; k++) o.sph(.022, .2, .055, ['#1f5b4d', '#7a2c24', '#2c7a66'][k % 3], [(k - 2.5) * .045, .6, -.3 - .02 * (k % 2)], [-.55 - .1 * (k % 3), 0, -(k - 2.5) * .12]); } G.hen = [o.fin().scale(1.15, 1.15, 1.15), mat(.7)];
  o = pieces(); { const a = '#8b7664', b = '#d8c3ab', f = '#e6b99c'; o.cap([0, .3, 0], [0, .58, .02], .2, a); o.sph(.145, .22, .1, b, [0, .43, .14]); o.sph(.215, .205, .19, a, [0, .93, .04]); for (const s of [-1, 1]) { o.sph(.105, .095, .06, f, [s * .068, .965, .185]); o.sph(.07, .085, .03, f, [s * .215, .95, .04]); o.sph(.03, .037, .016, '#231a22', [s * .068, .965, .242]); o.sph(.01, .011, .006, '#fff', [s * .06, .98, .257]); o.cap([s * .19, .66, .04], [s * .32, .42, .16], .06, a); o.cap([s * .32, .42, .16], [s * .24, .22, .28], .05, a); o.sph(.055, .05, .06, f, [s * .24, .19, .31]); o.cap([s * .15, .22, .04], [s * .27, .3, .22], .08, a); o.sph(.065, .04, .12, f, [s * .22, .05, .26]); o.cap([s * .27, .28, .22], [s * .22, .08, .2], .05, a); } o.sph(.115, .085, .085, f, [0, .855, .2]); o.sph(.05, .018, .012, '#7c4a3c', [0, .845, .283]); o.cone(.07, .17, '#5f4d40', [0, 1.17, .02], [0, 0, 0], 7); o.add(new T.TorusGeometry(.33, .032, 7, 18, PI * 1.15), a, [.27, .42, -.12], [0, 0, -.6]); } G.monkey = [o.fin().scale(1.05, 1.05, 1.05), mat(.85)];
  o = pieces(); for (let k = 0; k < 4; k++) o.add(new T.ConeGeometry(.2, .52, 3), k % 2 ? '#8fbf4d' : '#a9d162', [.2 * Math.cos(k * PI / 2 + .785), .04, .2 * Math.sin(k * PI / 2 + .785)], [PI / 2, 0, -k * PI / 2 + .785], [1, 1, .16]); o.box(.56, .07, .56, '#7cae42', [0, .06, 0]); o.box(.48, .03, .48, '#cde58a', [0, .1, 0]); for (let k = 0; k < 17; k++) { const a = k * 2.399, r = .055 * Math.sqrt(k); o.add(new T.DodecahedronGeometry(.062), ['#fff8ee', '#ffc933', '#ee4a83', '#7a78dc', '#ff7a3d'][k % 5], [r * Math.cos(a), .15, r * Math.sin(a)], [k, k, 0], [1, .7, 1]); } o.cap([.12, .14, 0], [.24, .52, .03], .009, '#a5572f'); o.sph(.018, .018, .018, '#ff7a33', [.245, .54, .03], [0, 0, 0], 3); G.canang = [o.fin().scale(1.25, 1.25, 1.25), mat(.7)];
  o = pieces(); o.sph(.25, .27, .25, '#5fae3a', [0, .3, 0]); o.cyl(.165, .19, .05, '#fffaf0', [0, .53, 0], [0, 0, 0], .15, 20); o.cyl(.13, .13, .02, '#dff1f4', [0, .55, 0], [0, 0, 0], .3, 20); o.cyl(.014, .014, .36, '#ff5b8f', [.05, .7, 0], [0, 0, -.35], .2, 8); o.add(new T.ConeGeometry(.17, .09, 10), '#ffb02e', [-.1, .7, 0], [0, 0, .5], 1, .2); G.nut = [o.fin().scale(1.15, 1.15, 1.15), mat(.35)];
  // Ce que le pilote ramasse : clé, serviettes, bouquet
  o = pieces(); o.tor(.15, .042, '#e8b23e', [0, .78, 0]); o.cyl(.036, .036, .44, '#e8b23e', [0, .42, 0]); o.box(.13, .05, .045, '#e8b23e', [.08, .28, 0]); o.box(.1, .05, .045, '#e8b23e', [.07, .37, 0]); o.sph(.06, .06, .05, '#fff2c0', [0, .63, 0]); o.cap([-.12, .74, .03], [-.24, .52, .08], .012, '#c9503c'); o.box(.17, .25, .035, '#c9503c', [-.28, .38, .09], [0, .2, -.25]); o.cyl(.03, .03, .04, '#fbf0dc', [-.27, .44, .11], [PI / 2, 0, 0]); G.cle = [o.fin().scale(1.35, 1.35, 1.35), mat(.25, .25)];
  o = pieces(); for (let k = 0; k < 3; k++) { const y = .17 + k * .155, c = ['#fdfaf3', '#e9b7a2', '#fdfaf3'][k]; o.box(.56 - k * .03, .055, .4, c, [0, y - .04, 0]); o.box(.56 - k * .03, .055, .4, c, [0, y + .03, 0]); for (const q of [-.04, .03]) o.cyl(.0285, .0285, .56 - k * .03, c, [0, y + q, .2], [0, 0, PI / 2]); o.box(.575 - k * .03, .118, .05, '#b8925a', [0, y - .005, -.06], [0, 0, 0]); } for (let k = 0; k < 5; k++) o.sph(.075, .022, .045, '#fffdf4', [.075 * Math.cos(k * 1.257), .6, .075 * Math.sin(k * 1.257)], [0, -k * 1.257, .25]); o.sph(.035, .025, .035, '#ffc933', [0, .61, 0]); G.serv = [o.fin().scale(1.25, 1.25, 1.25), mat(.85)];
  o = pieces(); o.add(new T.CylinderGeometry(.15, .05, .42, 14, 1), '#f1dfc2', [0, .26, 0]); o.tor(.085, .02, '#c9503c', [0, .27, 0], [PI / 2, 0, 0]); for (let k = 0; k < 13; k++) { const a = k * 2.4, q = .058 * Math.sqrt(k), y = .6 - q * .55; o.add(new T.IcosahedronGeometry(.078, 1), ['#ee4a83', '#ffc933', '#fff8ee', '#ff7a3d', '#d43a7e'][k % 5], [q * Math.cos(a), y, q * Math.sin(a)], [k, k, 0], [1, .8, 1]); if (k % 2) o.sph(.05, .11, .02, '#4b9247', [q * 1.25 * Math.cos(a), y - .08, q * 1.25 * Math.sin(a)], [0, a, .5]); } G.fleur = [o.fin().scale(1.45, 1.45, 1.45), mat(.7)];
  // Dos d'âne « polisi tidur » : toute la largeur de la route
  o = pieces(); for (let k = 0; k < 14; k++) { const g = new T.CylinderGeometry(.3, .3, 4.9 / 14, 12, 1, false, -PI / 2, PI); g.rotateZ(PI / 2); g.rotateX(0); g.scale(1, .42, 1); o.add(g, k % 2 ? '#2a2630' : '#f4c02f', [-2.45 + 4.9 / 14 * (k + .5), 0, 0]); } G.dos = [o.fin(), mat(.7)];
  // Nid-de-poule : anneau de terre et eau qui reflète le ciel
  { const g = new T.CircleGeometry(1, 30, 0); const p = g.attributes.position; for (let i = 1; i < p.count; i++) { const a = Math.atan2(p.getY(i), p.getX(i)), r = .8 + .13 * Math.sin(a * 3 + 1) + .09 * Math.sin(a * 5); p.setXY(i, Math.cos(a) * r * .72, Math.sin(a) * r * .5); } g.rotateX(-PI / 2); g.translate(0, .02, 0); G.hole = [g, plie(new T.MeshStandardMaterial({ roughness: 1, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), { key: 'trou', vdecl: 'varying vec3 vP;\n', fdecl: 'varying vec3 vP;\n', begin: 'vP=position;', color: `float r=length(vP.xz/vec2(.72,.5));diffuseColor.rgb=mix(vec3(.035,.026,.03),vec3(.3,.24,.2),smoothstep(.62,.78,r));`, sortie: `float eau=1.-smoothstep(.52,.6,r+.03*sin(vP.x*14.));vec3 rf=mix(uTop,uHor,.35+.3*sin(vP.x*9.+uT*2.));outgoingLight=mix(outgoingLight,rf*.8+uSunC*.5*smoothstep(.93,1.,sin(vP.x*7.+vP.z*12.+uT*3.)),eau);` })]; }
}

// ---------- Objets sculptés dans Blender (objets.py) ----------
const GENS = { ibu: 0, bapak: [.165, 1.25], petani: 0, anak: [.125, .95], warga: 0, penjual: 0 }, TEINTES = { ibu: ['#fbf6ee', '#f0c64a', '#eaa7b8', '#9fcabb', '#fbf6ee'], moto: ['#c8402f', '#2f8f98', '#f1ece4', '#30363d', '#dfa23a'], x: ['#f4efe8', '#4a8a94', '#cf7352', '#6b80ad', '#dcaa4c', '#8b9c66', '#f4efe8'] };
const FEU = { sanse: ['.3', '.02'], helico: ['.2', '.12'], feuil: ['.2', '.12'],  palm: ['1.5', '.075'], arbre: ['2.', '.05'], frangi: ['1.', '.06'], banane: ['.8', '.14'], bush: ['.2', '.13'], penjor: ['1.', '.09'] }, ECH = { cle: 1.35, serv: 1.25, fleur: 1.4, dog: 1.15, queue: 1.15, hen: 1.2, monkey: 1.3, nut: 1.1, canang: 1.25 };
const NFB = T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0');
function matObj(k) {
  const f = FEU[k], m = plie(new T.MeshStandardMaterial({ vertexColors: true, side: f || k in GENS || ['gerobak', 'moto', 'bike', 'nut', 'canang', 'monkey'].includes(k) || k === 'shrine' || k === 'hen' || k === 'fleur' || k === 'serv' || k === 'dog' ? T.DoubleSide : T.FrontSide, metalness: k === 'cle' ? .5 : 0 }), { key: 'obj' + (f || k in GENS ? k : k === 'cle' ? 'm' : k === 'moto' ? 't' : ''), vdecl: 'attribute vec4 mt;varying vec4 vM;\n', fdecl: CIELF + 'varying vec4 vM;\n', begin: 'vM=mt;' + (k in GENS || k === 'moto' ? `if(mt.w<.5)vColor.rgb=color.rgb;` + (GENS[k] ? `if((mt.w>.2&&mt.w<.5)||mt.w>.9){float an=.2*sin(uT*6.5);vec2 pv=vec2(${GENS[k].map(x => x.toFixed(3))}),q=transformed.xy-pv;float ks=smoothstep(0.,.12,length(q));transformed.xy=mix(transformed.xy,pv+mat2(cos(an),sin(an),-sin(an),cos(an))*q,ks);}` : '') + (k === 'moto' ? '' : 'transformed.x+=.014*sin(uT*1.6)*position.y;') : '') + (f ? VENT.replace('VH', f[0]).replace('VK', f[1]) : ''),
    sortie: `{vec3 vv=normalize(vViewPosition);float nd=abs(dot(normal,vv));${f ? `vec3 sl=normalize((viewMatrix*vec4(uSun,0.)).xyz);float tr=pow(max(0.,dot(-vv,sl)*.5+.5),3.);outgoingLight+=diffuseColor.rgb*vec3(1.,1.05,.55)*uSunC*(.10+.5*tr)*(1.-.7*uNuit);` : `outgoingLight+=mix(uHor,uSunC,.5)*pow(1.-nd,3.)*.16*(1.-.6*uNuit);`}if(vM.y>.2){vec3 rf=reflect(-vv,normal);outgoingLight+=diffuseColor.rgb*mix(uHor,uTop,clamp(rf.y,0.,1.))*vM.y*.8;}outgoingLight+=diffuseColor.rgb*vM.z*(.5+3.*uNuit);}` });
  const ob = m.onBeforeCompile; m.onBeforeCompile = q => { ob(q); q.fragmentShader = q.fragmentShader.replace('#include <normal_fragment_begin>', NFB).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=max(.08,vM.x);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vM.y*.6;'); }; return m;
}
function depuisBlender(o, e = 1) {
  const b = Uint8Array.from(atob(o.d), c => c.charCodeAt(0)).buffer, n = o.n, p = new Uint16Array(b, 0, n * 4), P = new Float32Array(n * 3), c8 = new Uint8Array(b, n * 12, n * 4), c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const ao = c8[i * 4 + 3] / 255; for (let k = 0; k < 3; k++) { P[i * 3 + k] = (o.mn[k] + p[i * 4 + k] / 65535 * (o.mx[k] - o.mn[k])) * e; const v = c8[i * 4 + k] / 255; c[i * 3 + k] = (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4) * ao; } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(new Int8Array(b, n * 8, n * 4), 4, true)); g.setAttribute('color', new T.BufferAttribute(c, 3)); g.setAttribute('mt', new T.BufferAttribute(new Uint8Array(b, n * 16, n * 4), 4, true)); g.setIndex(new T.BufferAttribute(o.u32 ? new Uint32Array(b, n * 20, o.i) : new Uint16Array(b, n * 20, o.i), 1)); return g;
}
const objets = () => { for (const k in OBJ) G[k] = [depuisBlender(OBJ[k], ECH[k] || 1), matObj(k.replace('2', ''))]; };

// ---------- Matières du monde ----------
const BRUIT = `float h2(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return ns(p)*.5+ns(p*2.1+3.7)*.27+ns(p*4.3+1.1)*.15+ns(p*8.7)*.08;}`;
const CIELF = `vec3 refl(float e){return mix(uHor,uTop,pow(clamp(e,0.,1.),.6));}`;

let charge, chutes = [], R, S, cam, ciel, sol, route, champ, mer, lumS, lumH, lumF, inst = {}, moi, bras = [], gdn, tissu, ecl, pts, pluie, villa, ombreOk = true, prev = {}, cadence = [], dpr = 2, W = 0, H = 0, secousse = 0, horloge = 0, part = [], eclats = [], phare;
const m4 = new T.Matrix4(), q0 = new T.Quaternion(), e0 = new T.Euler(), c0 = new T.Color();

function construit(canvas) {
  R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.02; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
  S = new T.Scene(); S.fog = new T.Fog('#fca', 45, 185); cam = new T.PerspectiveCamera(62, .5, .1, 900);
  modeles(); objets();
  lumS = new T.DirectionalLight('#fff', 3); lumS.castShadow = true; lumS.shadow.mapSize.set(2048, 2048); Object.assign(lumS.shadow.camera, { left: -26, right: 26, top: 26, bottom: -22, near: 1, far: 120 }); lumS.shadow.bias = -.0012; lumS.shadow.normalBias = .04; S.add(lumS, lumS.target);
  lumH = new T.HemisphereLight('#fff', '#874', 1.5); lumF = new T.DirectionalLight('#fff', 1); S.add(lumH, lumF, lumF.target);

  // Ciel : dégradé, soleil, nuages, volcan et crêtes
  ciel = new T.Mesh(new T.SphereGeometry(500, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, depthTest: false, uniforms: U, vertexShader: `varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}`, fragmentShader: DECL + BRUIT + CIELF + `varying vec3 d;
  void main(){vec3 v=normalize(d);float e=v.y+.095,az=atan(v.x,-v.z)-uBend.x*55.;if(uVr>.5)az=mod(az+uCap+4.36,6.2832)-4.36;
   vec3 c=refl(e*2.1);float s=max(dot(v,uSun),0.);
   float n=0.,l=0.,m=smoothstep(.0,.13,e);if(e>0.){vec2 p=v.xz/(v.y+.27)*1.25+vec2(uT*.012,0.);n=fbm(p);l=fbm(p+uSun.xz*vec2(.16,.2));}
   float k=smoothstep(.5-.25*uPluie,.76-.25*uPluie,n)*m;vec3 nu=mix(mix(uTop,uHor,.5)*.8,uSunC*1.1+uHor*.25,clamp((n-l)*3.2+.42+.4*pow(s,12.),0.,1.));nu=mix(nu,vec3(.2,.22,.29)*(1.-.6*uNuit),uPluie*.8);c=mix(c,nu,k*.9);
   c+=uSunC*(pow(s,900.)*9.+smoothstep(.9991,.99925,s)*3.+pow(s,90.)*.42+pow(s,9.)*.1)*(1.-.85*uPluie)*(1.-.5*k);
   c+=uFlash*vec3(.75,.8,1.)*(.4+n);
   vec2 gg=vec2(az,e)*95.,g=floor(gg);float hz=h2(g+7.);vec2 of=.3+.4*vec2(h2(g+1.),h2(g+3.));float st=step(.955,hz)*smoothstep(.13+.1*h2(g+5.),0.,length(gg-g-of));c+=st*1.5*uNuit*smoothstep(.12,.4,e)*(1.-k)*(.55+.45*sin(uT*2.+g.x*3.));
   float a=abs(az+(uVr>.5?-.62:.13)),vol=.205/(1.+pow(a*6.2,1.45));vol=min(vol,.168+.006*sin(az*90.))+.004*ns(vec2(az*60.,1.));
   float r1=.05+.028*ns(vec2(az*7.+9.,2.))+.012*ns(vec2(az*28.,4.)),r2=.024+.022*ns(vec2(az*13.+2.,8.))+.006*ns(vec2(az*70.,5.));
   vec3 br=mix(uHor,uTop,.45);float px=.0018;
   vec3 cv=mix(uHor*.95,mix(uTop,uHor,.3)*.6,smoothstep(0.,.17,e));cv*=1.-.13*ns(vec2(az*55.+e*30.,e*12.));c=mix(c,cv,smoothstep(px,-px,e-vol));
   float me=0.;if(uB.y>.5){me=uVr>.5?smoothstep(1.35,1.1,abs(az+1.6)):smoothstep(-.1,.02,az);r1=mix(r1,-.1,me);r2=mix(r2,-.1,me);}
   c=mix(c,mix(uHor*.92,mix(uTop,vec3(.14,.32,.2),.68)*.7,smoothstep(0.,.07,e)),smoothstep(px,-px,e-r1));
   c=mix(c,mix(uHor*.9,vec3(.09,.24,.12)*(1.-.6*uNuit)+uHor*.14,smoothstep(0.,.045,e)),smoothstep(px,-px,e-r2));
   if(me>0.){vec3 ea=mix(vec3(.02,.3,.42),uHor,.35)*(1.-.5*uNuit);float hx=uVr>.5?.03:.052;ea+=uSunC*smoothstep(.1,0.,abs(uVr>.5?mod(az-uCap-atan(uSun.x,-uSun.z)+3.1416,6.2832)-3.1416:az-uSun.x)*(1.+3.*max(0.,e)))*(.35+.65*ns(vec2(az*160.,e*900.+uT*1.5)))*.9*(1.-uPluie);ea=mix(uHor,ea,smoothstep(-.01,.045,e)*.9);c=mix(c,ea,smoothstep(.0012,-.0012,e-hx)*me);}
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }` })); ciel.renderOrder = -10; ciel.frustumCulled = false; S.add(ciel);

  // Sol : terrasses de riz inondées, herbe sèche ou jungle
  { const nx = 150, nz = 70, g = new T.PlaneGeometry(1, 1, nx, nz), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) * 2, v = p.getY(i) + .5; p.setXYZ(i, Math.sign(u) * (Math.abs(u) * 14 + Math.pow(Math.abs(u), 3) * 46), 0, 12 - Math.pow(v, 1.5) * 205); } for (let i = 0; i < p.count; i++) g.attributes.normal.setXYZ(i, 0, 1, 0);
    sol = new T.Mesh(g, plie(new T.MeshStandardMaterial({ roughness: .95 }), { key: 'sol', vdecl: RELIEF + 'varying vec3 vW;\n', fdecl: RELIEF + BRUIT + CIELF + 'varying vec3 vW;\n',
      normal: `vec2 pw=vec2(position.x,(modelMatrix*vec4(position,1.)).z);float h0=HH(pw);{float hx=HH(pw+vec2(.12,0.)),hz=HH(pw+vec2(0.,.5));objectNormal=normalize(vec3(h0-hx,.12,(h0-hz)*.24));}`,
      begin: `transformed.y=h0;vW=vec3(pw.x,h0,pw.y);`,
      color: `float a=ea(vW.xz),gr=ns(vW.xz*3.)*.6+ns(vW.xz*11.)*.4;vec3 co=mix(uA,uB2,gr);co*=.86+.28*ns(vW.xz*.35);
       float k=fract(kt(vW.xz)),pl=0.;if(uB.x>.5&&a>.5){pl=smoothstep(.03,.07,k)*(1.-smoothstep(.72,.78,k));co=mix(mix(uA,vec3(.24,.17,.09),.35),co,smoothstep(.8,.95,k)*.6);}
       if(uB.y>.5&&vW.y<-.35)co=mix(vec3(.72,.64,.5),vec3(.45,.4,.35),ns(vec2(vW.x*.7+vW.z,vW.y)*1.7));
       co=mix(vec3(.64,.5,.35)*(.8+.4*gr),co,smoothstep(.05,.75,a+.5*(gr-.5)));diffuseColor.rgb=co;`,
      sortie: `if(pl>0.){vec3 vd=normalize(vViewPosition);float fr=pow(1.-clamp(vd.y+.05,0.,1.),2.);float rp=ns(vW.xz*vec2(3.,1.3)+vec2(uT*.35,uT*.2))-.5;vec3 rc=mix(mix(refl(.75+rp*.35),vec3(.3,.62,.72)*(1.-.8*uNuit),.5),uHor,fr*.4);float gl=pow(max(0.,1.-abs(vW.x-cameraPosition.x-(cameraPosition.z-vW.z)*uSun.x*1.05+rp*2.5)/(1.6+(cameraPosition.z-vW.z)*.05)),2.);outgoingLight=mix(outgoingLight,rc*.82+uSunC*gl*.7,pl*.86);}` })); sol.receiveShadow = true; sol.frustumCulled = false; S.add(sol); }

  // Route
  { const g = new T.PlaneGeometry(ROAD * 2, 1, 6, 70), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i), 0, 11 - Math.pow(p.getY(i) + .5, 1.5) * 200); for (let i = 0; i < p.count; i++) g.attributes.normal.setXYZ(i, 0, 1, 0);
    route = new T.Mesh(g, plie(new T.MeshStandardMaterial({ roughness: .62 }), { key: 'route', vdecl: 'varying vec3 vW;\n', fdecl: BRUIT + CIELF + 'varying vec3 vW;\n', begin: 'transformed.y=.012;vW=(modelMatrix*vec4(position,1.)).xyz;',
      color: `float dz=-vW.z,fw=fwidth(vW.x)*1.2+.004,fz=fwidth(dz)+.02;if(dz>uFin+9.)discard;float n1=ns(vW.xz*vec2(1.1,.5)),n2=ns(vW.xz*22.);vec3 co=vec3(.118,.108,.128)*(.78+.5*n1)*(.86+.28*n2);co=mix(co,vec3(.07,.062,.078),smoothstep(.62,.64,ns(vec2(vW.x*.9+4.,dz*.12)))*.55);co*=1.-.18*smoothstep(.35,0.,abs(abs(vW.x)-1.5));
      #define BA(x0,w) (1.-smoothstep(w-fw,w+fw,abs(vW.x-(x0))))
      float us=.62+.38*smoothstep(.25,.5,ns(vW.xz*7.));float bd=max(BA(-2.26,.05),BA(2.26,.05));float ti=smoothstep(.5-fz*.2,.5+fz*.2,abs(fract(dz/7.)-.5)*2.);co=mix(co,vec3(.86,.82,.76),bd*us*.9);co=mix(co,vec3(.86,.82,.76),BA(-.75,.045)*ti*us*.85);co=mix(co,vec3(.95,.62,.14),BA(.75,.055)*ti*us*.95);
      co=mix(co,vec3(.5,.4,.29),smoothstep(.12,-.02,2.45-abs(vW.x)+.12*(n1-.5)));diffuseColor.rgb=co*(1.-.35*uPluie);`,
      sortie: `float lo=clamp((cameraPosition.z-vW.z)/60.,0.,1.),gl=pow(max(0.,1.-abs(vW.x-cameraPosition.x-(cameraPosition.z-vW.z)*uSun.x)/(1.5+2.5*lo)),2.);outgoingLight+=uSunC*gl*lo*(.2+.25*n2)*(1.-uPluie);float fl=smoothstep(.45,.62,ns(vW.xz*vec2(.9,.4)+5.))*uPluie;outgoingLight=mix(outgoingLight,refl(.35+.3*n1)*.55,fl*.75);
      float ph=smoothstep(2.3,0.,abs(vW.x-uPhare.x)/(.35+.07*uPhare.y*0.+.1*max(0.,-(vW.z-uPhare.y))))*smoothstep(0.,-3.,vW.z-uPhare.y)*smoothstep(-26.,-5.,vW.z-uPhare.y);outgoingLight+=diffuseColor.rgb*vec3(1.,.8,.5)*ph*(uNuit*4.6+uPluie*2.2);` })); const obc = route.material.onBeforeCompile; route.material.onBeforeCompile = s => { obc(s); s.fragmentShader = 'uniform vec2 uPhare;\n' + s.fragmentShader; }; route.receiveShadow = true; route.frustumCulled = false; S.add(route); }

  // Riz et herbes : un modèle, des milliers de copies, bougées par le vent
  { const pos = [], hh = []; for (let b = 0; b < 6; b++) { const a = b * 1.05 + .3, dx = Math.cos(a), dz = Math.sin(a), w = .028, r = .07 + .05 * (b % 3), hg = .75 + .25 * hash(b), px = -dz * w, pz = dx * w; const P = (u, s) => [dx * r + dx * .34 * u * u + px * s * (1 - u * .9), hg * u * (1 - .12 * u), dz * r + dz * .34 * u * u + pz * s * (1 - u * .9)]; for (let i = 0; i < 3; i++) { const u = i / 3, v = (i + 1) / 3, q = [P(u, -1), P(u, 1), P(v, -1), P(v, 1)]; for (const j of i < 2 ? [0, 1, 2, 1, 3, 2] : [0, 1, 2]) { pos.push(...q[j]); } } }
    const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); const N = 6500, a = new Float32Array(N * 4); for (let i = 0; i < N; i++) { const s = hash(i, 9) < .5 ? -1 : 1, u = hash(i, 1); a.set([s * (3.05 + Math.pow(u, 1.5) * 27), hash(i, 2) * 120, hash(i, 3) * 6.28, .7 + .6 * hash(i, 4)], i * 4); } g.setAttribute('ia', new T.InstancedBufferAttribute(a, 4)); g.instanceCount = N;
    champ = new T.Mesh(g, new T.ShaderMaterial({ side: T.DoubleSide, uniforms: U, vertexShader: DECL + RELIEF + `attribute vec4 ia;varying float vy,vz,vr;void main(){float z=ia.y+120.*ceil((uDist-9.-ia.y)/120.);vec3 w=vec3(ia.x,0.,-z);float h=HH(w.xz),a=ea(w.xz);float sc=ia.w*uHh;if(uB.x<.5)sc*=.55+.75*fract(ia.z*7.);if(uB.x>.5){float k=fract(kt(w.xz));sc*=a<.6?.42:1.;if(a>.6&&(k<.05||k>.78))sc*=.45;}else if(a<.7)sc*=.5;if(h<-.25||z>uFin+6.)sc=0.;
      float c=cos(ia.z),s=sin(ia.z);vec3 p=vec3(position.x*c-position.z*s,position.y,position.x*s+position.z*c)*vec3(1.25,1.,1.25)*sc;float vt=sin(uT*1.9+w.x*.35-w.z*.22)+.5*sin(uT*4.3+w.x+w.z);p.x+=position.y*position.y*.16*vt*sc;vy=position.y;vr=fract(ia.z*3.7);vec4 mvPosition=viewMatrix*vec4(w+p+vec3(0.,h,0.),1.);vz=-mvPosition.z;${PLI}gl_Position=projectionMatrix*mvPosition;}`,
      fragmentShader: DECL + `varying float vy,vz,vr;void main(){vec3 c=mix(uH1*.42,mix(uH1,uH2,.35+.65*vr),smoothstep(0.,.9,vy));c=c*(uTop*.55+uHor*.45)*1.15+c*uSunC*(.25+.95*vy*vy);c*=1.-.45*uPluie;c=mix(c,uHor,smoothstep(uFog.x,uFog.y,vz));gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })); champ.frustumCulled = false; S.add(champ); }

  // Mer : vraies vagues, eau plus foncée au large, écume contre la falaise
  { const g = new T.PlaneGeometry(1, 1, 90, 110), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) + .5, v = p.getY(i) + .5; p.setXYZ(i, 5 + Math.pow(u, 1.7) * 260, 0, 14 - Math.pow(v, 1.7) * 250); }
    mer = new T.Mesh(g, new T.ShaderMaterial({ uniforms: U, vertexShader: DECL + `varying vec3 w,nn;varying float vz,cr;void on(vec2 d,float l,float am,float sp,inout vec3 p,inout vec3 n,vec2 o){float k=6.2832/l,f=k*dot(d,o)-uT*sp,c=cos(f),s=sin(f);p+=vec3(d.x*am*c,am*s,d.y*am*c);n-=vec3(d.x*k*am*c,0.,d.y*k*am*c);}
      void main(){vec3 o=(modelMatrix*vec4(position,1.)).xyz,p=o;vec3 n=vec3(0.,1.,0.);on(normalize(vec2(-1.,.35)),17.,.6,1.25,p,n,o.xz);on(normalize(vec2(-.7,-.6)),9.,.26,1.7,p,n,o.xz);on(normalize(vec2(-.9,.1)),4.6,.1,2.4,p,n,o.xz);cr=p.y-o.y;w=p;nn=n;vec4 mvPosition=viewMatrix*vec4(p,1.);vz=-mvPosition.z;${PLI}gl_Position=projectionMatrix*mvPosition;}`,
      fragmentShader: DECL + RELIEF + BRUIT + CIELF + `varying vec3 w,nn;varying float vz,cr;void main(){vec3 n=normalize(nn+vec3(ns(w.xz*1.7+uT*.8)-.5,0.,ns(w.xz*1.9-uT*.7)-.5)*.55),v=normalize(cameraPosition-w);float bo=ea(w.xz)-(3.2+.7*sin(w.z*.06));vec3 c=mix(vec3(.05,.62,.6),vec3(.015,.2,.36),smoothstep(0.,38.,bo));c*=mix(vec3(1.),uHor,.45)*(1.-.72*uNuit);float fr=.04+.96*pow(1.-max(dot(n,v),0.),4.);vec3 rf=reflect(-v,n);c=mix(c,refl(abs(rf.y)*1.3),fr*.75);c+=uSunC*pow(max(dot(rf,uSun),0.),70.)*2.2*(1.-uPluie);
      float mo=ns(w.xz*1.3+uT*.3)*.6+ns(w.xz*3.7-uT*.4)*.4;float ec=smoothstep(.5,.7,mo+.35*smoothstep(7.,0.,bo+1.6*sin(uT*.9+w.z*.12)))*smoothstep(8.,1.,bo)+smoothstep(.45,.8,cr)*smoothstep(.45,.65,mo);c=mix(c,mix(vec3(1.),uHor,.4)*(1.-.6*uNuit),clamp(ec,0.,1.)*.92);c=mix(c,uHor,smoothstep(uFog.x+15.,uFog.y+40.,vz));gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })); mer.position.y = -2.7; mer.frustumCulled = false; S.add(mer); }

  // Objets répétés
  const nb = { ibu2: 10, bapak2: 10, petani2: 12, anak2: 10, warga2: 12, penjual2: 5, moto2: 16, dog2: 14, hen2: 14, ibu: 10, bapak: 10, petani: 10, anak: 10, warga: 12, penjual: 5, gerobak: 5, moto: 16, sanse: 14, helico: 22, feuil: 18, frangi: 26, frangi2: 40, banane: 30, banane2: 40, palm: 44, arbre: 44, bush: 34, palm2: 60, arbre2: 70, bush2: 40, hut: 10, shrine: 14, penjor: 14, flag: 14, dog: 14, queue: 14, hen: 14, monkey: 14, hole: 14, canang: 14, bike: 8, nut: 40, cle: 8, serv: 24, fleur: 24, dos: 8 };
  for (const k in nb) { const m = new T.InstancedMesh(G[k][0], G[k][1], nb[k]); m.count = 0; m.frustumCulled = false; m.castShadow = k !== 'hole' && !k.endsWith('2'); m.receiveShadow = !['palm', 'arbre', 'bush', 'penjor', 'flag', 'frangi', 'banane'].includes(k); m.instanceMatrix.setUsage(T.DynamicDrawUsage); inst[k] = m; if (k.replace('2', '') in GENS || k.startsWith('moto')) m.setColorAt(0, C('#fff')); S.add(m); }

  // Pilote
  moi = new T.Group();
  { const M = (key, begin, ombre) => { const m = plie(new T.MeshStandardMaterial({ vertexColors: true }), { key: 'pilote' + key, vdecl: 'attribute vec4 mt;varying vec4 vM;\nuniform float uVit;\n', fdecl: CIELF + 'varying vec4 vM;\n', begin: 'vM=mt;' + begin, color: 'diffuseColor.rgb*=vM.w*vM.w*.35+vM.w*.65;',
      sortie: `{vec3 vv=normalize(vViewPosition),rf=reflect(-vv,normal);float nd=max(0.,dot(normal,vv)),br=pow(1.-vM.x,2.),fre=.04+.96*pow(1.-nd,5.);vec3 ci=mix(refl(max(0.,rf.y))*1.15,vec3(.16,.13,.14),smoothstep(.02,-.35,rf.y));ci+=uSunC*smoothstep(.9,1.,rf.y*.4+.75*abs(rf.x))*.5;outgoingLight+=ci*br*(fre*1.1+vM.y*.85*(diffuseColor.rgb+.1))*(.35+.65*vM.w);outgoingLight+=mix(uHor,uSunC,.5)*pow(1.-nd,3.2)*${key === 'c' ? '.5' : '.26'}*vM.w*(1.-.6*uNuit);outgoingLight+=diffuseColor.rgb*vM.z*(.5+3.*uNuit+1.5*uFrein);}` });
      const ob = m.onBeforeCompile; m.onBeforeCompile = q => { ob(q); q.fragmentShader = 'uniform float uFrein;\n' + q.fragmentShader.replace('#include <roughnessmap_fragment>', 'float roughnessFactor=max(.08,vM.x);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vM.y*.55;'); }; return m; };
    const lit = o => { const b = Uint8Array.from(atob(o.d), c => c.charCodeAt(0)).buffer, n = o.n, p = new Uint16Array(b, 0, n * 4), P = new Float32Array(n * 3), c8 = new Uint8Array(b, n * 12, n * 4), c = new Float32Array(n * 3), q8 = new Uint8Array(b, n * 16, n * 4), mt = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { P[i * 3 + k] = o.mn[k] + p[i * 4 + k] / 65535 * (o.mx[k] - o.mn[k]); const v = c8[i * 4 + k] / 255; c[i * 3 + k] = v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; mt[i * 4 + k] = q8[i * 4 + k]; } mt[i * 4 + 3] = c8[i * 4 + 3]; }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(new Int8Array(b, n * 8, n * 4), 4, true)); g.setAttribute('color', new T.BufferAttribute(c, 3)); g.setAttribute('mt', new T.BufferAttribute(mt, 4, true)); g.setIndex(new T.BufferAttribute(o.u32 ? new Uint32Array(b, n * 20, o.i) : new Uint16Array(b, n * 20, o.i), 1)); return g; };
    const co = new T.Mesh(lit(PILOTE.corps), M('b', '')); co.castShadow = true; moi.add(co);
    gdn = new T.Group(); { const g = lit(PILOTE.avant); g.translate(0, 0, .6); const a = new T.Mesh(g, M('a', '')); a.castShadow = true; gdn.add(a); gdn.position.set(0, 0, -.6); } moi.add(gdn);
    const ch = new T.Mesh(lit(PILOTE.cheveux), M('c', '{float h=clamp((position.z+.02)/.4,0.,1.);h*=h;float w=uT*(5.+9.*uVit)+position.x*9.;transformed.y+=h*(.035*sin(w)+.02*sin(w*1.7+position.x*20.)-.1*(1.-uVit)+.03);transformed.x+=h*.04*sin(w*.8+position.y*8.);transformed.z-=h*.12*(1.-uVit);}')); ch.material.side = T.DoubleSide; ch.frustumCulled = false; moi.add(ch);
    // Logo Unaya : plaque émaillée sur la caisse et symbole dans le dos
    { const c = document.createElement('canvas'); c.width = 512; c.height = 512; const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const de = () => { const x = c.getContext('2d'); x.clearRect(0, 0, 512, 512); x.fillStyle = '#4a2b40'; x.beginPath(); x.roundRect(4, 4, 504, 264, 40); x.fill(); x.strokeStyle = '#d9ae92'; x.lineWidth = 9; x.stroke(); symbole(x, 108, 138, 176, '#e6bd94'); x.fillStyle = '#fbf3ea'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.letterSpacing = '7px'; x.font = '600 106px "Cormorant Garamond",Georgia,serif'; x.fillText('UNAYA', 190, 144, 306); symbole(x, 128, 396, 200, '#f3cfae'); t.needsUpdate = true; }; de(); document.fonts && document.fonts.load('600 90px "Cormorant Garamond"').then(de).catch(() => 0);
      const uv = (g, a, b, c2, d) => { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (a + u.getX(i) * c2) / 512, 1 - (b + (1 - u.getY(i)) * d) / 512); return g; }, m = plie(new T.MeshStandardMaterial({ map: t, transparent: true, roughness: .45, polygonOffset: true, polygonOffsetFactor: -2 }), { key: 'logo', sortie: 'outgoingLight+=diffuseColor.rgb*(.1+.5*uNuit);' });
      const a = new T.Mesh(uv(new T.PlaneGeometry(.385, .205), 0, 0, 512, 272), m); a.position.set(0, .935, 1.128); moi.add(a);
      const g = uv(new T.PlaneGeometry(1, 1, 8, 8), 20, 288, 216, 216), p = g.attributes.position; for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) { const k = ((8 - j) * 9 + i) * 3; p.setXYZ(j * 9 + i, DOS[k], DOS[k + 1], DOS[k + 2]); } g.computeVertexNormals(); moi.add(new T.Mesh(g, m)); }
    charge = new T.Group(); charge.position.set(0, .835, .93); moi.add(charge); }
  // Foulard : petit tissu simulé (points reliés, vent, gravité)
  if (0) { const nx = 4, ny = 9, g = new T.PlaneGeometry(1, 1, nx - 1, ny - 1); tissu = { nx, ny, p: [], o: [], m: new T.Mesh(g, plie(new T.MeshStandardMaterial({ color: '#f2a92e', side: T.DoubleSide, roughness: .8 }), { key: 'foulard', sortie: 'outgoingLight+=diffuseColor.rgb*uSunC*.15;' })) }; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const v = V((i - 1.5) * .06, -j * .02, j * .085); tissu.p.push(v); tissu.o.push(v.clone()); } tissu.m.frustumCulled = false; tissu.m.castShadow = true; S.add(tissu.m); }
  S.add(moi);

  // Éclats (coco cassée, plumes) et points lumineux (poussière, pétales, lucioles, encens)
  ecl = new T.InstancedMesh(new T.TetrahedronGeometry(1), plie(new T.MeshStandardMaterial({ roughness: .7 }), { key: 'ecl' }), 90); ecl.setColorAt(0, c0); ecl.frustumCulled = false; ecl.count = 0; S.add(ecl);
  { const N = 260, g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('co', new T.BufferAttribute(new Float32Array(N * 4), 4)); g.setAttribute('ta', new T.BufferAttribute(new Float32Array(N), 1)); U.uPx = U.uPx || { value: 1 }; pts = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: U, vertexShader: DECL + `uniform float uPx;attribute vec4 co;attribute float ta;varying vec4 c;void main(){c=co;vec4 mvPosition=viewMatrix*vec4(position,1.);${PLI}gl_Position=projectionMatrix*mvPosition;gl_PointSize=ta*uPx/max(.5,-mvPosition.z);}`, fragmentShader: `varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,r);gl_FragColor=vec4(c.rgb,c.a*a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` })); pts.frustumCulled = false; pts.renderOrder = 5; S.add(pts); }
  // Pluie
  { const N = 700, a = new Float32Array(N * 6), b = new Float32Array(N * 2); for (let i = 0; i < N; i++) { const x = (hash(i, 1) - .5) * 16, y = hash(i, 2) * 12, z = 5 - hash(i, 3) * 26; a.set([x, y, z, x, y, z], i * 6); b[i * 2 + 1] = 1; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3)); g.setAttribute('bt', new T.BufferAttribute(b, 1)); pluie = new T.LineSegments(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: U, vertexShader: DECL + `attribute float bt;varying float al;void main(){vec3 p=position;p.y=mod(p.y-uT*15.,12.)+bt*.55;p.x+=bt*.05;p.z=mod(p.z+uDist*1.,26.)-21.+bt*-.25;al=(1.-bt*.7);gl_Position=projectionMatrix*viewMatrix*vec4(p+vec3(cameraPosition.x,-1.5,cameraPosition.z-6.),1.);}`, fragmentShader: DECL + `varying float al;void main(){gl_FragColor=vec4(mix(uHor,vec3(.85,.92,1.),.6),al*.42*uPluie);}` })); pluie.frustumCulled = false; pluie.renderOrder = 6; S.add(pluie); }
  for (const n of ['yuga', 'suma', 'rumah-jambu']) { routes[n] = carte({ U, plie, pieces, hash, DECL, BRUIT, CIELF, PLI, ROAD }, n); S.add(routes[n].G); } va('yuga'); for (const m of [sol, route, champ, mer]) m.visible = false;
  addEventListener('resize', () => { W = 0; });
}

// L'arrivée : porte balinaise ouverte, jardin, piscine (sauf Rumah Jambu, qui n'en a pas)
function porte(nom, piscine) {
  if (villa) { S.remove(villa); villa.traverse(m => { m.geometry && m.geometry.dispose(); }); }
  villa = new T.Group(); const o = pieces();
  o.box(26, .1, 46, '#b9a58c', [0, .0, -23]); for (let i = 0; i < 9; i++) o.box(1.6, .04, .8, '#d9cab4', [0, .07, -1.2 - i * 1.25]);
  for (const s of [-1, 1]) { o.box(9, 2.5, .5, '#ecdfd0', [s * 8.6, 1.25, 0]); o.box(9.1, .18, .7, '#8a6f5c', [s * 8.6, 2.55, 0]); for (let k = 0; k < 6; k++) { const w = 1.75 - k * .24; o.box(w, .85, 1.25 - k * .1, k % 2 ? '#b8694a' : '#9d9299', [s * (2.55 + w / 2), .42 + k * .8, 0]); if (k < 5) o.box(w + .22, .13, 1.4 - k * .1, '#847a82', [s * (2.55 + w / 2 + .05), .88 + k * .8, 0]); } o.cone(.16, .6, '#e0a83c', [s * 2.75, 5.4, 0]);
    o.sph(.2, .27, .2, '#ffd894', [s * 2.35, 2.2, .85], [0, 0, 0], 2.2); o.box(.05, .5, .05, '#5c4634', [s * 2.35, 2.65, .85]); o.cyl(.42, .32, .7, '#8f5d43', [s * 2.7, .35, 1.4]); for (let k = 0; k < 14; k++) o.add(new T.TetrahedronGeometry(.16), ['#f3639c', '#ff86b4', '#4b9247', '#e2397d'][k % 4], [s * 2.7 + .42 * Math.cos(k * 2.4), .9 + .35 * hash(k), 1.4 + .42 * Math.sin(k * 2.4)], [k, k, 0]);
    for (let k = 0; k < 5; k++) o.sph(.1, .14, .1, '#ffd894', [s * 1.35, .22, -2 - k * 2.2], [0, 0, 0], 1.8); }
  const toit = (w, d, x, y, z, h) => { for (let k = 0; k < 6; k++) { const f = 1 - k * .15; o.add(new T.CylinderGeometry(.5 * f, .71 * f, h * .2, 4, 1), k % 2 ? '#a5824e' : '#bf9b62', [x, y + k * h * .155, z], [0, PI / 4, 0], [w * (1 - .02 * k), 1, d]); } };
  o.box(13, .5, 7, '#cdbda6', [0, .25, -24]); o.box(12, 3, .3, '#f0e2d2', [0, 2, -26.5]); for (let k = 0; k < 4; k++) o.box(1.9, 2.3, .1, '#ffcf85', [-4.4 + k * 2.95, 1.75, -26.3], [0, 0, 0], 1.6); for (const x of [-5.8, -2, 2, 5.8]) o.cyl(.16, .18, 3.3, '#7b5637', [x, 2, -21]); toit(15, 9, 0, 3.7, -24, 4.4);
  if (piscine) { o.box(6.6, .3, 9, '#e8dccb', [0, .12, -14.5]); for (const s of [-1, 1]) for (let k = 0; k < 2; k++) { o.box(.8, .16, 1.9, '#fbf6ee', [s * 4.2, .5, -12.4 - k * 3.4]); o.box(.8, .5, .14, '#fbf6ee', [s * 4.2, .75, -13.3 - k * 3.4], [-.5, 0, 0]); } }
  else for (let k = 0; k < 90; k++) o.add(new T.IcosahedronGeometry(.4, 0), ['#4b9247', '#5fae4a', '#f3639c', '#ffc933'][k % 7 < 4 ? k % 2 : k % 7 < 6 ? 2 : 3], [(hash(k) < .5 ? -1 : 1) * (1.9 + 5 * hash(k, 1)), .25 + .3 * hash(k, 2), -3 - 16 * hash(k, 3)], [k, k, 0], .5 + .8 * hash(k, 5));
  const m = new T.Mesh(o.fin(), mat(.8)); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; villa.add(m);
  if (piscine) { const e = new T.Mesh(new T.PlaneGeometry(5.6, 8, 20, 20).rotateX(-PI / 2), plie(new T.MeshStandardMaterial({ roughness: .2 }), { key: 'piscine', vdecl: 'varying vec3 vP;\n', fdecl: BRUIT + CIELF + 'varying vec3 vP;\n', begin: 'vP=position;', color: 'diffuseColor.rgb=vec3(.04,.62,.68);', sortie: 'float cq=pow(max(0.,1.-abs(ns(vP.xz*1.6+uT*.5)-ns(vP.xz*1.9-uT*.45))*2.4),5.);outgoingLight=mix(vec3(.03,.5,.58)*(.55+.8*uNuit),refl(.4),.3)+vec3(.5,.9,.85)*cq*.35;' })); e.position.set(0, .3, -14.5); e.frustumCulled = false; villa.add(e); }
  { const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#4d2c46'; x.beginPath(); x.roundRect(4, 4, 504, 120, 26); x.fill(); x.strokeStyle = '#d2a48c'; x.lineWidth = 5; x.stroke(); x.fillStyle = '#fbeee2'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '600 70px "Cormorant Garamond",Georgia,serif'; x.fillText(nom, 256, 66); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const e = new T.Mesh(new T.PlaneGeometry(4, 1), plie(new T.MeshBasicMaterial({ map: t, transparent: true }), { key: 'nom' })); e.position.set(0, 3.75, .75); villa.add(e); }
  villa.frustumCulled = false; S.add(villa); villa.userData.nom = nom;
}

let vr = null; const routes = {}, va = n => { if (vr && vr.nom === n) return; vr = routes[n]; vr.batir(); for (const k in routes) routes[k].G.visible = k === n; };
const pose = (k, x, y, z, ry = 0, s = 1, rx = 0, rz = 0, brut) => { if (vr && !brut) { const q = vr.surRoute(x, -z); x = q[0]; z = q[1]; ry += q[2]; } const m = inst[k]; if (m.count >= m.instanceMatrix.count) return; e0.set(rx, ry, rz); q0.setFromEuler(e0); m4.compose(V(x, y, z), q0, V(s, s, s)); m.setMatrixAt(m.count++, m4); };
const jette = (n, p, col, v, o = {}) => { for (let i = 0; i < n; i++) eclats.push({ p: p.clone(), v: V((Math.random() - .5) * v, Math.random() * v * .8 + v * .25, (Math.random() - .5) * v + (o.vz || 0)), r: Math.random() * 6, c: col[i % col.length], s: (o.s || .07) * (.6 + Math.random()), t: o.t || 1, g: o.g ?? 11 }); while (eclats.length > 90) eclats.shift(); };
const point = (p, v, c, a, s, t, g = 0) => { if (part.length < 200) part.push({ p, v, c: C(c), a, s, t, t0: t, g }); };

function taille(canvas, w, h) { W = w; H = h; dpr = Math.min(dpr || 9, 2, devicePixelRatio || 1); R.setPixelRatio(dpr); R.setSize(w, h, false); cam.aspect = w / h; U.uPx.value = h * dpr * .8; }

let niveau = 0, m0 = 0, verrou = false;
function qualite(n) { niveau = n; dpr = [2, 1.35, 1, 1][n]; for (const h of vr.herbes) { h.userData.n ??= h.geometry.instanceCount; h.geometry.instanceCount = n > 1 ? h.userData.n >> 1 : h.userData.n; } ombreOk = n < 3; lumS.castShadow = ombreOk; W = 0; }
function dessine(canvas, g, L, w, h, dt, accueil) {
  if (w !== W || h !== H) taille(canvas, w, h);
  // Qualité automatique : si le téléphone peine, on baisse la finesse puis les ombres
  if (horloge < 2.5) cadence = []; else if (!verrou && !essaiFixe && dt > 0 && dt < .5) { cadence.push(dt); if (cadence.length > (dt > .045 ? 24 : 70)) { const m = cadence.sort((a, b) => a - b)[cadence.length >> 1]; cadence = []; // image du milieu : un à-coup isolé ne compte pas
      if (!niveau) m0 = m;
      if (niveau === 2 && m > m0 * .88) { qualite(0); verrou = true; } // baisser n'a rien changé (téléphone bridé à 30 images) : on remet la belle image
      else if (m > .024 && niveau < 3) qualite(niveau + 1); } }
  horloge += dt; const t = clamp(g.clock / L.t), P = pal(t), D = g.dist, fin = clamp((L.len - 20 - D) / 170), d = -D;
  if (prev.g !== g) { prev = { g, saut: 0, frole: 0, nuts: 0, hits: 0, off: 0, inv: 0 }; bio = BIO[1]; part = []; eclats = []; U.uB.value.set(bio.ter, bio.fal); U.uA.value.set(bio.sol[0]); U.uB2.value.set(bio.sol[1]); U.uH1.value.set(bio.herbe[0]); U.uH2.value.set(bio.herbe[1]); U.uHh.value = bio.h; U.uVr.value = 1; U.uFin.value = L.len; chutes = []; prev.tas = null; }
  va(L.u); const cd = vr.place(D, g.px * LW); U.uCap.value = cd.t;
  // Averse tropicale au milieu du dernier trajet
  const av = L.pluie && !accueil ? ss(.24, .32, D / L.len) * (1 - ss(.58, .7, D / L.len)) : 0; U.uPluie.value = av; pluie.visible = av > .02;
  const ec = av > .6 && Math.sin(horloge * .9) > .965 ? Math.random() * .9 : 0; U.uFlash.value += (ec - U.uFlash.value) * .5;
  if (av) { const gris = C('#6f7a86').multiplyScalar(1 - .5 * t); P.hor.lerp(gris, av * .62); P.top.lerp(C('#39434f'), av * .7); P.f *= 1 - .72 * av; }
  U.uT.value = horloge % 1000; U.uDist.value = D; U.uTop.value.copy(P.top); U.uHor.value.copy(P.hor); U.uSunC.value.copy(P.sun).multiplyScalar(clamp(1.15 - .75 * Math.max(0, (t - .8) * 5)) ); const nuit = ss(.55, .95, t); U.uNuit.value = nuit;
  U.uBend.value.set(0, 0); S.fog.color.copy(P.hor); S.fog.near = 45 - 15 * av; S.fog.far = 185 - 40 * av; U.uFog.value.set(S.fog.near, S.fog.far);
  const el = .3 - .37 * t, as = -1.33 - cd.t; U.uSun.value.set(Math.sin(as), el, -Math.cos(as)).normalize(); // le vrai couchant : ouest-nord-ouest, celui de mai à juillet
  lumS.color.copy(P.sun); lumS.intensity = P.f * 1.15; lumH.color.copy(P.top).lerp(P.hor, .55); lumH.groundColor.copy(P.gr); lumH.intensity = 2.5 - 1.15 * nuit + U.uFlash.value * 4; lumF.color.copy(P.hor).lerp(C('#e6e4ff'), .35 + .4 * nuit); lumF.intensity = 1.75 - .95 * nuit;
  const px = g.px * LW, zc = Math.round(d / 1) * 1; lumS.target.position.set(px, 0, d - 8); lumS.target.position.set(px, 0, d - 13); lumS.position.set(px + Math.sin(as) * 48, 14 + 26 * Math.max(.16, el), d - 13 - Math.cos(as) * 48); lumF.target.position.set(px, 0, d); lumF.position.set(px - 5, 8, d + 12);
  // Caméra (à l'arrivée, elle recule pour montrer toute la façade)
  const arv = ss(0, 1.5, g.done || 0);
  if (g.hits > prev.hits) secousse = 1; if (g.saut > (prev.saut || 0)) secousse = Math.max(secousse, .45); prev.saut = g.saut; secousse = Math.max(0, secousse - dt * 2.6); const vit = g.v / 34, sec = secousse * secousse;
  cam.fov = (accueil ? 58 : 60) + vit * 4 + (w / h > .6 ? 3 : 0); cam.position.set(px * .62 + sec * .22 * Math.sin(horloge * 61), 3.2 + sec * .16 * Math.sin(horloge * 47) + .018 * Math.sin(horloge * 17) * vit, d + 5.75 + 7.4 * arv); cam.position.y += .75 * arv; cam.rotation.set(-.118 - .03 * arv + sec * .02 * Math.sin(horloge * 53), 0, -g.lean * .22); if (accueil) cam.setViewOffset(w, h, 0, h * .2, w, h); else cam.clearViewOffset(); cam.updateProjectionMatrix(); ciel.position.copy(cam.position);
  sol.position.z = Math.floor(d / 3) * 3; route.position.z = d; mer.position.z = Math.floor(d / 2) * 2; U.uPhare.value.set(px, d - 1);
  // Décor au bord de la route (mêmes emplacements à chaque partie)
  for (const k in inst) inst[k].count = 0;
  for (const q of vr.deco) { const [x, z] = vr.versCadre(q.x, q.y); if (z > d + 9 || z < d - (q.n in GENS || q.n === 'moto' || q.n === 'gerobak' ? 95 : 150) || Math.abs(x - px) > 12 + (d + 14 - z) * .75) continue; const nq = q.n + (z < d - (q.n in GENS || q.n === 'moto' || q.n === 'gerobak' ? 24 : 42) && inst[q.n + '2'] ? '2' : ''); pose(nq, x, q.h - .04, z, q.v ? Math.max(-1.1, Math.min(1.1, tourne(Math.atan2(px - x, d + 1 - z) - q.r - cd.t))) + q.r + cd.t : q.r + cd.t, q.s, 0, 0, true); if (q.n in GENS || q.n === 'moto') { const m = inst[nq], te = TEINTES[q.n] || TEINTES.x; m.setColorAt(Math.max(0, m.count - 1), c0.set(te[(q.c || 0) % te.length])); m.instanceColor.needsUpdate = true; } }
  // Obstacles
  for (const o of g.ob) { if (o.gone) continue; const rel = (o.d - D) * (o.k === 'bike' ? 1.8 : 1); if (rel < -7 || rel > 170) continue; const ti = g.time * 7 + o.d; let x = (o.l - 1) * LW, y = .012, z = d - rel, ry = o.f ? .55 : -.55, s = 1, rx = 0, rz = 0;
    if (o.fuite) { o.fu = Math.min(1, (o.fu || 0) + dt * 1.7); x += o.fuite * o.fu * 4.2; y += Math.abs(Math.sin(horloge * 16)) * .16; ry = o.fuite * 1.45; }
    if (o.k === 'dos') { ry = 0; x = 0; } else if (o.k === 'cle' || o.k === 'serv' || o.k === 'fleur') { y = .34 + .1 * Math.sin(ti * .5); ry = g.time * 2.2 + o.d; if (rel < 80) lueur(x, .5, z, o.k === 'cle' ? '#ffd76a' : '#fff1d0', .34, 1.9); } else if (o.k === 'nut') { y = .2 + .09 * Math.sin(ti * .6); ry = g.time * 2.4 + o.d; } else if (o.k === 'hen' && !o.fuite) { x += Math.sin(ti * .35) * .3; ry = Math.cos(ti * .35) > 0 ? 1.1 : -1.1; y += Math.abs(Math.sin(ti)) * .09; rx = .16 * Math.sin(ti * 2); } else if (o.k === 'monkey') { y += Math.abs(Math.sin(ti * .4)) * .2; rz = .09 * Math.sin(ti * .4); ry *= .4; } else if (o.k === 'hole') { ry = o.f ? 0 : PI; s = 1; } else if (o.k === 'canang') { ry = .4; if (rel < 45 && Math.random() < dt * 9) point(V(x + .3, .72, z), V(.1 * Math.random(), .5, .15), '#e9e2ea', .32, .5, 1.5); } else if (o.k === 'bike') { ry = 0; rz = .04 * Math.sin(ti * .5); if (rel < 120) lueur(x, 1.18, z + .75, '#fff0c4', .5 + .5 * nuit + .4 * av, 1.5 + 1.8 * nuit + av); } else if (o.k === 'dog') { if (!o.fuite) ry *= .8; y += Math.abs(Math.sin(ti * .5)) * .03; const c = Math.cos(ry), n = Math.sin(ry); pose('queue', x - n * .55, .64, z - c * .55, ry + .7 * Math.sin(ti * 1.5)); }
    pose(rel > 34 && inst[o.k + '2'] ? o.k + '2' : o.k, x, y, z, ry, s, rx, rz); }
  for (const k in inst) { inst[k].instanceMatrix.needsUpdate = true; }
  // Ce qui vient de se passer dans le jeu → effets
  const pied = V(px, .5, d - .4);
  if (g.pris > prev.nuts) { for (let i = 0; i < 12; i++) point(V(px, .7, d - .7), V((Math.random() - .5) * 4, 1 + Math.random() * 3, -g.v * .8 + (Math.random() - .5) * 3), i % 2 ? '#d8f6ff' : '#ffe29a', .95, .2, .55, 7); }
  if (g.hits > prev.hits) { const pr = g.ob.filter(o => !o.gone && Math.abs(o.d - D) < 3 && !['nut', 'cle', 'serv', 'fleur'].includes(o.k))[0], k = pr && pr.k; jette(k === 'hen' ? 26 : 12, pied, k === 'hen' ? ['#e8934a', '#c4552f', '#fff3e2'] : k === 'hole' ? ['#5b5058', '#7d6c5c'] : ['#cbb693', '#fff3c9'], k === 'hen' ? 5.5 : 4, { s: k === 'hen' ? .09 : .07, t: 1.3, g: k === 'hen' ? 2.6 : 11, vz: -4 }); for (let i = 0; i < 22; i++) point(V(px + (Math.random() - .5), .2, d), V((Math.random() - .5) * 5, 1 + Math.random() * 3.2, -g.v + (Math.random() - .5) * 5), k === 'hole' ? '#d3e8f0' : '#e6d3b4', .42, .42, .7, k === 'hole' ? 9 : 1); }
  if (g.off > prev.off) jette(26, pied, ['#fff8ee', '#ffc933', '#ee4a83', '#7a78dc', '#a9d162'], 5, { s: .075, t: 1.5, g: 3, vz: -5 });
  if (g.frole > (prev.frole || 0)) for (let i = 0; i < 16; i++) point(V(px + (Math.random() - .5) * .9, .5 + Math.random(), d), V((Math.random() - .5) * 3, 1.5 * Math.random(), -g.v * .7), '#ffe29a', .8, .14, .45, 2);
  prev.frole = g.frole; prev.nuts = g.pris; prev.hits = g.hits; prev.off = g.off;
  if (g.v > 8 && Math.random() < dt * (av ? 60 : 16)) point(V(px + (Math.random() - .5) * .3, .34, d + .6), V((Math.random() - .5) * 1.2, .5 + Math.random() * (av ? 1.6 : .5), av ? 1 : .2), av ? '#cfe3ee' : '#d8bf98', av ? .4 : .16, av ? .22 : .5, .45, av ? 6 : -.2);
  if (nuit > .2 && Math.random() < dt * 26 * nuit) { const s = Math.random() < .5 ? -1 : 1; point(V(s * (3 + Math.random() * 6), .7 + Math.random() * 1.8, d - 8 - Math.random() * 30), V(Math.random() - .5, .25 * (Math.random() - .3), Math.random() - .5), '#e9ff8a', 1, .32, 2.4); }
  if (!nuit && !av && Math.random() < dt * 5) point(V((Math.random() - .5) * 9, 3 + Math.random() * 2, d - 12 - Math.random() * 16), V(.5, -.6, .4), Math.random() < .5 ? '#ff9ac0' : '#fff3d8', .95, .17, 4);

  { const c1 = vr.surRoute(0, D + 3)[2], c0 = vr.surRoute(0, D - 3)[2]; vr.cap2 = (vr.cap2 ?? 0) + ((c0 - c1) / 6 * g.v * .22 - (vr.cap2 ?? 0)) * Math.min(1, dt * 6); }
  // Pilote : penché, bras qui suivent le guidon
  const cli = g.inv > 0 && Math.floor(g.time * 14) % 2; moi.visible = !cli || g.inv > 1; moi.position.set(px, .012 + .012 * Math.sin(horloge * 23) * vit + sec * .16 * Math.abs(Math.sin(horloge * 16)), d); const pli = clamp((vr.cap2 ?? 0), -.3, .3); moi.rotation.set(0, -g.lean * .55 + cd.dt, -g.lean * 1.35 - pli + sec * .13 * Math.sin(horloge * 24), 'YXZ'); gdn.rotation.y = -g.lean * 1.3; gdn.updateMatrix();
  moi.updateMatrixWorld();
  // Ce qu'il y a dans la caisse, et ce qui en tombe
  { const tas = g.cargo.join(); if (tas !== prev.tas) { const av0 = prev.tas ? prev.tas.split(',') : []; prev.tas = tas; charge.clear(); const nb_ = {}; g.cargo.forEach((k, i) => { const n = nb_[k] = (nb_[k] || 0) + 1, m = new T.Mesh(G[k][0], G[k][1]), co = i % 6, et = Math.floor(i / 6); m.material = MC(k); m.scale.setScalar(k === 'cle' ? .26 : k === 'serv' ? .26 : k === 'fleur' ? .36 : .33); m.position.set(-.115 + (co % 3) * .115, .015 + et * .12 + (k === 'cle' ? .05 : 0), co < 3 ? -.08 : .08); m.rotation.set(k === 'fleur' ? .15 : 0, i * 1.9, k === 'fleur' ? (co % 3 - 1) * -.25 : 0); m.castShadow = true; charge.add(m); }); }
    for (const c of g.perdus.splice(0)) chutes.push({ k: c, p: V(px, 1.05, d + .9), v: V((Math.random() - .5) * 3, 3.2, -g.v * .35), t: 1.6, r: Math.random() * 6 });
    chutes = chutes.filter(c => { c.t -= dt; c.v.y -= 11 * dt; c.p.addScaledVector(c.v, dt); if (c.p.y < .1 && c.v.y < 0) { c.p.y = .1; c.v.y *= -.45; c.v.x *= .6; c.v.z *= .5; } if (c.t <= 0) return false; pose(c.k, c.p.x, c.p.y, c.p.z, c.r + c.t * 5, .36, c.t * 6, 0, true); inst[c.k].instanceMatrix.needsUpdate = true; return true; }); }
  U.uVit.value += (clamp(g.v / 27) - U.uVit.value) * Math.min(1, dt * 3); U.uFrein.value = g.gaz ? 0 : 1;

  // Éclats et points
  let n = 0; eclats = eclats.filter(e => { e.t -= dt; e.v.y -= e.g * dt; e.p.addScaledVector(e.v, dt); if (e.p.y < .06 && e.v.y < 0) { e.p.y = .06; e.v.y *= -.35; e.v.x *= .7; e.v.z *= .6; } if (e.t <= 0) return false; e0.set(e.r + horloge * 7, e.r * 2 + horloge * 5, 0); q0.setFromEuler(e0); const s = e.s * Math.min(1, e.t * 3); m4.compose(e.p, q0, V(s, s, s)); ecl.setMatrixAt(n, m4); ecl.setColorAt(n++, c0.set(e.c)); return true; }); ecl.count = n; ecl.instanceMatrix.needsUpdate = true; if (ecl.instanceColor) ecl.instanceColor.needsUpdate = true;
  const gp = pts.geometry.attributes; n = 0; const met = (p, c, a, s) => { if (n >= 260) return; gp.position.setXYZ(n, p.x, p.y, p.z); gp.co.setXYZW(n, c.r, c.g, c.b, a); gp.ta.setX(n++, s); };
  part = part.filter(e => { e.t -= dt; if (e.t <= 0) return false; e.v.y -= e.g * dt; e.p.addScaledVector(e.v, dt); const u = e.t / e.t0; met(e.p, e.c, e.a * Math.min(1, u * 2.5) * Math.min(1, (1 - u) * 8 + .15), e.s * (1.6 - .6 * u)); return true; });
  for (const l of lueurs) met(l.p, l.c, l.a, l.s); lueurs.length = 0; if (nuit > .05 && moi.visible) met(V(px, .72, d + .98), C('#ff4a2a'), .4 * nuit, 1.1);
  pts.geometry.setDrawRange(0, n); gp.position.needsUpdate = gp.co.needsUpdate = gp.ta.needsUpdate = true;
  if (window.__cam) window.__cam(cam, inst);
  R.render(S, cam);
}
const tourne = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
const lueurs = [], lueur = (x, y, z, c, a, s) => { if (vr) { const q = vr.surRoute(x, -z); x = q[0]; z = q[1]; }  lueurs.push({ p: V(x, y, z), c: C(c), a: Math.min(1, a), s }); }; let essaiFixe = false;

const MC_ = {}, MC = k => MC_[k] ??= new T.MeshStandardMaterial({ vertexColors: true, roughness: k === 'cle' ? .25 : .75, side: T.DoubleSide });
window.Monde = { init(c) { try { construit(c); c.addEventListener('webglcontextlost', e => { e.preventDefault(); window.Monde.ok = false; }); window.Monde.ok = true; } catch (e) { console.warn('3D indisponible', e); window.Monde.ok = false; } return window.Monde.ok; }, dessine, police() {}, route: n => routes[n], prepare: n => routes[n] && routes[n].batir(), fixe(d) { essaiFixe = true; if (d) { dpr = d; W = 0; } }, info: () => ({ niveau, verrou, dpr, ombres: ombreOk, appels: R.info.render.calls, tri: R.info.render.triangles }) };
