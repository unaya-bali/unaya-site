// Anti-robots : délivre un jeton signé contenant l'heure d'ouverture de la page.
// site.js le place dans chaque formulaire (champ caché t_ok) ; /api/form vérifie la signature
// et refuse en silence un envoi fait moins de 3 secondes après (ou sans jeton valide).
// L'espace voyageur de l'ERP (ERP_ORIGIN) peut aussi le demander (CORS précis, 11/12/2026).
import { formSign } from '../../lib/formtoken.js';
import { corsHeaders, preflight } from '../../lib/cors.js';

export async function onRequestGet({ request, env }) {
  const t = String(Date.now());
  const s = await formSign(env, t);
  return new Response(JSON.stringify({ t: `${t}.${s}` }), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...corsHeaders(request) },
  });
}
export const onRequestOptions = ({ request }) => preflight(request);
