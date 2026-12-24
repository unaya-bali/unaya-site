// Redirige l'ancienne adresse (unaya-site.pages.dev) et www vers le domaine principal unayabali.com.
// Les fonctions de paiement (/api/pay/...) ne sont pas redirigées, pour ne pas casser Beds24 / Midtrans pendant la transition.

// Jeu « Devine le prix » (24/12/2026) : page privée. Lien d'accès : /jeu/?cle=… (la clé n'est pas ici, seulement son empreinte).
// Sans la clé → page 404. Pour ouvrir le jeu à tout le monde : enlever l'appel à jeu() plus bas.
const JEU_HASH = '2c2b5b1355c500df0f3ba8a7e375283cae8e3355b36ca8da675c8bba254d9cb3';
async function cleOk(k) {
  if (!k) return false;
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(k));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('') === JEU_HASH;
}
async function jeu(request, url, next) {
  const k = url.searchParams.get('cle');
  const c = ((request.headers.get('Cookie') || '').match(/(?:^|;\s*)unaya_jeu=([a-z0-9]+)/) || [])[1];
  const parLien = await cleOk(k);
  if (!parLien && !(await cleOk(c))) return next(new Request(url.origin + '/page-introuvable/'));
  const r = await next();
  const out = new Response(r.body, r);
  out.headers.set('X-Robots-Tag', 'noindex, nofollow');
  out.headers.set('Referrer-Policy', 'same-origin');
  out.headers.set('Cache-Control', /\.jpg$/.test(url.pathname) ? 'private, max-age=86400' : 'private, no-store');
  if (parLien) out.headers.append('Set-Cookie', `unaya_jeu=${k}; Path=/jeu; Max-Age=7776000; Secure; SameSite=Lax`);
  return out;
}

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const h = url.hostname;
  if ((h === 'unaya-site.pages.dev' || h === 'www.unayabali.com') && !url.pathname.startsWith('/api/')) {
    url.hostname = 'unayabali.com';
    return Response.redirect(url.toString(), 301);
  }
  let chemin = url.pathname;
  try { for (let i = 0; i < 5; i++) chemin = decodeURIComponent(chemin); } catch (e) { /* adresse mal formée : on garde ce qui est décodé */ }
  if (/[\\/]jeu([\\/.]|$)/i.test(chemin)) return jeu(request, url, next);
  // Ancienne adresse de l'annonce de Bingin (renommée « Heart of Bingin Villa » le 10/12/2026)
  const MOVED = {
    '/villas-for-sale/senara-oasis-bingin': '/villas-for-sale/heart-of-bingin-villa/',
    '/fr/villas-a-vendre/senara-oasis-bingin': '/fr/villas-a-vendre/heart-of-bingin-villa/',
  };
  const to = MOVED[url.pathname.replace(/\/(index\.html)?$/, '')];
  if (to) return Response.redirect('https://unayabali.com' + to, 301);
  return next();
}
