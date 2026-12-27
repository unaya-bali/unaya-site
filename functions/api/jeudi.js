// « Les nuits du jeudi » (27/12/2026) : nuits encore libres des 7 prochains jours, une villa par appel (?v=yuga|suma|rj).
// Prix lus dans l'API publique Beds24 (le moins cher = tarif non remboursable du site, taxe comprise). Lecture seule.
// Prix minimum par nuit donnés par Seb le 27/12/2026 : le code n'est proposé que si le prix final reste au-dessus.
const V = {
  yuga: { prop: '359816', min: 600000, rooms: { 741880: 'Room 1 · Twin', 741881: 'Room 2 · King', 741882: 'Room 3 · King', 741883: 'Room 4 · King' } },
  suma: { prop: '359817', min: 900000, rooms: { 741885: 'Room 1 · King / Twin', 741886: 'Room 2 · King / Twin', 741887: 'Room 3 · King', 741888: 'Room 4 · King', 741889: 'Room 5 · King' } },
  rj: { prop: '359818', min: 850000, rooms: { 741890: '' } },
};
// Codes de réduction Beds24 utilisables, du plus fort au plus faible. Ajouter ici un code seulement après l'avoir créé dans Beds24.
const CODES = [{ code: 'THURSDAY10', pct: 10 }, { code: 'RESA+5', pct: 5 }]; // THURSDAY10 : emplacement 4 des 3 propriétés, créé le 27/12/2026 (accord de Seb)
const TTL = 900, JOUR = 86400000, MAXN = 5;
const iso = d => d.toISOString().slice(0, 10), ymd = d => iso(d).replace(/-/g, '');

export function prixJeudi(total, nuits, min) { // total Beds24 pour le séjour → prix après code, jamais sous le minimum
  for (const { code, pct } of CODES) {
    const t = Math.round(total * (100 - pct)) / 100;
    if (t / nuits >= min) return { total: Math.round(t), code, pct };
  }
  return { total: Math.round(total), code: '', pct: 0 };
}

async function lire(v) {
  const bali = new Date(Date.now() + 8 * 3600000); // on commence demain (heure de Bali) : pas d'arrivée le jour même
  const d1 = Date.UTC(bali.getUTCFullYear(), bali.getUTCMonth(), bali.getUTCDate()) + JOUR;
  const jours = Array.from({ length: 7 }, (_, i) => ({ d: iso(new Date(d1 + i * JOUR)), libre: false }));
  let reste = jours.map((_, i) => i), lus = 0;
  for (let n = 1; n <= MAXN && reste.length; n++) {
    const rep = await Promise.all(reste.map(i => fetch('https://api.beds24.com/json/getAvailabilities', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ checkIn: ymd(new Date(d1 + i * JOUR)), lastNight: ymd(new Date(d1 + (i + n - 1) * JOUR)), propId: v.prop, numAdult: '2' }),
    }).then(r => (r.ok ? r.json() : null)).catch(() => null)));
    const suite = [];
    rep.forEach((j, k) => {
      const i = reste[k];
      if (!j || j.error) return;
      lus++;
      let best = null, ouvert = false;
      for (const id of Object.keys(v.rooms)) {
        const x = j[id];
        if (!x || !(Number(x.roomsavail) > 0)) continue;
        ouvert = true;
        const p = Number(x.price);
        if (p > 0 && (!best || p < best.p)) best = { p, id };
      }
      if (best) {
        const t = prixJeudi(best.p, n, v.min);
        jours[i] = { d: jours[i].d, libre: true, n, room: best.id, nom: v.rooms[best.id], avant: Math.round(best.p), ...t };
      } else if (ouvert) suite.push(i); // libre, mais séjour minimum plus long
    });
    reste = suite;
  }
  return lus ? { prop: v.prop, jours } : null;
}

export async function onRequestGet({ request, waitUntil }) {
  const nom = new URL(request.url).searchParams.get('v'), v = Object.hasOwn(V, nom || '') ? V[nom] : null;
  if (!v) return new Response('{"error":"villa"}', { status: 400, headers: { 'Content-Type': 'application/json' } });
  const cache = caches.default, key = new Request(new URL('/api/jeudi?c=2&v=' + nom, request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;
  const [data, fx] = await Promise.all([lire(v).catch(() => null), fetch('https://open.er-api.com/v6/latest/USD').then(r => r.json()).then(j => ({ EUR: j.rates.EUR / j.rates.IDR, USD: 1 / j.rates.IDR, AUD: j.rates.AUD / j.rates.IDR })).catch(() => null)]);
  if (!data) return new Response('{"error":"beds24"}', { status: 502, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  const res = new Response(JSON.stringify({ lu: new Date().toISOString(), fx, ...data }), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': `public, max-age=${TTL}`, 'X-Robots-Tag': 'noindex' } });
  waitUntil(cache.put(key, res.clone()));
  return res;
}
