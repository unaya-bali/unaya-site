// Jeton anti-robots des formulaires : "horodatage.signature" (HMAC-SHA256, clé serveur jamais visible).
// Clé : FORM_SECRET si défini dans Cloudflare, sinon dérivée de RESEND_API_KEY (déjà présente).
// Si aucune des deux n'existe, pas de clé : tout jeton est refusé (jamais de clé devinable).
const enc = new TextEncoder();
const secret = env => env.FORM_SECRET || env.RESEND_API_KEY || '';
async function key(env) {
  const raw = 'form-token:' + secret(env);
  return crypto.subtle.importKey('raw', enc.encode(raw), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
}
export async function formSign(env, t) {
  const sig = await crypto.subtle.sign('HMAC', await key(env), enc.encode(String(t)));
  return [...new Uint8Array(sig)].slice(0, 16).map(b => b.toString(16).padStart(2, '0')).join('');
}
// Renvoie l'âge du jeton en ms, ou -1 s'il est absent / faux.
export async function formTokenAge(env, tok) {
  const m = /^(\d{13})\.([0-9a-f]{32})$/.exec(String(tok || ''));
  if (!m || !secret(env)) return -1;
  if ((await formSign(env, m[1])) !== m[2]) return -1;
  return Date.now() - Number(m[1]);
}
