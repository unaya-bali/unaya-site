// Anti-robots : délivre un jeton signé contenant l'heure d'ouverture de la page.
// site.js le place dans chaque formulaire (champ caché t_ok) ; /api/form vérifie la signature
// et refuse en silence un envoi fait moins de 3 secondes après (ou sans jeton valide).
import { formSign } from '../../lib/formtoken.js';

export async function onRequestGet({ env }) {
  const t = String(Date.now());
  const s = await formSign(env, t);
  return new Response(JSON.stringify({ t: `${t}.${s}` }), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}
