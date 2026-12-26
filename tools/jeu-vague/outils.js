// Outils 3D communs, repris de Scooter Bali 2 (tools/jeu-scooter-2/monde.js).
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const V = (x, y, z) => new T.Vector3(x, y, z), C = h => new T.Color(h), PI = Math.PI;
const LW = 1.5, ROAD = 2.45, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const lerpC = (a, b, k) => C(a).lerp(C(b), k), hash = (a, b = 0) => { const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return s - Math.floor(s); };
const U = { uT: { value: 0 }, uDist: { value: 0 }, uBend: { value: new T.Vector2(0, .0006) }, uB: { value: new T.Vector2(1, 0) }, uSun: { value: V(0, .3, -1) }, uSunC: { value: C('#fff') }, uTop: { value: C('#58a') }, uHor: { value: C('#fda') }, uFog: { value: new T.Vector2(45, 185) }, uNuit: { value: 0 }, uPluie: { value: 0 }, uA: { value: C('#5c9a35') }, uB2: { value: C('#7dbb45') }, uH1: { value: C('#fff') }, uH2: { value: C('#fff') }, uHh: { value: 1 }, uFlash: { value: 0 }, uFin: { value: 900 } };
const DECL = `uniform float uT,uDist,uNuit,uPluie,uHh,uFlash,uFin;uniform vec2 uBend,uB,uFog;uniform vec3 uSun,uSunC,uTop,uHor,uA,uB2,uH1,uH2;\n`;
const PLI = `{float q=max(0.,-mvPosition.z-7.);mvPosition.xy+=vec2(uBend.x,-uBend.y)*q*q;}`;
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
    fin: () => mergeGeometries(L)
  }; return o;
}
const LUM = { vdecl: 'attribute float lum;varying float vLum;\n', fdecl: 'varying float vLum;\n' };
const mat = (rough = .75, metal = 0, vent, key) => plie(new T.MeshStandardMaterial({ vertexColors: true, roughness: rough, metalness: metal, side: vent ? T.DoubleSide : T.FrontSide }), { key: 'std' + (key || '') + rough, vdecl: LUM.vdecl, fdecl: LUM.fdecl, begin: 'vLum=lum;' + (vent ? VENT.replace('VH', vent[0]).replace('VK', vent[1]) : ''), sortie: 'outgoingLight+=diffuseColor.rgb*vLum*(.35+2.4*uNuit);' + (vent ? 'outgoingLight+=diffuseColor.rgb*uSunC*.16*max(0.,dot(normalize(vViewPosition),vec3(0.,0.,1.)));' : '') });
const BRUIT = `float h2(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return ns(p)*.5+ns(p*2.1+3.7)*.27+ns(p*4.3+1.1)*.15+ns(p*8.7)*.08;}`;
const CIELF = `vec3 refl(float e){return mix(uHor,uTop,pow(clamp(e,0.,1.),.6));}`;
export { T, V, C, PI, clamp, ss, lerpC, hash, U, DECL, PLI, plie, pieces, LUM, mat, BRUIT, CIELF };
