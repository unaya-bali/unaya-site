// Redirige l'ancienne adresse (unaya-site.pages.dev) et www vers le domaine principal unayabali.com.
// Les fonctions de paiement (/api/pay/...) ne sont pas redirigées, pour ne pas casser Beds24 / Midtrans pendant la transition.

// Jeux (24/12/2026) : /jeu/ et 7 jeux sont publics, accord de Seb (« Trouve l'erreur » = /jeu/annonce/, ajouté le 24/12 à 18 h).
// Reste privé, avec une clé dans le lien (?cle=…, ici seulement son empreinte) : /jeu/tresor/ (voyageurs dans la villa).
// /jeu/menage/ et /jeu/arnaque/ : publics depuis le 26/12/2026 (accord de Seb), mais pas sur la page des jeux ni dans Google (noindex).
// Sans la clé → page 404. JEU_HASH = clé générale de Seb.
const JEU_HASH = '2c2b5b1355c500df0f3ba8a7e375283cae8e3355b36ca8da675c8bba254d9cb3';
// Chasse au trésor : 2e clé, imprimée sur les cartes QR des villas. Elle n'ouvre que /jeu/tresor/, pas les autres jeux.
// NE PAS LA CHANGER : les cartes déjà imprimées ne marcheraient plus.
const INVITES = {
  tresor: '45b023b02a03b5594ebc1546533a07a91e41a685e99e34a155dc944b37c1c7d4',
};
async function cleOk(k, hash) {
  if (!k) return false;
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(k));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('') === hash;
}
async function jeu(request, url, chemin, next) {
  const k = url.searchParams.get('cle');
  const cookies = request.headers.get('Cookie') || '';
  const c = (cookies.match(/(?:^|;\s*)unaya_jeu=([a-z0-9]+)/) || [])[1];
  const parLien = await cleOk(k, JEU_HASH);
  let ouvert = parLien || (await cleOk(c, JEU_HASH));
  let invite = false;
  const seul = (url.pathname.match(/^\/jeu\/(tresor)\//) || [])[1];
  if (seul && chemin === url.pathname) { // même si le visiteur a déjà la clé générale : le lien qu'il partage reprend la clé réservée
    const t = (cookies.match(new RegExp('(?:^|;\\s*)unaya_' + seul + '=([a-z0-9]+)')) || [])[1];
    invite = await cleOk(k, INVITES[seul]);
    ouvert = ouvert || invite || (await cleOk(t, INVITES[seul]));
  }
  if (!ouvert) return next(new Request(url.origin + '/page-introuvable/'));
  const r = await next();
  const out = new Response(r.body, r);
  out.headers.set('X-Robots-Tag', 'noindex, nofollow');
  out.headers.set('Referrer-Policy', 'same-origin');
  out.headers.set('Cache-Control', /\.jpg$/.test(url.pathname) ? 'private, max-age=86400' : 'private, no-store');
  if (parLien) out.headers.append('Set-Cookie', `unaya_jeu=${k}; Path=/jeu; Max-Age=7776000; Secure; SameSite=Lax`);
  if (invite) out.headers.append('Set-Cookie', `unaya_${seul}=${k}; Path=/jeu/${seul}; Max-Age=7776000; Secure; SameSite=Lax`);
  return out;
}

// « Votre villa dans 5 ans » et « Les nuits du jeudi » : privé le temps des essais (27/12/2026), avec la clé générale de Seb. À enlever quand il dit d'ouvrir.
async function prive(request, url, next) {
  const k = url.searchParams.get('cle');
  const c = ((request.headers.get('Cookie') || '').match(/(?:^|;\s*)unaya_prive=([a-z0-9]+)/) || [])[1];
  const parLien = await cleOk(k, JEU_HASH);
  if (!parLien && !(await cleOk(c, JEU_HASH))) return next(new Request(url.origin + '/page-introuvable/'));
  const r = await next();
  const out = new Response(r.body, r);
  out.headers.set('X-Robots-Tag', 'noindex, nofollow');
  out.headers.set('Referrer-Policy', 'same-origin');
  out.headers.set('Cache-Control', 'private, no-store');
  if (parLien) out.headers.append('Set-Cookie', `unaya_prive=${k}; Path=/; Max-Age=7776000; Secure; HttpOnly; SameSite=Lax`);
  return out;
}

// « L'école Unaya » (/sekolah/, 27/12/2026) : leçons pour l'équipe. Clé réservée à l'équipe (n'ouvre que cette page) ; la clé générale de Seb marche aussi.
const EQUIPE_HASH = '40c46065a63d2056232d096f3ee7113aa9aafcbf0c76215835224e592d74009e';
async function sekolah(request, url, next) {
  const k = url.searchParams.get('cle');
  const c = ((request.headers.get('Cookie') || '').match(/(?:^|;\s*)unaya_sekolah=([a-z0-9]+)/) || [])[1];
  const bonne = async (x) => (await cleOk(x, EQUIPE_HASH)) || (await cleOk(x, JEU_HASH));
  const parLien = await bonne(k);
  if (!parLien && !(await bonne(c))) return next(new Request(url.origin + '/page-introuvable/'));
  const r = await next();
  const out = new Response(r.body, r);
  out.headers.set('X-Robots-Tag', 'noindex, nofollow');
  out.headers.set('Referrer-Policy', 'same-origin');
  out.headers.set('Cache-Control', 'private, no-store');
  if (parLien) out.headers.append('Set-Cookie', `unaya_sekolah=${k}; Path=/sekolah; Max-Age=31536000; Secure; HttpOnly; SameSite=Lax`);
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
  if (/[\\/]jeu([\\/.]|$)/i.test(chemin) && /[\\/](tresor)([\\/.]|$)/i.test(chemin)) return jeu(request, url, chemin, next);
  if (/[\\/]sekolah([\\/.]|$)/i.test(chemin)) return sekolah(request, url, next);
  if (/[\\/](villa-in-5-years|villa-dans-5-ans|thursday-nights|nuits-du-jeudi)([\\/.]|$)/i.test(chemin)) return prive(request, url, next);
  // Scanner de contrat : passé de /jeu/contrat/ (privé, essais) à la partie propriétaires, public (accord de Seb du 26/12/2026)
  if (/^\/jeu\/contrat(\/|$)/.test(url.pathname)) return Response.redirect('https://unayabali.com' + (url.searchParams.get('lang') === 'fr' ? '/fr/proprietaires/verifier-mon-contrat/' : '/owners/contract-check/'), 301);
  // Ancienne adresse de l'annonce de Bingin (renommée « Heart of Bingin Villa » le 10/12/2026)
  const MOVED = {
    '/villas-for-sale/senara-oasis-bingin': '/villas-for-sale/heart-of-bingin-villa/',
    '/fr/villas-a-vendre/senara-oasis-bingin': '/fr/villas-a-vendre/heart-of-bingin-villa/',
  };
  const to = MOVED[url.pathname.replace(/\/(index\.html)?$/, '')];
  if (to) return Response.redirect('https://unayabali.com' + to, 301);
  return next();
}
