// Étape 1 : Beds24 (Passerelle personnalisée) envoie ici le client après sa réservation.
// Réglage Beds24 : URL = https://<site>/api/pay/start   Post data = bookid=[BOOKID]&amount=[PAYMENTAMOUNT]
// On vérifie la réservation, on crée la transaction Midtrans (Snap) et on redirige le client vers la page de paiement.
import { snapUrl, midAuth, getBooking, isProd, isLive, UNAYA_PROPS, page, provider, xenAuth, amountDue, validBookId } from '../../../lib/pay.js';

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const form = request.method === 'POST' ? await request.formData() : url.searchParams;
  const l = String(form.get('lang') || request.headers.get('Accept-Language') || '').toLowerCase();
  const lang = l.startsWith('fr') ? 'fr' : 'en';
  const T = lang === 'en'
    ? { err: 'Payment unavailable', msg: 'We could not start the payment. Please contact us at info@unayabali.com — your booking is kept.' }
    : { err: 'Paiement indisponible', msg: "Nous n'avons pas pu lancer le paiement. Écrivez-nous à info@unayabali.com — votre réservation est conservée." };
  // Code d'erreur affiché en petit (aucune donnée secrète) pour le diagnostic
  const fail = (code, status) => page(lang, T.err, T.msg + `<br><small style="color:#8a7d76">Code : ${String(code).replace(/[<>&"]/g, '')}</small>`, status);

  // Numéro de réservation : chiffres uniquement, > 0 (bookid=0, vide, « abc », « 12abc » → refusé, aucune facture).
  const bookId = String(form.get('bookid') || '').trim();
  let amount = 0; // le montant vient TOUJOURS de Beds24, jamais du navigateur
  const prov = provider(env);
  if (!validBookId(bookId) || (prov === 'midtrans' ? !env.MIDTRANS_SERVER_KEY : !env.XENDIT_SECRET_KEY)) return fail('E1', 400);

  let guest = {};
  try {
    const b = await getBooking(env, bookId);
    if (b && String(b.id) !== bookId) return fail('E9', 400); // jamais le montant d'une autre réservation
    if (b) {
      // Beds24 garde la réservation « cancelled » tant que la passerelle n'a pas confirmé le paiement : c'est normal.
      if (!UNAYA_PROPS.has(String(b.propertyId))) return fail('E2-' + b.propertyId + '-' + b.status, 400);
      const dep = String(b.departure || '');
      if (dep && dep < new Date().toISOString().slice(0, 10)) return fail('E7', 400); // séjour déjà passé
      // Le montant est calculé ici à partir de Beds24 (acompte, solde ou 100 %), jamais pris tel quel depuis le navigateur.
      const due = amountDue(b, Number(env.DEPOSIT_PERCENT || 30), new Date(), Number(env.NONREF_OFFER_ID || 2)); // offre non remboursable : 100 %
      if (due.kind === 'none') return fail('E10', 400); // aucun total dans Beds24 : on ne devine pas le montant
      if (due.amount < 1000) return fail('E8', 400); // déjà entièrement payée
      amount = due.amount;
      guest = { first_name: b.firstName || '', last_name: b.lastName || '', email: b.email || '', phone: b.phone || b.mobile || '' };
    } else if (isLive(env) || env.BEDS24_TOKEN || env.BEDS24_REFRESH_TOKEN) {
      return fail('E3', 400); // réservation introuvable (ou Beds24 non vérifiable en mode réel) : aucune facture
    } else {
      amount = Number(env.TEST_AMOUNT || 100000); // mode test sans API Beds24 : montant fictif
    }
  } catch (e) {
    return fail('E4 ' + (e && e.message || ''), 502);
  }
  if (amount < 1000) return fail('E5', 400);

  const orderId = `UNAYA-${bookId}-${Date.now().toString(36)}`;
  const finish = `${url.origin}${lang === 'en' ? '/payment/' : '/fr/paiement/'}?bookid=${bookId}`;
  if (prov === 'xendit') {
    // Facture Xendit (cartes, QRIS, virements, e-wallets selon les moyens activés sur le compte)
    const x = await fetch('https://api.xendit.co/v2/invoices', {
      method: 'POST',
      headers: { Authorization: xenAuth(env), 'Content-Type': 'application/json' },
      body: JSON.stringify({
        external_id: orderId,
        amount,
        currency: 'IDR',
        description: (lang === 'en' ? 'Unaya booking #' : 'Réservation Unaya n°') + bookId,
        ...(guest.email ? { payer_email: guest.email } : {}),
        customer: { given_names: guest.first_name || undefined, surname: guest.last_name || undefined, email: guest.email || undefined, mobile_number: /^\+\d{8,15}$/.test(String(guest.phone || '').replace(/[\s().-]/g, '')) ? String(guest.phone).replace(/[\s().-]/g, '') : undefined },
        success_redirect_url: finish + '&transaction_status=settlement',
        failure_redirect_url: finish + '&transaction_status=failed',
        locale: 'en',
        invoice_duration: Number(env.PAY_TIMEOUT_MIN || 20) * 60, // lien valable 20 min : passé ce délai, plus de paiement possible
      }),
    });
    if (!x.ok) { let c = ''; try { c = (await x.json()).error_code || ''; } catch {} return fail('E6 ' + x.status + ' ' + c, 502); }
    const xj = await x.json();
    return Response.redirect(xj.invoice_url, 303);
  }

  const r = await fetch(snapUrl(env), {
    method: 'POST',
    headers: { Authorization: midAuth(env), 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      transaction_details: { order_id: orderId, gross_amount: amount },
      item_details: [{ id: 'B' + bookId, price: amount, quantity: 1, name: (lang === 'en' ? 'Booking #' : 'Réservation n°') + bookId }],
      customer_details: guest,
      callbacks: { finish },
      expiry: { unit: 'minutes', duration: Number(env.PAY_TIMEOUT_MIN || 20) },
    }),
  });
  if (!r.ok) return page(lang, T.err, T.msg, 502);
  const j = await r.json();
  return Response.redirect(j.redirect_url, 303);
}
