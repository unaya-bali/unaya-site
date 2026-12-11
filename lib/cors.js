// Espace voyageur de l'ERP (11/12/2026) : seule origine extérieure autorisée à lire les réponses de
// /api/form-token et /api/form (CORS précis, jamais « * »).
export const ERP_ORIGIN = 'https://web-production-5f236.up.railway.app';
export const isErp = request => request.headers.get('Origin') === ERP_ORIGIN;
export function corsHeaders(request) {
  return isErp(request) ? { 'Access-Control-Allow-Origin': ERP_ORIGIN, 'Vary': 'Origin' } : { 'Vary': 'Origin' };
}
export function preflight(request) {
  if (!isErp(request)) return new Response(null, { status: 403 });
  return new Response(null, { status: 204, headers: { ...corsHeaders(request), 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
}
// Envoi d'un formulaire depuis une page d'un AUTRE site (ni unayabali.com, ni ses aperçus, ni l'ERP) : refusé.
// (Une requête sans en-tête Origin reste acceptée comme avant.)
export function foreignOrigin(request) {
  const o = request.headers.get('Origin');
  if (!o || o === 'null') return false;
  if (o === ERP_ORIGIN || o === new URL(request.url).origin) return false;
  let h = ''; try { h = new URL(o).hostname; } catch { return true; }
  return !(h === 'unayabali.com' || h === 'www.unayabali.com' || h === 'unaya-site.pages.dev' || h.endsWith('.unaya-site.pages.dev'));
}
