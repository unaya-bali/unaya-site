/* Fête de fin de partie des jeux UNAYA (24/12/2026) : ciel de nuit, feu d'artifice, score qui monte, fleurs de frangipanier.
   Se lance tout seul quand #end s'affiche. Réglages sur la balise <script> :
   data-n = élément du score · data-paliers = 3 seuils (1, 2, 3 fleurs) · data-pluie = petale | piece | coco | banane
   data-fleurs = nombre fixe de fleurs (jeux sans score) · data-photo = photo qui s'ouvre en cercle */
(() => {
  const D = document.currentScript.dataset, end = document.getElementById('end'); if (!end) return;
  const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const paliers = (D.paliers || '').split(',').map(Number), nEl = D.n && document.querySelector(D.n);
  const css = document.createElement('style');
  css.textContent = `
#fete,#fete2{position:fixed;inset:0;width:100%;height:100%;z-index:50;pointer-events:none}
.score.ciel{position:relative;isolation:isolate;overflow:hidden;background:none;color:#f7f2ee;min-height:68vh;min-height:68svh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:76px 20px 118px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.fond{position:absolute;inset:0;z-index:-1;overflow:hidden;background:linear-gradient(#150b1c 0,#2e1638 38%,#6b2f55 66%,#d9785a 84%,#ffc27d 92%)}
#end>.fond.seul{bottom:auto;height:62vh;height:62svh}
.fond.seul::after{content:"";position:absolute;inset:40% 0 0;background:linear-gradient(#2b1b2700,#2b1b27)}
.fond .rayons{position:absolute;left:50%;top:44%;width:190vmax;height:190vmax;margin:-95vmax 0 0 -95vmax;background:repeating-conic-gradient(#ffd99a26 0 9deg,#ffd99a00 9deg 18deg);-webkit-mask:radial-gradient(closest-side,#000 5%,#0000 42%);mask:radial-gradient(closest-side,#000 5%,#0000 42%);animation:fTour 46s linear infinite}
.fond svg{position:absolute;left:0;bottom:-1px;width:100%;height:auto;min-height:104px;display:block}
.fond i{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;animation:fEtoile 2.6s infinite}
@keyframes fTour{to{transform:rotate(1turn)}}@keyframes fEtoile{50%{opacity:.15}}
.ciel b,.or{background:linear-gradient(#fff6dc,#ffd48a 45%,#e79a55);-webkit-background-clip:text;background-clip:text;color:transparent!important;filter:drop-shadow(0 3px 14px #150b1c99)}
.ciel b{padding:0 .08em}
.ciel b.grand{font-size:clamp(96px,31vw,150px)}
.ciel h1,.ciel h2{font-size:clamp(36px,10.5vw,50px)!important;text-shadow:0 2px 16px #150b1c}
.ciel p,.ciel span{text-shadow:0 1px 8px #150b1c,0 0 2px #150b1c}
.fleurs{display:flex;gap:8px;justify-content:center;margin:8px 0 2px}
.fleurs svg{width:46px;height:46px;overflow:visible}
.fleurs svg:nth-child(2){width:60px;height:60px;margin-top:-12px}
.fleurs .non{opacity:.28;filter:grayscale(1)}
.fj .fleurs .oui{animation:fFleur .7s cubic-bezier(.2,1.6,.4,1) both;animation-delay:calc(1.35s + var(--i)*.22s)}
@keyframes fFleur{from{transform:scale(0) rotate(-200deg)}}
.fj .ciel h1,.fj .ciel h2{animation:fTampon .5s 1.25s cubic-bezier(.2,1.4,.4,1) both}
.fj .ciel p{animation:fMonte .5s 1.6s both}
@keyframes fTampon{from{transform:scale(2.3) rotate(-7deg);opacity:0}}@keyframes fMonte{from{transform:translateY(16px);opacity:0}}
.boum{animation:fBoum .55s cubic-bezier(.2,1.7,.4,1)}@keyframes fBoum{0%{transform:scale(1.55)}}
.fj .iris{animation:fIris 1.3s cubic-bezier(.5,0,.15,1) both}@keyframes fIris{from{clip-path:circle(0 at 50% 45%);transform:scale(1.35)}to{clip-path:circle(125% at 50% 45%);transform:none}}
@media (prefers-reduced-motion:reduce){.fond *,.fj *{animation:none!important}}`;
  document.head.append(css);

  const FLEUR = '<svg viewBox="-40 -40 80 80" aria-hidden="true">' + [0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a})"><path d="M0 0C-17-9-19-30-1-38 17-32 14-10 0 0Z" fill="#fffaf2"/><path d="M0 0C-8-6-8-17 0-22 8-17 7-6 0 0Z" fill="#f7bf4a"/></g>`).join('') + '</svg>';
  const palme = (x, y, h, s) => { let o = `<path d="M${x} ${y}q${6 * s}-${h * .5} ${-2 * s}-${h}" fill="none" stroke="#1a0d20" stroke-width="${5 * Math.abs(s)}"/>`; const X = x - 2 * s, Y = y - h; for (const [a, b] of [[-46, 6], [-40, -16], [-20, -30], [10, -32], [36, -20], [46, 4], [30, 24], [-28, 24]]) o += `<path d="M${X} ${Y}Q${X + a * .5 * s} ${Y + b - 14} ${X + a * s} ${Y + b + 8}Q${X + a * .5 * s} ${Y + b * .6} ${X} ${Y}Z" fill="#1a0d20"/>`; return o };
  const FOND = `<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><rect y="74" width="400" height="46" fill="#7a3b58"/><path d="M150 82h100M165 90h70M178 98h44M120 86h18M262 87h20" stroke="#ffd9a0" stroke-width="2" stroke-linecap="round" opacity=".8"/><path d="M168 74a32 32 0 0 1 64 0Z" fill="#fff0c4"/>
<path d="M0 102Q60 92 120 101T260 100 400 98V120H0Z" fill="#1a0d20"/>${palme(44, 104, 74, 1)}${palme(82, 104, 48, .8)}${palme(360, 104, 80, -1)}
<g fill="#1a0d20"><path d="M268 102V78h5v-8h5v-9h5v-10h5v-11h6v62Z"/><path d="M332 102V78h-5v-8h-5v-9h-5v-10h-5v-11h-6v62Z"/></g></svg>`;
  // décor
  const sc = end.querySelector('.score'), fond = document.createElement('div'); fond.className = 'fond';
  let et = ''; for (let i = 0; i < 26; i++) et += `<i style="left:${(i * 37 + 11) % 100}%;top:${(i * 23 + 5) % 52}%;animation-delay:${(i % 9) * .3}s;${i % 4 ? '' : 'width:4px;height:4px'}"></i>`;
  fond.innerHTML = et + '<div class="rayons"></div>' + (D.photo ? '' : FOND);
  if (sc) { sc.classList.add('ciel'); sc.prepend(fond) }
  else if (!D.photo) { fond.classList.add('seul'); end.style.position = getComputedStyle(end).position === 'static' ? 'relative' : ''; end.style.isolation = 'isolate'; end.prepend(fond) }
  let fl; if (nEl && D.paliers) { fl = document.createElement('div'); fl.className = 'fleurs'; const t = end.querySelector('h1,h2'); t.before(fl) }

  /* ---------- feu d'artifice ---------- */
  const cv = document.createElement('canvas'); cv.id = 'fete'; cv.setAttribute('aria-hidden', 'true'); const cp = document.createElement('canvas'); cp.id = 'fete2'; cp.setAttribute('aria-hidden', 'true'); let x; const xf = cv.getContext('2d'), xp = cp.getContext('2d'); x = xf; // cv : feu (traînées) · cp : pétales
  let W, H, R, on = 0, t0, last, fus = [], par = [], plu = [], ond = [], plan = [], flash = 0, reste = 40;
  const TEINTES = [['#ffc24d', '#fff3cf'], ['#ff7a5c', '#ffd27a'], ['#3fe0cc', '#d8fff8'], ['#ff5ca8', '#ffd3e8'], ['#a27bff', '#e6dbff'], ['#ffffff', '#ffc24d']];
  const al = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
  const taille = () => { R = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; for (const c of [cv, cp]) { c.width = W * R; c.height = H * R } };
  addEventListener('resize', () => on && taille());
  function fusee(px, py, g = 1, type) { const vy = -al(.95, 1.1) * Math.sqrt(2 * 620 * (H - py + 10)); const T = -vy / 620; fus.push({ x: px + al(-50, 50), y: H + 10, vx: 0, vy, fin: T * .94, a: 0, g, type, c: pick(TEINTES) }); fus.at(-1).vx = (px - fus.at(-1).x) / T }
  function eclate(px, py, g = 1, type = pick(['rond', 'rond', 'saule', 'anneau', 'fleur', 'double']), c = pick(TEINTES)) {
    if (par.length > 1500) return;
    const n = type === 'saule' ? 76 : type === 'anneau' ? 48 : type === 'fleur' ? 85 : 100, V = Math.min(W, 560) * .95 * g;
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.283 + al(-.03, .03); let v = V;
      if (type === 'rond' || type === 'saule') v *= Math.sqrt(Math.random()) * 1.05; else if (type === 'fleur') v *= .45 + .6 * Math.abs(Math.sin(a * 2.5)); else if (type === 'double') v *= i % 2 ? 1 : .5;
      par.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v * (type === 'anneau' ? .55 : 1), a: 0, d: type === 'saule' ? al(1.7, 2.5) : al(1.1, 1.8), f: type === 'saule' ? 1.5 : 2.1, p: type === 'saule' ? 70 : 105, c: type === 'saule' ? '#ffcf7d' : type === 'double' && i % 2 ? c[1] : c[0], e: Math.random() < .3, w: al(1.6, 2.8) * Math.sqrt(g) });
    }
    ond.push({ x: px, y: py, a: 0, g, c: c[1] }); try { g > 1.1 && navigator.vibrate?.(25) } catch (e) { }
  }
  const FORME = {
    petale() { x.fillStyle = '#fffaf2'; x.beginPath(); x.moveTo(0, 9); x.bezierCurveTo(-10, 3, -9, -9, 0, -11); x.bezierCurveTo(9, -8, 8, 4, 0, 9); x.fill(); x.fillStyle = '#f7bf4a'; x.beginPath(); x.ellipse(0, 5, 2.6, 4.2, 0, 0, 7); x.fill() },
    piece() { x.fillStyle = '#e9a93f'; x.beginPath(); x.arc(0, 0, 9, 0, 7); x.fill(); x.fillStyle = '#ffd97f'; x.beginPath(); x.arc(0, 0, 6.6, 0, 7); x.fill(); x.fillStyle = '#e9a93f'; x.fillRect(-1.3, -4, 2.6, 8) },
    coco() { x.fillStyle = '#6b4128'; x.beginPath(); x.arc(0, 0, 10, 0, 7); x.fill(); x.fillStyle = '#fffaf2'; x.beginPath(); x.ellipse(0, -1, 7.6, 6.6, 0, 0, 7); x.fill(); x.fillStyle = '#dff3ee'; x.beginPath(); x.ellipse(0, 0, 4.6, 3.8, 0, 0, 7); x.fill() },
    banane() { x.fillStyle = '#ffd84f'; x.beginPath(); x.moveTo(-11, -7); x.quadraticCurveTo(-3, 11, 12, 6); x.quadraticCurveTo(1, 3, -7, -9); x.fill(); x.fillStyle = '#7a5a1c'; x.fillRect(-11.5, -10, 4.5, 4) }
  };
  function averse(n, d) { for (let i = 0; i < n; i++) plu.push({ x: al(0, W), y: al(-60, -20), r: al(0, 6), vr: al(-3, 3), v: al(85, 170), s: al(.75, 1.35), b: al(0, 6), t: -al(0, d), k: Math.random() < .6 ? D.pluie || 'petale' : 'petale' }) }
  function image(t) {
    if (!on) return; const dt = Math.min(.034, (t - last) / 1000 || .016); last = t; const T = (t - t0) / 1000;
    while (plan.length && plan[0][0] <= T) plan.shift()[1]();
    xp.setTransform(R, 0, 0, R, 0, 0); xp.clearRect(0, 0, W, H); x = xf; x.setTransform(R, 0, 0, R, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'destination-out'; x.fillStyle = `rgba(0,0,0,${1 - Math.exp(-9 * dt)})`; x.fillRect(0, 0, W, H);
    x = xp; if (flash > 0) { x.fillStyle = `rgba(255,240,205,${flash})`; x.fillRect(0, 0, W, H); flash -= dt * 2.4 }
    x = xf; x.globalCompositeOperation = 'lighter'; x.lineCap = 'round';
    fus = fus.filter(f => { f.a += dt; f.vy += 620 * dt; const ox = f.x, oy = f.y; f.x += f.vx * dt; f.y += f.vy * dt; x.strokeStyle = '#ffe0a3'; x.lineWidth = 3; x.beginPath(); x.moveTo(ox - f.vx * .03, oy - f.vy * .045); x.lineTo(f.x, f.y); x.stroke(); if (Math.random() < .7) par.push({ x: f.x, y: f.y, vx: al(-16, 16), vy: al(20, 70), a: 0, d: .45, f: 1, p: 60, c: '#ffcf7d', w: 1.4 }); if (f.a >= f.fin) { eclate(f.x, f.y, f.g, f.type, f.c); return false } return true });
    ond = ond.filter(o => { o.a += dt; const k = o.a / .5; if (k >= 1) return false; const r = 150 * o.g * k + 8, g = x.createRadialGradient(o.x, o.y, 0, o.x, o.y, r); g.addColorStop(0, o.c); g.addColorStop(1, '#0000'); x.globalAlpha = (1 - k) * .5; x.fillStyle = g; x.beginPath(); x.arc(o.x, o.y, r, 0, 7); x.fill(); x.globalAlpha = 1; return true });
    x.globalCompositeOperation = 'source-over'; // garde les couleurs vives
    par = par.filter(p => { p.a += dt; if (p.a >= p.d) return false; const f = Math.exp(-p.f * dt); p.vx *= f; p.vy = p.vy * f + p.p * dt; const ox = p.x, oy = p.y; p.x += p.vx * dt; p.y += p.vy * dt; const k = 1 - p.a / p.d; x.globalAlpha = p.e && k < .55 && Math.random() < .5 ? .1 : Math.min(1, k * 1.6); x.strokeStyle = p.c; x.lineWidth = p.w * (.5 + .7 * k); x.beginPath(); x.moveTo(ox - p.vx * .035, oy - p.vy * .035); x.lineTo(p.x, p.y); x.stroke(); return true });
    x.globalAlpha = 1; x = xp;
    plu = plu.filter(p => { p.t += dt; if (p.t < 0) return true; p.y += p.v * dt; p.r += p.vr * dt; x.save(); x.translate(p.x + Math.sin(p.t * 1.6 + p.b) * 24, p.y); x.rotate(p.r); x.scale(p.s, p.s * (p.k === 'piece' ? Math.max(.18, Math.abs(Math.cos(p.t * 4 + p.b))) : 1)); FORME[p.k](); x.restore(); return p.y < H + 30 });
    if (plan.length || fus.length || par.length || plu.length || ond.length || flash > 0) requestAnimationFrame(image); else if (reste-- > 0) requestAnimationFrame(image); else { on = 0; cv.remove(); cp.remove() }
  }
  function demarre() { reste = 40; if (!cv.isConnected) document.body.append(cv, cp); if (!on) { taille(); on = 1; t0 = last = performance.now(); requestAnimationFrame(image) } }
  function arrete() { on = 0; fus = []; par = []; plu = []; ond = []; plan = []; flash = 0; cv.remove(); cp.remove() }

  /* ---------- score qui monte ---------- */
  let cpt = 0, txt = '';
  const val = s => +(s.split('/')[0].replace(/[^\d−-]/g, '').replace('−', '-') || 0);
  function compte(cb) {
    txt = nEl.textContent; const m = txt.match(/\d[\d\s.,\u202f\u00a0]*\d|\d/), v = Math.abs(val(m ? m[0] : '0')); if (!m || !v) return cb();
    const f = n => txt.replace(m[0], n.toLocaleString(document.documentElement.lang)), d = 1150, a = performance.now(), id = ++cpt;
    const pas = t => { if (id !== cpt) return; const k = Math.min(1, Math.max(0, t - a) / d); if (k < 1) { nEl.textContent = f(Math.round(v * (1 - Math.pow(1 - k, 2.4)))); requestAnimationFrame(pas) } else { nEl.textContent = txt; txt = ''; cb() } };
    nEl.textContent = f(0); requestAnimationFrame(pas);
  }
  const finCompte = () => { cpt++; if (txt) { nEl.textContent = txt; txt = '' } };

  function fete() {
    arrete(); finCompte(); let n = D.fleurs ? +D.fleurs : 2;
    if (nEl) { const v = val(nEl.textContent); if (D.paliers) n = paliers.filter(p => v >= p).length; if (sc) nEl.classList.toggle('grand', nEl.textContent.length < 6) }
    if (fl) { fl.innerHTML = [0, 1, 2].map(i => FLEUR.replace('<svg', `<svg class="${i < n ? 'oui' : 'non'}" style="--i:${i}"`)).join(''); fl.setAttribute('role', 'img'); fl.setAttribute('aria-label', n + '/3') }
    if (calme) return;
    end.classList.remove('fj'); end.offsetWidth; end.classList.add('fj');
    const photo = D.photo && document.querySelector(D.photo); if (photo) { photo.classList.remove('iris'); photo.offsetWidth; photo.classList.add('iris') }
    demarre(); const haut = () => H * al(.12, .4), T = nEl ? 1.15 : .35;
    // 0 fleur : trois bouquets · 3 fleurs : grand final doré
    plan = [[T, () => { flash = .5; eclate(W / 2, H * .27, 1.2 + n * .12, 'double', TEINTES[0]) }]];
    const nb = [3, 7, 12, 17][n]; for (let i = 0; i < nb; i++) plan.push([T + .15 + i * (n > 1 ? .3 : .5), () => fusee(W * al(.14, .86), haut(), al(.7, 1.05))]);
    if (n > 1) plan.push([T + .5, () => { eclate(W * .16, H * .2, .75, 'anneau'); eclate(W * .84, H * .2, .75, 'anneau') }]);
    if (n > 2) for (let i = 0; i < 7; i++) plan.push([T + 5.6 + i * .09, () => fusee(W * (.1 + i * .133), H * (.2 + .05 * (i % 2)), 1.15, i % 2 ? 'rond' : 'saule')]);
    plan.push([T + .7, () => averse([10, 24, 40, 64][n], n > 1 ? 5 : 2.5)]); plan.sort((a, b) => a[0] - b[0]);
    if (nEl) compte(() => { nEl.classList.remove('boum'); nEl.offsetWidth; nEl.classList.add('boum') });
  }
  // toucher le ciel lance une fusée
  const ciel = sc || (D.photo ? end.querySelector(D.zone || '.hero') : end);
  ciel.addEventListener('pointerdown', e => { if (calme || end.hidden || e.target.closest('button,a,input,textarea') || e.clientY > H * .75 && !sc) return; { demarre(); eclate(e.clientX, e.clientY, al(.7, 1)) } });
  document.addEventListener('click', e => { if (e.target.closest('#lang')) finCompte() }, true);
  new MutationObserver(() => { if (end.hidden) { arrete(); finCompte() } else setTimeout(fete, 0) }).observe(end, { attributes: true, attributeFilter: ['hidden'] });

  /* ---------- image de story (1080 × 1920) ---------- */
  const hasard = g => () => (g = g * 16807 % 2147483647) / 2147483647;
  const charge = t => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml,' + encodeURIComponent(t.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')) });
  let chiffres;
  // bouquets : [x, y, rayon, couleur 0-5, forme]
  function feux(c, liste, pluie, n = 26, y0 = 60, y1 = 1500) {
    const h = hasard(4242); c.save(); c.lineCap = 'round';
    for (const [px, py, r, t, f] of liste) {
      const [c1, c2] = TEINTES[t], g = c.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, c2); g.addColorStop(.12, c1 + 'aa'); g.addColorStop(.55, c1 + '30'); g.addColorStop(1, c1 + '00'); c.fillStyle = g; c.beginPath(); c.arc(px, py, r, 0, 7); c.fill();
      for (const [k, m] of f === 'double' ? [[1, 44], [.52, 26]] : [[1, 52]]) for (let i = 0; i < m; i++) {
        const a = i / m * 6.283, q = r * k * (f === 'fleur' ? .5 + .5 * Math.abs(Math.sin(a * 2.5)) : .86 + h() * .16), dx = Math.cos(a), dy = Math.sin(a), chute = q * q / r * .16;
        const x1 = px + dx * q * .34, y1 = py + dy * q * .34, x2 = px + dx * q, y2 = py + dy * q + chute, l = c.createLinearGradient(x1, y1, x2, y2); l.addColorStop(0, c1 + '00'); l.addColorStop(.75, c1); l.addColorStop(1, c2);
        c.strokeStyle = l; c.lineWidth = r / 46 + 1.2; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(px + dx * q * .72, py + dy * q * .72, x2, y2); c.stroke(); c.fillStyle = c2; c.beginPath(); c.arc(x2, y2, r / 58 + 1.4, 0, 7); c.fill();
      }
    }
    const av = x; x = c;
    for (let i = 0; i < n; i++) { c.save(); const b = h() < .5; let py = y0 + (y1 - y0) * h(); if (py > 1060 && py < 1330) py += 290; const m = py > 240 && py < 1060 ? 110 : 210; c.translate(b ? 14 + h() * m : 1066 - h() * m, py); c.rotate(h() * 6.28); const k = 1.9 + h() * 1.7; c.scale(k, k); FORME[h() < .62 ? pluie : 'petale'](); c.restore() }
    x = av; c.restore();
  }
  function logo(c, X, Y) { // cartouche UNAYA, 432 × 130
    c.save(); c.textAlign = 'left'; c.fillStyle = '#2b1b27cc'; c.beginPath(); c.roundRect(X, Y, 432, 130, 65); c.fill(); c.save(); c.translate(X + 28, Y + 22); c.scale(1.15, 1.15); c.translate(-17.5, -11.5); c.strokeStyle = c.fillStyle = '#d2a48c'; c.lineCap = 'round'; c.lineWidth = 5; c.stroke(new Path2D('M20 14V54A30 30 0 0 0 80 54V14')); c.lineWidth = 2.4; c.stroke(new Path2D('M34 14V53A16 16 0 0 0 66 53V14')); c.beginPath(); c.arc(50, 30, 5, 0, 7); c.fill(); c.restore();
    c.font = '600 60px "Cormorant Garamond",Georgia,serif'; c.fillStyle = '#f7f2ee'; if ('letterSpacing' in c) c.letterSpacing = '12px'; c.fillText('UNAYA', X + 128, Y + 86); c.restore() }
  /* o : haut (nom du jeu), avant (petite ligne), score (texte), v (valeur, pour les fleurs), titre, bas, bouton, dessin (image posée sur l'horizon) */
  async function story(o) {
    chiffres = chiffres || new FontFace('UnayaChiffres', 'url(/assets/fonts/unaya-chiffres.woff2)').load().then(f => document.fonts.add(f)).catch(() => 0);
    const [fond, fleur] = await Promise.all([charge(FOND), charge(FLEUR), chiffres, ...['600 100px "Cormorant Garamond"', '400 40px Jost', '500 40px Jost'].map(f => document.fonts.load(f))]);
    const cv2 = document.createElement('canvas'); cv2.width = 1080; cv2.height = 1920; const c = cv2.getContext('2d'), h = hasard(99), SERIF = '"Cormorant Garamond",Georgia,serif';
    let g = c.createLinearGradient(0, 0, 0, 1920); [[0, '#150b1c'], [.4, '#2e1638'], [.66, '#6b2f55'], [.82, '#d9785a'], [.9, '#ffc27d']].forEach(k => g.addColorStop(...k)); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920);
    g = c.createRadialGradient(540, 760, 60, 540, 760, 980); g.addColorStop(0, '#ffd99a38'); g.addColorStop(1, '#ffd99a00'); c.fillStyle = g; for (let i = 0; i < 20; i++) { c.beginPath(); c.moveTo(540, 760); c.arc(540, 760, 1000, i * .3142, i * .3142 + .157); c.fill() }
    for (let i = 0; i < 70; i++) { c.globalAlpha = .3 + h() * .6; c.fillStyle = '#fff'; c.beginPath(); c.arc(h() * 1080, h() * 1050, 1.5 + h() * 2.4, 0, 7); c.fill() } c.globalAlpha = 1;
    c.drawImage(fond, 0, 1596, 1080, 324);
    feux(c, [[165, 560, 235, 1, 'double'], [925, 500, 250, 2, ''], [40, 985, 135, 4, 'fleur'], [1045, 970, 150, 3, 'double'], [790, 170, 170, 0, 'fleur'], [235, 165, 150, 5, '']], D.pluie || 'petale');
    g = c.createRadialGradient(540, 800, 80, 540, 800, 560); g.addColorStop(0, '#1d0f25c0'); g.addColorStop(1, '#1d0f2500'); c.fillStyle = g; c.fillRect(0, 230, 1080, 1140);
    
    logo(c, 324, 250); c.textAlign = 'center'; c.shadowColor = '#150b1c'; c.shadowBlur = 22;
    const ecrit = (t, y, f, s, m, col) => { do { c.font = f(s); s -= 3 } while (c.measureText(t).width > m && s > 24); c.fillStyle = col; c.fillText(t, 540, y) };
    ecrit(o.haut, 500, s => `600 ${s}px ${SERIF}`, 88, 920, '#f7f2ee'); if (o.avant) ecrit(o.avant, 574, s => `400 ${s}px Jost,sans-serif`, 46, 860, '#ffdcb8');
    g = c.createLinearGradient(0, 600, 0, 880); g.addColorStop(0, '#fff6dc'); g.addColorStop(.5, '#ffd48a'); g.addColorStop(1, '#e79a55'); ecrit(o.score, 850, s => `600 ${s}px UnayaChiffres,${SERIF}`, 350, 900, g);
    const n = paliers.filter(k => o.v >= k).length; for (let i = 0; i < 3; i++) { const t = i === 1 ? 170 : 130; c.save(); if (i >= n) { c.globalAlpha = .28; c.filter = 'grayscale(1)' } c.shadowBlur = i < n ? 30 : 0; c.shadowColor = '#ffd27a'; c.drawImage(fleur, 540 + (i - 1) * 165 - t / 2, 985 - t / 2, t, t); c.restore() }
    c.font = `600 92px ${SERIF}`; const mots = o.titre.split(' '), li = ['']; for (const m of mots) { const e = li.at(-1) ? li.at(-1) + ' ' + m : m; if (c.measureText(e).width > 880 && li.at(-1)) li.push(m); else li[li.length - 1] = e }
    if (o.dessin && li.length > 1) li.splice(0, 9, o.titre);
    li.forEach((t, i) => ecrit(t, 1165 + i * 92, s => `600 ${s}px ${SERIF}`, 92, 900, '#f7f2ee')); let y = 1165 + (li.length - 1) * 92;
    if (o.bas) ecrit(o.bas, y + 72, s => `400 ${s}px Jost,sans-serif`, 44, 860, '#ffdcb8'); c.shadowBlur = 0;
    const by = o.dessin ? 1510 : 1420; if (o.dessin) c.drawImage(o.dessin, 390, by - 320, 300, 323); c.fillStyle = '#d2a48c'; c.beginPath(); c.roundRect(140, by, 800, 116, 58); c.fill(); ecrit(o.bouton, by + 74, s => `500 ${s}px Jost,sans-serif`, 46, 720, '#2b1b27');
    return new Promise(r => cv2.toBlob(r, 'image/jpeg', .9));
  }
  window.Fete = { story, feux };
  if (location.hostname === 'localhost') window.fete = { lance: fete, get n() { return par.length } };
})();
