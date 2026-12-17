// Cloudflare Pages Function : reçoit les formulaires du site et les envoie par e-mail via Resend.
// Variables à définir dans Cloudflare Pages > Settings > Environment variables :
//   RESEND_API_KEY  (clé API Resend — à saisir par vous, jamais dans le code)
//   FORM_TO         (destinataire, ex. info@unayabali.com)
//   FORM_FROM       (expéditeur vérifié dans Resend, ex. "Site Unaya <site@unayabali.com>")
import { signOrder, describe } from '../../lib/svc.js';
import { formTokenAge } from '../../lib/formtoken.js';
import { isErp, corsHeaders, preflight, foreignOrigin } from '../../lib/cors.js';

export const onRequestOptions = ({ request }) => preflight(request);

// Depuis l'espace voyageur de l'ERP : réponses en JSON (avec CORS) au lieu de la redirection vers « Merci ».
export async function onRequestPost(ctx) {
  const { request } = ctx;
  if (foreignOrigin(request)) return new Response('Forbidden', { status: 403, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Vary': 'Origin' } });
  const r = await handle(ctx);
  if (!isErp(request)) return r;
  const ok = r.status === 303;
  const error = ok ? undefined : await r.text();
  return new Response(JSON.stringify(ok ? { ok: true } : { ok: false, error }), { status: ok ? 200 : r.status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...corsHeaders(request) } });
}

async function handle({ request, env }) {
  const data = await request.formData();
  const lang = data.get('lang') === 'en' ? 'en' : 'fr';
  const thanks = lang === 'en' ? '/thank-you/' : '/fr/merci/';
  // Refus anti-robot : redirection silencieuse vers « Merci » (site) ; JSON {ok:false} pour l'ERP.
  const refuse = () => isErp(request) ? new Response('rejected', { status: 400 }) : Response.redirect(new URL(thanks, request.url), 303);
  // Demande depuis l'espace voyageur de l'ERP : source = guest_portal + n° de réservation Beds24
  const portal = String(data.get('source') || '') === 'guest_portal';
  const resa = portal ? String(data.get('reservation') || '').replace(/[^0-9A-Za-z-]/g, '').slice(0, 30) : '';
  // Anti-spam : champ caché rempli = robot
  if (String(data.get('site_web') || '').trim()) return refuse();
  // Anti-spam 2 : jeton signé par le serveur (/api/form-token, posé par site.js à l'ouverture de la page).
  // Absent, faux, envoyé moins de 3 s après l'ouverture ou vieux de plus de 2 jours = robot (refus silencieux).
  const age = await formTokenAge(env, data.get('t_ok'));
  if (age < 3000 || age > 2 * 86400000) return refuse();
  // Anti-spam 3 : fausse adresse imitant notre domaine (ex. search-unayabali.com) = arnaque
  const mail = String(data.get('e_mail') || data.get('email') || '').toLowerCase();
  const dom = mail.split('@')[1] || '';
  if (dom.includes('unayabali') && dom !== 'unayabali.com') return refuse();
  // Case anti-robot Cloudflare Turnstile (active dès que TURNSTILE_SECRET est défini dans Cloudflare)
  if (env.TURNSTILE_SECRET) {
    const fd = new FormData();
    fd.append('secret', env.TURNSTILE_SECRET);
    fd.append('response', String(data.get('cf-turnstile-response') || ''));
    const ip = request.headers.get('CF-Connecting-IP'); if (ip) fd.append('remoteip', ip);
    const v = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: fd }).then(r => r.json()).catch(() => ({ success: false }));
    if (!v.success) return new Response(lang === 'en' ? 'Please tick the anti-robot box, then send the form again.' : 'Merci de cocher la case anti-robot, puis renvoyez le formulaire.', { status: 400, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  const msgAll = [...data.values()].map(String).join(' ').toLowerCase();
  const spammy = /(search ?index|searchregister|seo |backlink|rank(ing)? (on|in) google|crypto|casino|bitcoin|guest post)/.test(msgAll);

  const svc = data.get('service_demande');
  const isEstim = data.get('type_demande') === 'estimation';
  const pick = (re) => { for (const [k, v] of data.entries()) if (re.test(k) && typeof v === 'string' && v) return v; return ''; };
  const formName = isEstim ? `Estimation revenus — ${pick(/^(zone|area)$/)} · ${pick(/chambres|bedrooms/)} ch. · ${pick(/^(e_mail|email)$/)} (${lang})`
    : svc ? `Service voyageur — ${svc} (${lang})`
    : /^diagnostic/i.test(String(data.get('form-name') || '')) ? `Diagnostic — ${String(data.get('villa') || '?').slice(0, 80)} (${lang})`
    : String(data.get('form-name') || 'formulaire');
  const skip = new Set(['form-name', 'site_web', 'lang', 't_ok', 'cf-turnstile-response', 'type_demande', 'source', 'reservation']);
  const rows = [];
  const attachments = [];
  let attBytes = 0;
  for (const [k, v] of data.entries()) {
    if (skip.has(k)) continue;
    if (typeof v === 'object' && v && 'arrayBuffer' in v) {
      // Fichier joint (photos de la demande d'estimation) : 5 fichiers / 10 Mo maximum
      if (!v.size || attachments.length >= 5 || attBytes + v.size > 10 * 1024 * 1024) continue;
      attBytes += v.size;
      const buf = new Uint8Array(await v.arrayBuffer());
      let bin = ''; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
      attachments.push({ filename: String(v.name || `photo-${attachments.length + 1}.jpg`).slice(0, 100), content: btoa(bin) });
      continue;
    }
    const val = String(v).slice(0, 5000);
    rows.push(`<tr><td style="padding:6px 12px;color:#5A3552;vertical-align:top"><b>${esc(k)}</b></td><td style="padding:6px 12px">${esc(val).replace(/\n/g, '<br>')}</td></tr>`);
  }
  // Location de scooter : passeport obligatoire (contrôle aussi côté serveur)
  if (svc === 'scooter' && !attachments.length) return new Response(lang === 'en' ? 'Please add a photo of the passport (take a photo or choose a file), then send the form again.' : 'Merci d\'ajouter une photo du passeport (prenez une photo ou choisissez un fichier), puis renvoyez le formulaire.', { status: 400, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  const replyTo = String(data.get('e_mail') || data.get('email') || '');
  // Services voyageurs et excursions : bouton « Créer le lien de paiement » (lien Xendit en un clic, après vérification des disponibilités)
  let payBtn = '';
  const svcKey = svc ? String(svc) : (/^experiences/i.test(String(data.get('form-name') || '')) ? 'experiences' : '');
  if (svcKey && env.XENDIT_SECRET_KEY && !spammy) {
    const { amount, desc } = describe(svcKey, data, lang);
    const order = { s: svcKey, d: desc, a: amount, n: pick(/^(nom|name)$/), e: replyTo, w: pick(/whatsapp|telephone/), l: lang, t: Date.now(), ...(portal ? { src: 'guest_portal', r: resa } : {}) };
    const tok = await signOrder(env, order);
    const url = new URL(`/api/svc/paylink?d=${tok.d}&sig=${tok.sig}`, request.url).toString();
    payBtn = `<p style="margin:24px 0"><a href="${url}" style="display:inline-block;margin:6px 0;background:#3F2A3A;color:#F7F2EE;padding:14px 22px;text-decoration:none;font-weight:bold;border-radius:4px;line-height:1.2">Préparer le lien de paiement</a></p><p style="color:#5A4E54;font-size:13px">Après avoir vérifié la disponibilité : le bouton ouvre une page où vous vérifiez et pouvez modifier le montant${amount ? ' (proposé : ' + amount.toLocaleString('fr-FR') + ' IDR)' : ''}, puis le lien Xendit est créé et envoyé au client par e-mail.</p>`;
  }
  const top = portal ? `<p style="margin:0 0 12px;padding:12px 16px;background:#F3E9E2;border-left:4px solid #D2A48C;font-size:16px"><strong>Demande depuis l'espace voyageur — réservation #${esc(resa || '?')}</strong></p>` : '';
  const html = `<div style="font-family:Arial,sans-serif;color:#2E2429">${top}<h2 style="color:#3F2A3A">Nouvelle demande — ${esc(formName)}</h2><table style="border-collapse:collapse">${rows.join('')}</table>${payBtn}<p style="color:#8B5A46">Envoyé depuis unayabali.com</p></div>`;

  if (!env.RESEND_API_KEY) return new Response('Formulaire non configuré (RESEND_API_KEY manquante).', { status: 500 });
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.FORM_FROM || 'Site Unaya <site@unayabali.com>',
      to: [env.FORM_TO || 'info@unayabali.com'],
      subject: `${spammy ? '[Spam probable] ' : ''}${portal ? `[Espace voyageur #${resa || '?'}] ` : ''}${isEstim ? '[Estimation revenus]' : (/^terrain/i.test(formName) ? ((data.get('type_de_visite') || data.get('viewing_type')) ? '[Visite terrain]' : '[Terrain]') : /^(arawa|villasavendre)/i.test(formName) ? ((data.get('type_de_visite') || data.get('viewing_type')) ? '[Visite villa]' : '[Villa à vendre]') : /^experiences/i.test(formName) ? '[Excursion]' : /^diagnostic/i.test(formName) ? '[Diagnostic prospect]' : '[Site]')} ${formName}`,
      html: attachments.length ? html.replace('</table>', `</table><p>${attachments.length} photo(s) en pièce jointe.</p>`) : html,
      ...(attachments.length ? { attachments } : {}),
      ...(replyTo.includes('@') ? { reply_to: replyTo } : {}),
    }),
  });
  if (!r.ok) return new Response(lang === 'en' ? 'Sorry, your message could not be sent. Please email info@unayabali.com.' : "Désolé, votre message n'a pas pu être envoyé. Écrivez-nous à info@unayabali.com.", { status: 502 });
  return Response.redirect(new URL(thanks, request.url), 303);
}
function esc(s) { return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
