// Chiffres « voyageurs accueillis » et « nationalités » affichés sur le site, mis à jour tout seuls (Seb, 17/12/2026).
// Base fixe = les 2 anciennes propriétés RODA (jamais lues par le site) : rapports « par pays » Beds24 envoyés par Seb
// le 17/12/2026, 01/07 → 18/12/2026, Nouveau + Confirmé : SUMA Bali 343354 = 214 voyageurs, Yuga Nyanyi 343328 = 52.
// Pays connus dans ces rapports (22) : ci-dessous. À mettre à jour avec une nouvelle capture tant que des réservations
// Airbnb de SUMA arrivent encore sur 343354 (jusqu'au 31/03/2027).
// On y ajoute, en direct, les voyageurs DÉJÀ ARRIVÉS depuis le 01/07/2026 dans les 3 propriétés UNAYA (359816 Yuga,
// 359817 Suma, 359818 Rumah Jambu), réservations confirmées ou nouvelles. Lecture seule de l'API Beds24 v2. Cache 6 h.
const BASE = { guests: 214 + 52, from: '2026-07-01',
  countries: ['DE', 'NL', 'GB', 'FR', 'ES', 'ID', 'AU', 'PL', 'SA', 'TR', 'SG', 'UA', 'IT', 'JP', 'NP', 'AT', 'CH', 'BE', 'KH', 'DK', 'AE', 'TH'] };
const PROPS = ['359816', '359817', '359818'];
const TTL = 6 * 3600;

async function token(env) {
  if (env.BEDS24_TOKEN) return env.BEDS24_TOKEN;
  if (!env.BEDS24_REFRESH_TOKEN) throw new Error('no token');
  const t = await fetch('https://beds24.com/api/v2/authentication/token', { headers: { refreshToken: env.BEDS24_REFRESH_TOKEN } });
  if (!t.ok) throw new Error('token ' + t.status);
  return (await t.json()).token;
}

async function compute(env) {
  const tk = await token(env);
  const today = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10); // heure de Bali
  const seen = new Set(), countries = new Set(BASE.countries), liveC = new Set();
  let guests = 0, bookings = 0;
  for (let pageNo = 1; pageNo <= 20; pageNo++) {
    const q = new URLSearchParams({ arrivalFrom: BASE.from, arrivalTo: today, page: String(pageNo) });
    PROPS.forEach(p => q.append('propertyId', p));
    ['confirmed', 'new'].forEach(s => q.append('status', s));
    const r = await fetch('https://beds24.com/api/v2/bookings?' + q, { headers: { token: tk } });
    if (!r.ok) throw new Error('bookings ' + r.status);
    const j = await r.json();
    for (const b of (Array.isArray(j.data) ? j.data : [])) {
      if (!b || seen.has(b.id) || !PROPS.includes(String(b.propertyId))) continue;
      if (['cancelled', 'black', 'inquiry', 'request'].includes(String(b.status).toLowerCase())) continue;
      seen.add(b.id); bookings++;
      guests += Math.max(1, (Number(b.numAdult) || 0) + (Number(b.numChild) || 0));
      const c = String(b.country2 || '').trim().toUpperCase();
      if (/^[A-Z]{2}$/.test(c)) { countries.add(c); liveC.add(c); }
    }
    if (!(j.pages && j.pages.nextPageExists)) break;
  }
  return { guests: BASE.guests + guests, countries: countries.size, added: { since: BASE.from, bookings, guests, countriesSeen: liveC.size, newCountries: [...liveC].filter(c => !BASE.countries.includes(c)) } };
}

export async function onRequestGet({ request, env, waitUntil }) {
  const cache = caches.default;
  const key = new Request(new URL('/api/stats?v=2', request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;
  let data, ok = true;
  try { data = await compute(env); } catch (e) { ok = false; data = { guests: 288, countries: BASE.countries.length, error: String(e.message || e).slice(0, 60) }; }
  const res = new Response(JSON.stringify({ updated: new Date().toISOString(), ...data }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': `public, max-age=${ok ? TTL : 300}` },
  });
  if (ok) waitUntil(cache.put(key, res.clone()));
  return res;
}
