// Prix d'un séjour précis (27/12/2026) : pages villas, encadré de réservation, dès que les deux dates sont choisies.
// GET /api/sejour?v=yuga|suma|rj&in=AAAA-MM-JJ&out=AAAA-MM-JJ&g=2
// Lecture seule de l'API publique Beds24 (sans clé, comme /api/prices) : offerId 1 = tarif flexible,
// sans offerId = le moins cher (non remboursable quand il est proposé). Remises −15 % / −20 % déjà comprises par Beds24.
const V = {
  yuga: { prop: '359816', villa: '741879', rooms: ['741880', '741881', '741882', '741883'], maxg: 8 },
  suma: { prop: '359817', villa: '741884', rooms: ['741885', '741886', '741887', '741888', '741889'], maxg: 10 },
  rj: { prop: '359818', villa: '741890', rooms: [], maxg: 4 },
};
const TTL = 300, JOUR = 86400000, MAXN = 90, SONDE = 7;
const H = { 'Content-Type': 'application/json; charset=utf-8', 'X-Robots-Tag': 'noindex' };
const jour = s => (/^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(Date.parse(s + 'T00:00:00Z')) && new Date(s + 'T00:00:00Z').toISOString().slice(0, 10) === s) ? Date.parse(s + 'T00:00:00Z') : null;
const ymd = t => new Date(t).toISOString().slice(0, 10).replace(/-/g, '');
const err = (e, s = 400) => new Response(JSON.stringify({ error: e }), { status: s, headers: { ...H, 'Cache-Control': 'no-store' } });

function lire(v, a, n, g, offer) {
  const body = { checkIn: ymd(a), checkOut: ymd(a + n * JOUR), propId: v.prop, numAdult: String(g) };
  if (offer) body.offerId = offer;
  return fetch('https://api.beds24.com/json/getAvailabilities', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(3500),
  }).then(r => (r.ok ? r.json() : null)).catch(() => null);
}
const libre = (j, id) => !!(j && j[id] && Number(j[id].roomsavail) > 0);
const prix = (j, id) => { const p = Number(j && j[id] && j[id].price); return libre(j, id) && p > 0 ? Math.round(p) : null; };
const offre = (flex, bas) => (flex ? { total: flex, nr: bas && bas < flex ? bas : null } : bas ? { total: bas, nr: null } : null);

export async function onRequestGet({ request, waitUntil }) {
  const u = new URL(request.url), p = u.searchParams;
  const nom = p.get('v'), v = Object.hasOwn(V, nom || '') ? V[nom] : null;
  const a = jour(p.get('in')), b = jour(p.get('out')), g = Number(p.get('g') || 2);
  if (!v) return err('villa');
  if (a === null || b === null || !Number.isInteger(g) || g < 1 || g > v.maxg) return err('param');
  const bali = new Date(Date.now() + 8 * 3600000), auj = Date.UTC(bali.getUTCFullYear(), bali.getUTCMonth(), bali.getUTCDate());
  const n = Math.round((b - a) / JOUR);
  if (a < auj || a > auj + 730 * JOUR || n < 1 || n > MAXN) return err('dates');

  const cache = caches.default, key = new Request(new URL(`/api/sejour?c=2&v=${nom}&in=${p.get('in')}&out=${p.get('out')}&g=${g}`, request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;

  // Chambres : une chambre se loue pour 2 personnes ; au-delà, on montre quand même le prix « à partir de » d'une chambre.
  const gr = Math.min(g, 2), deux = v.rooms.length && g > gr;
  const [jf, jb, rf, rb] = await Promise.all([lire(v, a, n, g, '1'), lire(v, a, n, g, ''),
    deux ? lire(v, a, n, gr, '1') : null, deux ? lire(v, a, n, gr, '') : null]);
  if (!jf && !jb) return err('beds24', 502);
  const out = { n, villa: null, room: null, etat: 'ok', min: null };
  out.villa = offre(prix(jf, v.villa), prix(jb, v.villa));
  let best = null; // chambre la moins chère (tarif flexible), avec son non remboursable
  for (const id of v.rooms) {
    const o = deux ? offre(prix(rf, id), prix(rb, id)) : offre(prix(jf, id), prix(jb, id));
    if (o && (!best || o.total < best.total)) best = o;
  }
  out.room = best;
  if (!out.villa) {
    const j = jf || jb;
    if (libre(j, v.villa) && n < MAXN) { // villa libre mais pas de prix : séjour minimum plus long ?
      const ns = Array.from({ length: SONDE }, (_, k) => n + k + 1).filter(x => x <= MAXN);
      const rep = await Promise.all(ns.map(x => lire(v, a, x, g, '1')));
      const k = rep.findIndex(r => prix(r, v.villa));
      if (k >= 0) { out.etat = 'min'; out.min = ns[k]; }
      else out.etat = 'full';
    } else out.etat = 'full';
  }
  const res = new Response(JSON.stringify(out), { headers: { ...H, 'Cache-Control': `public, max-age=${TTL}` } });
  waitUntil(cache.put(key, res.clone()));
  return res;
}
