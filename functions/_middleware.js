// Redirige l'ancienne adresse (unaya-site.pages.dev) et www vers le domaine principal unayabali.com.
// Les fonctions de paiement (/api/pay/...) ne sont pas redirigées, pour ne pas casser Beds24 / Midtrans pendant la transition.
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const h = url.hostname;
  if ((h === 'unaya-site.pages.dev' || h === 'www.unayabali.com') && !url.pathname.startsWith('/api/')) {
    url.hostname = 'unayabali.com';
    return Response.redirect(url.toString(), 301);
  }
  // Ancienne adresse de l'annonce de Bingin (renommée « Heart of Bingin Villa » le 10/12/2026)
  const MOVED = {
    '/villas-for-sale/senara-oasis-bingin': '/villas-for-sale/heart-of-bingin-villa/',
    '/fr/villas-a-vendre/senara-oasis-bingin': '/fr/villas-a-vendre/heart-of-bingin-villa/',
  };
  const to = MOVED[url.pathname.replace(/\/(index\.html)?$/, '')];
  if (to) return Response.redirect('https://unayabali.com' + to, 301);
  return next();
}
