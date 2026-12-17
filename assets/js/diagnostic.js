/* Diagnostic villa — v3 (17/12/2026)
   Lit /p/<jeton>.json de l'ERP UNAYA (format ERP) et dessine la page : chiffres, graphiques SVG, simulateur.
   Chaque section reste cachée si ses données manquent. ?t=demo = exemple aux chiffres fictifs.
   Aucune bibliothèque. Le jeton ne quitte la page que vers l'ERP (pas de référent). */
(function () {
  'use strict';
  var root = document.getElementById('dg');
  if (!root) return;
  var fr = (document.documentElement.lang || 'fr').slice(0, 2) !== 'en';
  var $ = function (k) { return root.querySelector('[data-dg="' + k + '"]'); };
  var L = fr ? 'fr-FR' : 'en-US';

  /* ---------- textes ---------- */
  var T = fr ? {
    months: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
    monthsL: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    season: { low: 'Basse saison', mid: 'Moyenne saison', high: 'Haute saison', very_high: 'Très haute saison', christmas: 'Noël et Nouvel An' },
    seasonS: { low: 'basse saison', mid: 'moyenne saison', high: 'haute saison', very_high: 'très haute saison', christmas: 'Noël et Nouvel An' },
    when: { low: 'mi-janvier → début mars, novembre → mi-décembre', mid: 'février, fin mars, avril, fin mai → mi-juin, mi-septembre → octobre', high: 'mars, Pâques, début mai, fin juin, mi-août → mi-septembre', very_high: 'juillet → mi-août', christmas: '15 décembre → 10 janvier' },
    bed: function (n) { return n + (n > 1 ? ' chambres' : ' chambre'); },
    reviews: function (n) { return n + ' avis'; },
    night: 'par nuit', perYear: 'par an pour vous',
    yearSub: function (n, p) { return n + ' nuits louées, ' + p + ' par nuit en moyenne'; },
    led: [
      ['Votre prix face au marché', function (g, v, m) { return 'votre nuit ' + v + ', médiane ' + m; }],
      ['Pour vous, chaque année', function (a, b) { return a + ' → ' + b; }],
      ['Prix moyen par nuit', function (a, b) { return a + ' → ' + b + ' avec des prix par saison'; }],
      ['Vos voyageurs', function (n) { return n + ' avis, une excellente base'; }]
    ],
    sumlead: function (o) {
      var bits = [];
      if (o.great) bits.push('Vos voyageurs adorent votre villa');
      var s = bits.length ? bits[0] + ', mais elle ' : 'Votre villa ';
      var why = [];
      if (o.gap <= -5) why.push('se loue ' + Math.abs(o.gap) + ' % sous le prix de ses voisines');
      if (o.only) why.push('n’est visible que sur ' + o.only);
      if (!why.length) return 'Avec un prix par saison et plus de plateformes, à nombre de nuits égal, votre villa vous rapporterait <b>' + o.gain + ' de plus par an</b>.';
      return s + why.join(' et ') + '. Avec un prix par saison et plus de plateformes, à nombre de nuits égal, elle vous rapporterait <b>' + o.gain + ' de plus par an</b>.';
    },
    sumfoot: function (n, f, x, c) { return 'Estimation prudente, pas une promesse. Mêmes nuits dans les deux colonnes (' + n + ' par an). Frais des plateformes (' + f + ') et taxe PBJT (' + x + ') comptés des deux côtés. Commission UNAYA de ' + c + ' calculée sur ce qui reste, jamais sur ce que paient les voyageurs. Les charges de la villa (personnel, électricité, entretien) ne sont pas comptées.'; },
    nblead: function (n, km, s) { return 'Chaque point est une villa ' + s + ' autour de la vôtre, à moins de ' + km + ' km. Elles restent anonymes. ' + (n ? n + ' annonces comparées.' : ''); },
    nbYou: 'Votre villa', nbMed: 'Médiane des voisines', nbOther: 'Une voisine',
    nbfoot: function (d, s) { return 'Prix total affiché pour une nuit (ménage et frais compris), relevés en ' + s + (d ? ', jusqu’au ' + d : '') + '. Même secteur, même nombre de chambres.'; },
    gapTxt: function (p) { return p < 0 ? Math.abs(p) + ' % sous la médiane' : p + ' % au-dessus de la médiane'; },
    tipNb: function (o) { return '<b>' + o.price + '</b> / nuit<br>' + [o.plat, o.dist, o.rate].filter(Boolean).join(' · '); },
    seYou: 'Votre prix relevé', seRent: 'Prix auquel une villa comme la vôtre se loue', seMed: 'Médiane des voisines',
    sefoot: function (o) { return (o.you ? 'Votre prix relevé : <b>' + o.you + '</b> en ' + o.ys + (o.yd ? ' (le ' + o.yd + ')' : '') + '. ' : '') + (o.miss ? 'Pour les autres saisons, nous n’avons pas encore vu votre prix. ' : '') + 'Prix « qui se loue » : calculé par UNAYA sur les annonces du même secteur et du même nombre de chambres.'; },
    molead: function (a, b, best) { return 'Pour vous, sur 12 mois : <b>' + a + '</b> aujourd’hui, <b>' + b + '</b> avec UNAYA. Le plus grand écart tombe en ' + best + ', quand les prix montent.'; },
    mofoot: function (y) { return 'Année ' + y + '. Ce qui vous reste chaque mois après plateformes, taxe et commission. Les nuits de chaque mois suivent les saisons de Bali ; les 12 mois s’additionnent exactement au total.'; },
    tipMo: function (m, n, a, b) { return '<b>' + m + '</b> · ' + n + ' nuits<br>Aujourd’hui ' + a + '<br>Avec UNAYA ' + b; },
    flowRows: ['Aujourd’hui', 'Avec UNAYA'],
    flowK: ['Plateformes', 'Taxe PBJT', 'UNAYA', 'Pour vous'],
    flowfoot: function (n, a, b, c, d) { return 'Sur ' + n + ' nuits : les voyageurs paient ' + a + ' aujourd’hui, ' + b + ' avec UNAYA. Pour vous : ' + c + ' → ' + d + '.'; },
    occ: function (p) { return 'soit ' + p + ' % de remplissage sur l’année'; },
    chk: {
      plat1: function (p) { return ['Seulement sur ' + p, 'Les voyageurs de Booking.com, Agoda et Expedia ne voient pas votre villa.', 'bad', 'Ça vous coûte des réservations']; },
      platN: function (p) { return ['Présente sur ' + p, 'Plusieurs plateformes, un bon point de départ.', 'ok', 'Bien']; },
      price: function (g) { return g <= -10 ? ['Prix ' + Math.abs(g) + ' % sous le marché', 'Votre villa est bradée face à des villas comparables autour de vous.', 'bad', 'Ça vous coûte de l’argent'] : g >= 15 ? ['Prix ' + g + ' % au-dessus du marché', 'Un prix plus haut que vos voisines peut vous faire perdre des nuits.', 'warn', 'À surveiller'] : ['Prix proche du marché', 'Votre prix est dans la moyenne de vos voisines.', 'ok', 'Bien']; },
      c55193: ['Ancien code d’activité (55193)', 'Le code « villa » est maintenant le KBLI 55203. Avec UNAYA, la location se fait sous notre licence et notre code d’activité.', 'warn', 'À mettre à jour'],
      cNone: ['Aucun code d’activité affiché', 'Depuis 2026, les plateformes demandent une licence. Avec UNAYA, la location se fait sous notre licence et notre code d’activité.', 'bad', 'À régler'],
      cOk: function (c) { return ['Code d’activité à jour (' + c + ')', 'L’annonce affiche le bon code « villa ».', 'ok', 'Bien']; },
      nib: ['Numéro d’entreprise (NIB) affiché', 'Les voyageurs et les plateformes voient que l’annonce est déclarée.', 'ok', 'Bien'],
      rate: function (r, n) { return r >= 4.8 ? ['Note ' + r + ' / 5 sur ' + n + ' avis', 'Vos voyageurs sont ravis : c’est la meilleure base pour monter les prix.', 'ok', 'Excellent'] : r >= 4.5 ? ['Note ' + r + ' / 5 sur ' + n + ' avis', 'Une bonne note, qui peut encore monter avec un accueil suivi.', 'warn', 'À travailler'] : ['Note ' + r + ' / 5 sur ' + n + ' avis', 'Sous 4,5, les plateformes montrent moins votre annonce.', 'bad', 'À travailler']; },
      zoneNo: function (m) { return ['Zonage à vérifier', 'Le plan de zonage officiel (RDTR) indique une zone ' + m + ' à l’emplacement de l’annonce. À vérifier avec un notaire.', 'warn', 'À vérifier']; },
      zoneOk: ['Zonage compatible', 'Le plan de zonage officiel (RDTR) prévoit l’hébergement touristique à cet endroit.', 'ok', 'Bien'],
      zm: { agricultural: 'verte (agricole)', residential: 'résidentielle', tourism: 'touristique' }
    },
    checkfoot: function (d, z) { return 'Lu sur votre annonce publique' + (d ? ' le ' + d : '') + '.' + (z ? ' Zonage : ' + z + '.' : ''); },
    arealead: function (s, n, b, km) { return '<b>' + s + '</b> : ' + n + ' villas ' + b + ' comparées autour de la vôtre, jusqu’à ' + km + ' km.'; },
    facts: {
      med: ['Médiane du secteur', function (s) { return 'par nuit, en ' + s; }],
      n: ['Annonces comparées', function (b) { return 'même secteur, villas ' + b; }],
      cal: ['Remplissage des voisines', function (t, o, n) { return 'nuits prises sur les ' + o + ' prochains jours (médiane de ' + n + ' annonces). Pris = réservé ou bloqué.'; }]
    },
    mapCap: 'Position arrondie à environ 1 km',
    acts: {
      price: function (v, g, a, b) { return ['Le bon prix, chaque saison', 'Votre nuit est à ' + v + ', ' + Math.abs(g) + ' % sous vos voisines. Nous fixons un prix par saison, revu chaque semaine selon la demande.', 'Prix moyen par nuit : ' + a + ' → ' + b]; },
      plat: function (p) { return ['Sur toutes les plateformes', 'Votre villa n’est que sur ' + p + '. Nous l’ajoutons sur Booking.com, Agoda, Expedia et notre site, avec un seul calendrier.', 'Plus de voyageurs vous voient, sans double réservation']; },
      code: ['Une licence en règle', 'Votre annonce affiche l’ancien code 55193. Avec UNAYA, la location se fait sous notre licence et notre code d’activité (KBLI 55203).', 'Moins de risque de voir l’annonce retirée'],
      cNone: ['Une licence en règle', 'Votre annonce n’affiche pas de licence. Avec UNAYA, la location se fait sous notre licence et notre code d’activité (KBLI 55203).', 'Moins de risque de voir l’annonce retirée'],
      care: ['Des voyageurs choyés', 'Réponse rapide, arrivée soignée, avis suivis un par un : la note monte, et avec elle votre place dans les résultats.', 'Plus de visibilité sur les plateformes'],
      photos: ['Une annonce qui donne envie', 'Photos, titre et description retravaillés, dans plusieurs langues, pour les voyageurs qui comparent.', 'Plus de clics, plus de réservations']
    },
    meth: {
      upd: function (d) { return 'Diagnostic mis à jour le ' + d + '.'; },
      nb: function (n, d) { return n + ' annonces voisines relevées' + (d ? ' (jusqu’au ' + d + ')' : '') + ' : même secteur, même nombre de chambres, même saison.'; },
      you: function (v, d) { return 'Votre prix : ' + v + (d ? ', lu le ' + d : '') + ' sur votre annonce publique.'; },
      conf: function (c) { return 'Fiabilité de l’estimation du marché : ' + ({ low: 'à confirmer (peu de relevés hors basse saison)', medium: 'moyenne', high: 'bonne' }[c] || c) + '.'; },
      fees: function (f, x, c) { return 'Frais des plateformes ' + f + ' (moyenne de nos séjours réels), taxe PBJT ' + x + ' comprise dans le prix, commission UNAYA ' + c + ' du revenu net.'; },
      pub: 'Seulement des informations publiques : voisines anonymes, position arrondie à environ 1 km.',
      note: 'Estimation prudente, pas une promesse.'
    },
    wa: function (v) { return 'Bonjour, j’ai vu le diagnostic de ' + v + ', j’aimerais en parler'; },
    fullDate: function (d) { return d.getDate() + ' ' + this.monthsL[d.getMonth()] + ' ' + d.getFullYear(); },
    none: 'Ce diagnostic n’est plus disponible'
  } : {
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    monthsL: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    season: { low: 'Low season', mid: 'Mid season', high: 'High season', very_high: 'Peak season', christmas: 'Christmas & New Year' },
    seasonS: { low: 'low season', mid: 'mid season', high: 'high season', very_high: 'peak season', christmas: 'Christmas & New Year' },
    when: { low: 'mid-January → early March, November → mid-December', mid: 'February, late March, April, late May → mid-June, mid-September → October', high: 'March, Easter, early May, late June, mid-August → mid-September', very_high: 'July → mid-August', christmas: '15 December → 10 January' },
    bed: function (n) { return n + (n > 1 ? ' bedrooms' : ' bedroom'); },
    reviews: function (n) { return n + ' reviews'; },
    night: 'per night', perYear: 'a year for you',
    yearSub: function (n, p) { return n + ' nights rented, ' + p + ' a night on average'; },
    led: [
      ['Your price vs the market', function (g, v, m) { return 'your night ' + v + ', median ' + m; }],
      ['For you, every year', function (a, b) { return a + ' → ' + b; }],
      ['Average price per night', function (a, b) { return a + ' → ' + b + ' with seasonal pricing'; }],
      ['Your guests', function (n) { return n + ' reviews, an excellent base'; }]
    ],
    sumlead: function (o) {
      var s = o.great ? 'Your guests love your villa, but it ' : 'Your villa ';
      var why = [];
      if (o.gap <= -5) why.push('rents for ' + Math.abs(o.gap) + '% less than its neighbours');
      if (o.only) why.push('is only visible on ' + o.only);
      if (!why.length) return 'With seasonal pricing and more platforms, for the same number of nights, your villa would earn you <b>' + o.gain + ' more a year</b>.';
      return s + why.join(' and ') + '. With seasonal pricing and more platforms, for the same number of nights, it would earn you <b>' + o.gain + ' more a year</b>.';
    },
    sumfoot: function (n, f, x, c) { return 'A prudent estimate, not a promise. Same nights in both columns (' + n + ' a year). Platform fees (' + f + ') and PBJT tax (' + x + ') counted on both sides. UNAYA fee of ' + c + ' on what is left, never on what guests pay. Villa running costs (staff, power, upkeep) are not included.'; },
    nblead: function (n, km, s) { return 'Each dot is a villa ' + s + ' around yours, within ' + km + ' km. They stay anonymous. ' + (n ? n + ' listings compared.' : ''); },
    nbYou: 'Your villa', nbMed: 'Neighbours’ median', nbOther: 'A neighbour',
    nbfoot: function (d, s) { return 'Total price shown for one night (cleaning and fees included), read in ' + s + (d ? ', up to ' + d : '') + '. Same area, same number of bedrooms.'; },
    gapTxt: function (p) { return p < 0 ? Math.abs(p) + '% below the median' : p + '% above the median'; },
    tipNb: function (o) { return '<b>' + o.price + '</b> / night<br>' + [o.plat, o.dist, o.rate].filter(Boolean).join(' · '); },
    seYou: 'Your price as seen', seRent: 'Price a villa like yours rents for', seMed: 'Neighbours’ median',
    sefoot: function (o) { return (o.you ? 'Your price as seen: <b>' + o.you + '</b> in ' + o.ys + (o.yd ? ' (on ' + o.yd + ')' : '') + '. ' : '') + (o.miss ? 'For the other seasons we have not seen your price yet. ' : '') + '“Price that rents”: worked out by UNAYA from listings in the same area with the same number of bedrooms.'; },
    molead: function (a, b, best) { return 'For you, over 12 months: <b>' + a + '</b> today, <b>' + b + '</b> with UNAYA. The biggest gap falls in ' + best + ', when prices rise.'; },
    mofoot: function (y) { return 'Year ' + y + '. What is left for you each month after platforms, tax and our fee. Each month’s nights follow Bali’s seasons; the 12 months add up exactly to the total.'; },
    tipMo: function (m, n, a, b) { return '<b>' + m + '</b> · ' + n + ' nights<br>Today ' + a + '<br>With UNAYA ' + b; },
    flowRows: ['Today', 'With UNAYA'],
    flowK: ['Platforms', 'PBJT tax', 'UNAYA', 'For you'],
    flowfoot: function (n, a, b, c, d) { return 'Over ' + n + ' nights: guests pay ' + a + ' today, ' + b + ' with UNAYA. For you: ' + c + ' → ' + d + '.'; },
    occ: function (p) { return 'that is ' + p + '% occupancy over the year'; },
    chk: {
      plat1: function (p) { return ['Only on ' + p, 'Guests on Booking.com, Agoda and Expedia never see your villa.', 'bad', 'Costing you bookings']; },
      platN: function (p) { return ['Listed on ' + p, 'Several platforms, a good start.', 'ok', 'Good']; },
      price: function (g) { return g <= -10 ? ['Priced ' + Math.abs(g) + '% below the market', 'Your villa is underpriced next to comparable villas around you.', 'bad', 'Costing you money'] : g >= 15 ? ['Priced ' + g + '% above the market', 'A price above your neighbours can cost you nights.', 'warn', 'To watch'] : ['Priced close to the market', 'Your price is in line with your neighbours.', 'ok', 'Good']; },
      c55193: ['Old activity code (55193)', 'The villa code is now KBLI 55203. With UNAYA, the villa is rented under our licence and activity code.', 'warn', 'To update'],
      cNone: ['No activity code shown', 'Since 2026, platforms ask for a licence. With UNAYA, the villa is rented under our licence and activity code.', 'bad', 'To fix'],
      cOk: function (c) { return ['Current activity code (' + c + ')', 'The listing shows the right villa code.', 'ok', 'Good']; },
      nib: ['Business number (NIB) shown', 'Guests and platforms can see the listing is registered.', 'ok', 'Good'],
      rate: function (r, n) { return r >= 4.8 ? ['Rated ' + r + ' / 5 from ' + n + ' reviews', 'Your guests are delighted: the best base for raising prices.', 'ok', 'Excellent'] : r >= 4.5 ? ['Rated ' + r + ' / 5 from ' + n + ' reviews', 'A good rating that can still rise with closer guest care.', 'warn', 'To work on'] : ['Rated ' + r + ' / 5 from ' + n + ' reviews', 'Below 4.5, platforms show your listing less.', 'bad', 'To work on']; },
      zoneNo: function (m) { return ['Zoning to check', 'The official zoning plan (RDTR) shows a ' + m + ' zone where the listing is. To check with a notary.', 'warn', 'To check']; },
      zoneOk: ['Zoning compatible', 'The official zoning plan (RDTR) allows tourist accommodation here.', 'ok', 'Good'],
      zm: { agricultural: 'green (agricultural)', residential: 'residential', tourism: 'tourism' }
    },
    checkfoot: function (d, z) { return 'Read on your public listing' + (d ? ' on ' + d : '') + '.' + (z ? ' Zoning: ' + z + '.' : ''); },
    arealead: function (s, n, b, km) { return '<b>' + s + '</b>: ' + n + ' villas with ' + b + ' compared around yours, up to ' + km + ' km away.'; },
    facts: {
      med: ['Area median', function (s) { return 'per night, in ' + s; }],
      n: ['Listings compared', function (b) { return 'same area, villas with ' + b; }],
      cal: ['Neighbours’ occupancy', function (t, o, n) { return 'nights taken over the next ' + o + ' days (median of ' + n + ' listings). Taken = booked or blocked.'; }]
    },
    mapCap: 'Position rounded to about 1 km',
    acts: {
      price: function (v, g, a, b) { return ['The right price, every season', 'Your night is at ' + v + ', ' + Math.abs(g) + '% below your neighbours. We set a price for each season and review it every week.', 'Average price per night: ' + a + ' → ' + b]; },
      plat: function (p) { return ['On every platform', 'Your villa is only on ' + p + '. We add it to Booking.com, Agoda, Expedia and our website, with one shared calendar.', 'More guests see you, no double bookings']; },
      code: ['A licence in order', 'Your listing shows the old code 55193. With UNAYA, the villa is rented under our licence and activity code (KBLI 55203).', 'Less risk of the listing being removed'],
      cNone: ['A licence in order', 'Your listing shows no licence. With UNAYA, the villa is rented under our licence and activity code (KBLI 55203).', 'Less risk of the listing being removed'],
      care: ['Guests looked after', 'Fast replies, a careful check-in, every review followed up: the rating rises, and so does your place in search results.', 'More visibility on the platforms'],
      photos: ['A listing that sells', 'Photos, title and description reworked, in several languages, for guests who compare.', 'More clicks, more bookings']
    },
    meth: {
      upd: function (d) { return 'Check-up updated on ' + d + '.'; },
      nb: function (n, d) { return n + ' neighbouring listings read' + (d ? ' (up to ' + d + ')' : '') + ': same area, same bedrooms, same season.'; },
      you: function (v, d) { return 'Your price: ' + v + (d ? ', read on ' + d : '') + ' on your public listing.'; },
      conf: function (c) { return 'Reliability of the market estimate: ' + ({ low: 'to be confirmed (few readings outside low season)', medium: 'medium', high: 'good' }[c] || c) + '.'; },
      fees: function (f, x, c) { return 'Platform fees ' + f + ' (average of our real stays), PBJT tax ' + x + ' included in the price, UNAYA fee ' + c + ' of net income.'; },
      pub: 'Public information only: anonymous neighbours, position rounded to about 1 km.',
      note: 'A prudent estimate, not a promise.'
    },
    wa: function (v) { return 'Hello, I saw the check-up for ' + v + ', I’d like to talk about it'; },
    fullDate: function (d) { return d.getDate() + ' ' + this.monthsL[d.getMonth()] + ' ' + d.getFullYear(); },
    none: 'This check-up is no longer available'
  };

  /* ---------- outils ---------- */
  var num = function (v) { if (v === null || v === undefined || v === '' || typeof v === 'boolean') return NaN; v = Number(v); return isFinite(v) ? v : NaN; };
  var ok = function (v) { return isFinite(v); };
  var arr = function (x) { return Array.isArray(x) ? x : []; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var grp = function (n) { return Math.round(n).toLocaleString(L).replace(/[\u202f\u00a0,]/g, fr ? '\u00a0' : ','); };
  var idr = function (n) { return fr ? grp(n) + '\u00a0IDR' : 'IDR\u00a0' + grp(n); };
  var mio = function (n, d) { var m = n / 1e6; var s = (d === 0 || Math.abs(m) >= 100 ? Math.round(m) : Math.round(m * 10) / 10).toLocaleString(L, { minimumFractionDigits: (d === 0 || Math.abs(m) >= 100) ? 0 : 1 }); return fr ? s + '\u00a0M\u00a0IDR' : 'IDR\u00a0' + s + 'M'; };
  var mshort = function (n) { var m = n / 1e6; return (Math.abs(m) >= 10 ? Math.round(m) : Math.round(m * 10) / 10).toLocaleString(L) + (fr ? '\u00a0M' : 'M'); };
  var kshort = function (n) { return n >= 1e6 ? (Math.round(n / 1e5) / 10).toLocaleString(L) + (fr ? '\u00a0M' : 'M') : Math.round(n / 1e3) + (fr ? '\u00a0k' : 'k'); };
  var pc = function (v) { return (Math.round(v * 10) / 10).toLocaleString(L) + (fr ? '\u00a0%' : '%'); };
  var dmy = function (s) { var m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[3] + '/' + m[2] + '/' + m[1] : ''; };
  var plat = function (x) { var l = String(x || '').toLowerCase(); return l === 'airbnb' ? 'Airbnb' : /booking/.test(l) ? 'Booking.com' : l === 'vrbo' ? 'Vrbo' : l === 'agoda' ? 'Agoda' : x ? String(x) : ''; };
  var km = function (m) { return m < 1000 ? Math.round(m / 50) * 50 + ' m' : (Math.round(m / 100) / 10).toLocaleString(L) + ' km'; };
  var NS = 'http://www.w3.org/2000/svg';
  var el = function (tag, a, parent) { var e = document.createElementNS(NS, tag); for (var k in a) if (a[k] !== undefined) e.setAttribute(k, a[k]); if (parent) parent.appendChild(e); return e; };
  var txt = function (parent, x, y, s, a) { var t = el('text', Object.assign({ x: x, y: y }, a || {}), parent); t.textContent = s; return t; };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var show = function (k) { ['load', 'none', 'ok'].forEach(function (x) { $(x).hidden = x !== k; }); };
  var none = function () { show('none'); document.title = T.none + ' — Unaya Bali'; };

  /* infobulle */
  var tip = $('tip');
  var tipOn = function (e, h) { tip.innerHTML = h; tip.hidden = false; tip.style.left = e.clientX + 'px'; tip.style.top = e.clientY + 'px'; };
  var tipOff = function () { tip.hidden = true; };
  var hover = function (node, h) { node.style.cursor = 'default'; node.addEventListener('pointermove', function (e) { tipOn(e, h); }); node.addEventListener('pointerleave', tipOff); };

  /* ---------- données ---------- */
  var tok = (new URLSearchParams(location.search).get('t') || '').trim();
  if (!tok || !/^[A-Za-z0-9_-]{4,80}$/.test(tok)) { none(); return; }
  var isDemo = /^(demo|exemple|example)$/i.test(tok);

  function demo() {
    var col = function (g, c) { var f = Math.round(g * 0.176), x = Math.round(g / 11), n = g - f - x, k = c ? Math.round(n * 0.18) : 0; return { gross: g, platform_fees: f, pbjt: x, net_payout: n, unaya_commission: k, owner: n - k }; };
    var ta = col(560e6, false), ua = col(820e6, true), w = [8, 6, 8, 7, 8, 8, 12, 11, 8, 7, 7, 10], sw = 100;
    var rows = w.map(function (v, i) { return { month: '2027-' + String(i + 1).padStart(2, '0'), nights: Math.round(v * 2.2), today: { owner: Math.round(ta.owner * v / sw) }, unaya: { owner: Math.round(ua.owner * v / sw) } }; });
    return { demo: true, villa: fr ? 'Villa Exemple | Vue sur les rizières' : 'Example Villa | Rice-field view', sector: 'Tanah Lot / Nyanyi / Kedungu', bedrooms: 3, rating: 4.9, reviews: 63, photo_url: '/assets/images/apercu-site-unaya.jpg', updated_on: new Date().toISOString().slice(0, 10),
      estimate: { today: ta, unaya: ua, money_left: ua.owner - ta.owner, nights: 210, avg_today: 2666667, avg_unaya: 3904762, platform_fee_pct: 17.6, pbjt_pct: 10, commission_pct: 18 },
      market: { gap_pct: -22, listings_compared: 8, median_night_idr: 3100000, confidence: 'medium' },
      prices: [{ price_idr: 2400000, read_on: '2026-12-10', season: 'low' }],
      neighbours: { season: 'low', median_idr: 3100000, listings: [[400, 2450000, 'airbnb', 4.8, 41], [600, 2600000, 'booking', 4.7, 88], [900, 2750000, 'airbnb', 4.9, 25], [1200, 3100000, 'airbnb', 4.95, 120], [1500, 3300000, 'booking', 4.6, 34], [1900, 3500000, 'airbnb', 4.85, 52], [2400, 3900000, 'airbnb', 5, 18], [2800, 4200000, 'booking', 4.7, 61]].map(function (r) { return { distance_m: r[0], price_idr: r[1], platform: r[2], rating: r[3], reviews: r[4] }; }) },
      seasons: { rows: [{ season: 'low', price_that_rents_idr: 3100000, market_median_idr: 3100000, villa_price_idr: 2400000 }, { season: 'mid', price_that_rents_idr: 3500000 }, { season: 'high', price_that_rents_idr: 4100000 }, { season: 'very_high', price_that_rents_idr: 5200000 }, { season: 'christmas', price_that_rents_idr: 6000000 }] },
      monthly: { year: 2027, rows: rows },
      listing_check: { platforms: ['airbnb'], as_of: '2026-12-10', activity_code: { status: 'Old villa code (55193)', kbli: ['55193'], nib_shown: true } },
      calendar: { sector_median_30: { listings: 8, of: 30, taken: 17 } },
      position_approx: { lat: -8.6, lng: 115.09 }, whatsapp: '+62 851 9021 1324' };
  }

  var load = isDemo ? Promise.resolve(demo()) : fetch(root.getAttribute('data-api') + encodeURIComponent(tok) + '.json', { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  load.then(function (d) { if (!d || typeof d !== 'object' || (!d.villa && !d.estimate)) throw new Error('empty'); render(d); }).catch(function () { none(); });

  /* ---------- rendu ---------- */
  var redraws = [], onReveal = [];

  function render(d) {
    var e = d.estimate || {}, m = d.market || {}, nbo = d.neighbours || {}, lc = d.listing_check || {};
    var tod = e.today || {}, una = e.unaya || {};
    var name = String(d.villa || ''), parts = name.split(/\s*[|·–—]\s*/), main = parts.shift() || name, sub = parts.join(' · ');
    var gain = num(e.money_left), tOwn = num(tod.owner), uOwn = num(una.owner);
    if (!ok(gain) && ok(tOwn) && ok(uOwn)) gain = uOwn - tOwn;
    var nights = num(e.nights), avgT = num(e.avg_today), avgU = num(e.avg_unaya);
    var med = num(m.median_night_idr); if (!ok(med)) med = num(nbo.median_idr);
    var pr = arr(d.prices)[0] || {}, you = num(pr.price_idr);
    var gap = num(m.gap_pct); if (!ok(gap) && ok(you) && ok(med) && med > 0) gap = Math.round((you / med - 1) * 100);
    var platforms = arr(lc.platforms).map(plat).filter(Boolean);
    var only = platforms.length === 1 ? platforms[0] : '';
    var rating = num(d.rating), nrev = num(d.reviews);
    var upd = d.updated_on ? new Date(d.updated_on + 'T12:00:00') : null;
    var feeP = num(e.platform_fee_pct), pbjtP = num(e.pbjt_pct), comP = num(e.commission_pct);

    show('ok');
    document.title = (fr ? 'Diagnostic : ' : 'Check-up: ') + main + ' — Unaya Bali';
    $('demo').hidden = !d.demo;
    $('name').innerHTML = esc(main) + (sub ? '<em style="display:block;font-style:italic;font-size:.5em;line-height:1.3;margin-top:.35em;color:rgba(255,255,255,.82)">' + esc(sub) + '</em>' : '');
    if (upd && !isNaN(upd)) $('date').textContent = T.fullDate(upd);
    var meta = [d.sector, ok(num(d.bedrooms)) ? T.bed(num(d.bedrooms)) : '', ok(rating) ? '★ ' + rating.toLocaleString(L) + (ok(nrev) ? ' · ' + T.reviews(nrev) : '') : ''].filter(Boolean);
    $('meta').innerHTML = meta.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('');
    var img = $('photo');
    if (d.photo_url && /^(https:\/\/|\/)/.test(d.photo_url)) { img.src = d.photo_url; img.hidden = false; img.onerror = function () { img.hidden = true; }; }

    // gain du héros (compteur)
    var gEl = $('gain');
    if (ok(gain) && gain > 0) {
      var target = gain, t0 = null, fmt = function (v) { return '+\u00a0' + mio(v); };
      gEl.textContent = fmt(reduce ? target : 0);
      if (!reduce) requestAnimationFrame(function step(ts) { if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / 1800), k = 1 - Math.pow(1 - p, 4); gEl.textContent = fmt(target * k); if (p < 1) requestAnimationFrame(step); else gEl.textContent = fmt(target); });
    } else root.querySelector('.dx-hero__fig').hidden = true;

    // WhatsApp + formulaire
    var waNum = String(d.whatsapp || '+62 851 9021 1324').replace(/\D/g, '') || '6285190211324';
    var waHref = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(T.wa(main));
    $('wa').href = waHref; $('wa2').href = waHref;
    $('fvilla').value = name; $('ftoken').value = d.demo ? 'demo' : tok;

    /* bandeau de chiffres */
    var led = [];
    if (ok(gap)) led.push([T.led[0][0], (gap > 0 ? '+' : '−') + Math.abs(gap) + (fr ? '\u00a0%' : '%'), ok(you) && ok(med) ? T.led[0][1](gap, idr(you), idr(med)) : '', gap < 0]);
    if (ok(tOwn) && ok(uOwn) && tOwn > 0) led.push([T.led[1][0], '+' + Math.round((uOwn / tOwn - 1) * 100) + (fr ? '\u00a0%' : '%'), T.led[1][1](mio(tOwn), mio(uOwn)), true]);
    if (ok(avgT) && ok(avgU) && avgT > 0) led.push([T.led[2][0], '+' + Math.round((avgU / avgT - 1) * 100) + (fr ? '\u00a0%' : '%'), T.led[2][1](idr(avgT), idr(avgU)), false]);
    if (ok(rating)) led.push([T.led[3][0], '★\u00a0' + rating.toLocaleString(L), ok(nrev) ? (rating >= 4.8 ? T.led[3][1](nrev) : T.reviews(nrev)) : '', false]);
    if (led.length >= 2) {
      $('ledger').innerHTML = led.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd' + (r[3] ? ' class="is-cu"' : '') + '>' + esc(r[1]) + '</dd>' + (r[2] ? '<small>' + esc(r[2]) + '</small>' : '') + '</div>'; }).join('');
      $('ledger').style.gridTemplateColumns = 'repeat(' + led.length + ',1fr)';
      if (led.length === 4) $('ledger').style.gridTemplateColumns = '';
      $('s-ledger').hidden = false;
    }

    /* 01 essentiel */
    if (ok(tOwn) && ok(uOwn)) {
      $('sumlead').innerHTML = T.sumlead({ great: ok(rating) && rating >= 4.8, gap: ok(gap) ? gap : 0, only: only, gain: mio(gain) });
      $('vsT').textContent = mio(tOwn); $('vsU').textContent = mio(uOwn);
      if (ok(nights)) { $('vsTs').textContent = T.perYear + ' · ' + T.yearSub(nights, ok(avgT) ? idr(avgT) : '—'); $('vsUs').textContent = T.perYear + ' · ' + T.yearSub(nights, ok(avgU) ? idr(avgU) : '—'); }
      else { $('vsTs').textContent = T.perYear; $('vsUs').textContent = T.perYear; }
      var mx = Math.max(tOwn, uOwn);
      onReveal.push([$('s-sum'), function () { $('vsTb').style.width = (tOwn / mx * 100) + '%'; $('vsUb').style.width = (uOwn / mx * 100) + '%'; }]);
      if (ok(nights) && ok(feeP)) $('sumfoot').textContent = T.sumfoot(nights, pc(feeP), pc(ok(pbjtP) ? pbjtP : 10), pc(ok(comP) ? comP : 18));
      $('s-sum').hidden = false;
    }

    /* 02 voisines */
    var nbs = arr(nbo.listings).map(function (n) { return { p: num(n.price_idr), dist: num(n.distance_m), plat: plat(n.platform), r: num(n.rating), rv: num(n.reviews), pool: !!n.pool }; }).filter(function (n) { return ok(n.p) && n.p > 0; });
    if (nbs.length >= 3) {
      var maxd = Math.max.apply(null, nbs.map(function (n) { return ok(n.dist) ? n.dist : 0; }));
      var sName = T.seasonS[nbo.season || m.season] || T.seasonS.low;
      $('nblead').innerHTML = esc(T.nblead(nbs.length, Math.max(1, Math.ceil(maxd / 1000)), ok(num(d.bedrooms)) ? (fr ? 'de ' : 'with ') + T.bed(num(d.bedrooms)) : ''));
      $('nbfoot').textContent = T.nbfoot(dmy(nbo.as_of), sName);
      $('nblegend').innerHTML = '<span class="dx-key dx-key--a dx-key--dot">' + T.nbYou + (ok(you) ? ' · ' + idr(you) : '') + '</span><span class="dx-key dx-key--t dx-key--dot">' + T.nbOther + '</span>' + (ok(med) ? '<span class="dx-key dx-key--line">' + T.nbMed + ' · ' + idr(med) + '</span>' : '');
      var drawNb = function (anim) { dotStrip($('nbchart'), nbs, you, med, gap, anim); };
      redraws.push(drawNb);
      onReveal.push([$('s-nb'), function () { drawNb(true); }]);
      $('s-nb').hidden = false;
    }

    /* 03 saisons */
    var order = ['low', 'mid', 'high', 'very_high', 'christmas'];
    var srows = arr((d.seasons || {}).rows).map(function (r) { return { k: r.season, rent: num(r.price_that_rents_idr), med: num(r.market_median_idr), you: num(r.villa_price_idr), on: r.villa_read_on }; }).filter(function (r) { return T.season[r.k] && ok(r.rent); });
    srows.sort(function (a, b) { return order.indexOf(a.k) - order.indexOf(b.k); });
    if (srows.length >= 2) {
      var smax = Math.max.apply(null, srows.map(function (r) { return Math.max(r.rent, ok(r.you) ? r.you : 0, ok(r.med) ? r.med : 0); })) * 1.06;
      var h = '<div class="dx-se">' + srows.map(function (r) {
        return '<div class="dx-se__row"><p class="dx-se__n">' + esc(T.season[r.k]) + '<small>' + esc(T.when[r.k]) + '</small></p><div class="dx-se__track"><i class="dx-se__bar" data-w="' + (r.rent / smax * 100) + '"></i>' + (ok(r.med) ? '<i class="dx-se__med" style="left:' + (r.med / smax * 100) + '%"></i>' : '') + (ok(r.you) ? '<i class="dx-se__you" style="left:' + (r.you / smax * 100) + '%" title="' + esc(T.seYou + ' · ' + idr(r.you)) + '"></i>' : '') + '</div><p class="dx-se__v">' + grp(r.rent) + '<small>IDR ' + T.night + '</small></p></div>';
      }).join('') + '</div><div class="dx-se__legend"><span class="dx-key dx-key--u">' + T.seRent + '</span>' + (srows.some(function (r) { return ok(r.you); }) ? '<span class="dx-key dx-key--a dx-key--dot">' + T.seYou + '</span>' : '') + (srows.some(function (r) { return ok(r.med); }) ? '<span class="dx-key dx-key--line" style="--c:var(--ink2)">' + T.seMed + '</span>' : '') + '</div>';
      $('sechart').innerHTML = h;
      var yr = srows.filter(function (r) { return ok(r.you); })[0];
      $('sefoot').innerHTML = T.sefoot({ you: yr ? esc(idr(yr.you)) : '', ys: yr ? T.seasonS[yr.k] : '', yd: yr ? dmy(yr.on || pr.read_on) : '', miss: srows.filter(function (r) { return !ok(r.you); }).length > 0 });
      onReveal.push([$('s-se'), function () { root.querySelectorAll('.dx-se__bar').forEach(function (b, i) { setTimeout(function () { b.style.width = b.getAttribute('data-w') + '%'; }, reduce ? 0 : i * 120); }); }]);
      $('s-se').hidden = false;
    }

    /* 04 mois par mois */
    var mo = d.monthly || {}, mrows = arr(mo.rows).map(function (r) { var mm = String(r.month || '').match(/-(\d{2})$/); return { i: mm ? +mm[1] - 1 : -1, n: num(r.nights), t: num((r.today || {}).owner), u: num((r.unaya || {}).owner) }; }).filter(function (r) { return r.i >= 0 && ok(r.t) && ok(r.u); });
    if (mrows.length >= 6) {
      var st = 0, su = 0, best = mrows[0];
      mrows.forEach(function (r) { st += r.t; su += r.u; if (r.u - r.t > best.u - best.t) best = r; });
      $('molead').innerHTML = T.molead(esc(mio(st)), esc(mio(su)), T.monthsL[best.i]);
      $('mofoot').textContent = T.mofoot(mo.year || '');
      var drawMo = function (anim) { columns($('mochart'), mrows, anim); };
      redraws.push(drawMo);
      onReveal.push([$('s-mo'), function () { drawMo(true); }]);
      $('s-mo').hidden = false;
    }

    /* 05 où va l'argent */
    var fT = [num(tod.platform_fees), num(tod.pbjt), num(tod.unaya_commission) || 0, num(tod.owner)], fU = [num(una.platform_fees), num(una.pbjt), num(una.unaya_commission), num(una.owner)];
    if (fT.concat(fU).every(ok) && ok(num(tod.gross)) && ok(num(una.gross))) {
      var gT = num(tod.gross), gU = num(una.gross), gM = Math.max(gT, gU);
      var bar = function (vals, g, lbl) {
        return '<div class="dx-flow__row"><p class="dx-flow__lbl">' + esc(lbl) + '<b>' + esc(mio(g)) + '</b></p><div class="dx-flow__bar" data-w="' + (g / gM * 100) + '">' + vals.map(function (v, i) {
          if (!(v > 0)) return '';
          var share = v / g;
          return '<span class="dx-f' + (i + 1) + '" style="flex:' + share + '" data-tip="' + esc('<b>' + T.flowK[i] + '</b><br>' + mio(v) + ' · ' + pc(share * 100)) + '">' + (share >= 0.11 ? '<b>' + esc(mshort(v)) + '</b>' + esc(T.flowK[i]) : '') + '</span>';
        }).join('') + '</div></div>';
      };
      $('flow').innerHTML = '<div class="dx-flow">' + bar(fT, gT, T.flowRows[0]) + bar(fU, gU, T.flowRows[1]) + '</div>';
      $('flowlegend').innerHTML = T.flowK.map(function (k, i) { return '<span class="dx-key" style="--c:' + ['#B9ADA6', '#9A8D95', 'var(--cu)', 'var(--aub)'][i] + '">' + esc(k) + '</span>'; }).join('');
      $('flow').querySelectorAll('[data-tip]').forEach(function (s) { hover(s, s.getAttribute('data-tip')); });
      if (ok(nights)) $('flowfoot').textContent = T.flowfoot(nights, mio(gT), mio(gU), mio(fT[3]), mio(fU[3]));
      onReveal.push([$('s-flow'), function () { root.querySelectorAll('.dx-flow__bar').forEach(function (b, i) { setTimeout(function () { b.style.width = b.getAttribute('data-w') + '%'; }, reduce ? 0 : i * 250); }); }]);
      $('s-flow').hidden = false;
    }

    /* 06 simulateur */
    if (ok(tOwn) && ok(uOwn) && ok(nights) && nights > 0) {
      var r = $('simr'), upd2 = function () {
        var n = +r.value, a = tOwn * n / nights, b = uOwn * n / nights;
        $('simn').textContent = n; $('simocc').textContent = T.occ(Math.round(n / 365 * 100));
        $('simT').textContent = mio(a); $('simU').textContent = mio(b); $('simG').textContent = '+\u00a0' + mio(b - a);
        r.style.setProperty('--p', ((n - r.min) / (r.max - r.min) * 100) + '%');
      };
      r.min = Math.max(30, Math.round(nights * 0.45 / 5) * 5); r.max = Math.min(340, Math.round(nights * 1.5 / 5) * 5); r.value = Math.round(nights / 5) * 5;
      r.addEventListener('input', upd2); upd2();
      $('s-sim').hidden = false;
    }

    /* 07 annonce */
    var items = [], C = T.chk;
    if (platforms.length) items.push(platforms.length === 1 ? C.plat1(platforms[0]) : C.platN(platforms.join(', ')));
    if (ok(gap)) items.push(C.price(gap));
    var ac = lc.activity_code || d.activity_code || {}, kb = arr(ac.kbli).map(String), st2 = String(ac.status || ac.shown || '');
    if (/55203/.test(st2) || kb.indexOf('55203') >= 0) items.push(C.cOk('55203'));
    else if (/55193/.test(st2) || kb.indexOf('55193') >= 0) items.push(C.c55193);
    else if (ac.status || ac.shown || kb.length === 0 && (lc.activity_code)) items.push(C.cNone);
    if (ac.nib_shown === true) items.push(C.nib);
    if (ok(rating) && ok(nrev)) items.push(C.rate(rating.toLocaleString(L), nrev));
    var z = lc.zoning;
    if (z && z.villa_allowed) items.push(String(z.villa_allowed).toLowerCase() === 'yes' ? C.zoneOk : C.zoneNo(C.zm[z.meaning] || z.meaning || ''));
    if (items.length >= 2) {
      var ordr = { bad: 0, warn: 1, ok: 2 };
      items.sort(function (a, b) { return ordr[a[2]] - ordr[b[2]]; });
      $('check').innerHTML = items.map(function (it) { return '<li class="' + it[2] + '"><i aria-hidden="true">' + (it[2] === 'ok' ? '✓' : it[2] === 'warn' ? '!' : '✕') + '</i><div><b>' + esc(it[0]) + '</b><span>' + esc(it[1]) + '</span><br><em>' + esc(it[3]) + '</em></div></li>'; }).join('');
      $('checkfoot').textContent = T.checkfoot(dmy(lc.as_of), z && z.source ? z.source + (z.checked_on ? (fr ? ', consulté le ' : ', checked on ') + dmy(z.checked_on) : '') : '');
      $('s-check').hidden = false;
    }

    /* 08 secteur */
    var facts = [], pos = d.position_approx || {}, lat = num(pos.lat), lng = num(pos.lng);
    if (ok(med)) facts.push([T.facts.med[0], idr(med), T.facts.med[1](T.seasonS[nbo.season || 'low'])]);
    if (nbs.length) facts.push([T.facts.n[0], String(nbs.length), T.facts.n[1](ok(num(d.bedrooms)) ? T.bed(num(d.bedrooms)) : '')]);
    var cal = (d.calendar || {}).sector_median_30;
    if (cal && ok(num(cal.taken)) && ok(num(cal.of))) facts.push([T.facts.cal[0], num(cal.taken).toLocaleString(L) + ' / ' + num(cal.of), T.facts.cal[1](num(cal.taken), num(cal.of), num(cal.listings) || '—'), Math.round(num(cal.taken)), num(cal.of)]);
    if (facts.length >= 2) {
      $('arealead').innerHTML = T.arealead(esc(d.sector || ''), nbs.length, ok(num(d.bedrooms)) ? (fr ? 'de ' : '') + T.bed(num(d.bedrooms)) : '', Math.max(1, Math.ceil(Math.max.apply(null, nbs.map(function (n) { return ok(n.dist) ? n.dist : 0; }).concat([0])) / 1000)));
      $('areafacts').innerHTML = facts.map(function (f) { var days = ''; if (f[4]) { days = '<div class="dx-days" aria-hidden="true">'; for (var i = 0; i < f[4]; i++) days += '<i' + (i < f[3] ? ' class="on"' : '') + '></i>'; days += '</div>'; } return '<div class="dx-fact"><p>' + esc(f[0]) + '</p><strong>' + esc(f[1]) + '</strong><small>' + esc(f[2]) + '</small>' + days + '</div>'; }).join('');
      if (ok(lat) && ok(lng)) { $('map').hidden = false; onReveal.push([$('s-area'), function () { map($('map'), lat, lng); }]); }
      $('s-area').hidden = false;
    }

    /* 09 actions */
    var acts = [], A = T.acts;
    if (ok(gap) && gap <= -5 && ok(you)) acts.push(A.price(idr(you), gap, ok(avgT) ? idr(avgT) : '', ok(avgU) ? idr(avgU) : ''));
    if (only) acts.push(A.plat(only));
    if (/55193/.test(st2) || kb.indexOf('55193') >= 0) acts.push(A.code);
    else if (items.some(function (it) { return it === C.cNone; })) acts.push(A.cNone);
    if (acts.length < 3) acts.push(A.care);
    if (acts.length < 3) acts.push(A.photos);
    $('acts').innerHTML = acts.slice(0, 3).map(function (a) { return '<li><h3>' + esc(a[0]) + '</h3><p>' + esc(a[1]) + '</p>' + (a[2] && !/→ $/.test(a[2]) ? '<p class="dx-acts__fx">' + esc(a[2]) + '</p>' : '') + '</li>'; }).join('');
    $('s-act').hidden = false;

    /* méthode */
    var M = T.meth, ml = [];
    if (upd && !isNaN(upd)) ml.push(M.upd(T.fullDate(upd)));
    if (nbs.length) ml.push(M.nb(nbs.length, dmy(nbo.as_of)));
    if (ok(you)) ml.push(M.you(idr(you), dmy(pr.read_on)));
    if (m.confidence) ml.push(M.conf(m.confidence));
    if (ok(feeP)) ml.push(M.fees(pc(feeP), pc(ok(pbjtP) ? pbjtP : 10), pc(ok(comP) ? comP : 18)));
    ml.push(M.pub); ml.push(M.note);
    $('method').innerHTML = ml.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
    $('pdf').addEventListener('click', function () { root.querySelectorAll('.dx-rv').forEach(function (x) { x.classList.add('is-in'); }); onReveal.forEach(function (o) { if (!o[2]) { o[1](); o[2] = 1; } }); setTimeout(function () { window.print(); }, 400); });

    /* apparition au défilement + graphiques */
    var secs = root.querySelectorAll('.dx-sec:not([hidden]) .dx-wrap, .dx-ledger:not([hidden]), .dx-cta .dx-wrap');
    secs.forEach(function (s) { s.classList.add('dx-rv'); });
    var fire = function (target) { onReveal.forEach(function (o) { if (!o[2] && (o[0] === target || o[0].contains(target) || target.contains(o[0]))) { o[2] = 1; o[1](); } }); };
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); fire(en.target); io.unobserve(en.target); } }); }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
      secs.forEach(function (s) { io.observe(s); });
    } else { secs.forEach(function (s) { s.classList.add('is-in'); fire(s); }); }

    /* bouton collant (téléphone) */
    var stick = $('wa2'), cta = document.getElementById('parler'), hero = root.querySelector('.dx-hero');
    var upStick = function () { var hb = hero.getBoundingClientRect().bottom, cb = cta.getBoundingClientRect().top; stick.classList.toggle('is-on', hb < 0 && cb > window.innerHeight); };
    window.addEventListener('scroll', upStick, { passive: true }); upStick();

    /* redessin si la largeur change */
    var lw = window.innerWidth, rt;
    window.addEventListener('resize', function () { if (window.innerWidth === lw) return; lw = window.innerWidth; clearTimeout(rt); rt = setTimeout(function () { redraws.forEach(function (f) { f(false); }); }, 150); });
  }

  /* ---------- graphique : prix des voisines (points) ---------- */
  function dotStrip(box, nbs, you, med, gap, anim) {
    box.innerHTML = '';
    var W = Math.max(300, box.clientWidth), small = W < 560, R = small ? 7 : 9;
    var laneN = 92, laneY = small ? 200 : 214, axisY = laneY + 62, H = axisY + 30, padL = small ? 6 : 132, padR = 10;
    var vals = nbs.map(function (n) { return n.p; }).concat(ok(you) ? [you] : []).concat(ok(med) ? [med] : []);
    var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    var step = (hi - lo) > 2.4e6 ? 500000 : 250000, lab = (hi - lo) > 2.4e6 ? 1e6 : 500000;
    lo = Math.floor(lo * 0.94 / step) * step; hi = Math.ceil(hi * 1.03 / step) * step;
    var x = function (v) { return padL + (v - lo) / (hi - lo) * (W - padL - padR); };
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, 'aria-hidden': 'true' }, box);
    var fade = function (n, delay) { if (anim && !reduce) { n.style.opacity = 0; n.style.transition = 'opacity .8s ' + delay + 's'; requestAnimationFrame(function () { requestAnimationFrame(function () { n.style.opacity = 1; }); }); } };
    for (var v = lo; v <= hi + 1; v += step) {
      var major = Math.abs(v / lab - Math.round(v / lab)) < 1e-6;
      el('line', { x1: x(v), x2: x(v), y1: 34, y2: axisY, stroke: major ? '#EFE7E1' : '#F6F1ED', 'stroke-width': 1 }, svg);
      if (major) txt(svg, x(v), axisY + 22, kshort(v), { 'text-anchor': 'middle', 'font-size': 12, fill: '#8C8086' });
    }
    el('line', { x1: padL, x2: W - padR, y1: axisY, y2: axisY, stroke: '#E9E0D8' }, svg);
    // couloirs
    if (!small) {
      txt(svg, 0, laneN + 4, (fr ? 'VOS VOISINES' : 'YOUR NEIGHBOURS'), { 'font-size': 11, fill: '#8C8086', 'letter-spacing': '.18em' });
      txt(svg, 0, laneY + 4, (fr ? 'VOTRE VILLA' : 'YOUR VILLA'), { 'font-size': 11, fill: '#3F2A3A', 'letter-spacing': '.18em' });
    }
    el('line', { x1: padL, x2: W - padR, y1: laneY, y2: laneY, stroke: '#F1EAE4', 'stroke-dasharray': '2 4' }, svg);
    // médiane
    if (ok(med)) {
      var mx = x(med), anchor = mx > W - 150 ? 'end' : 'middle';
      el('line', { x1: mx, x2: mx, y1: 24, y2: axisY, stroke: '#A8705A', 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }, svg);
      txt(svg, mx, 14, T.nbMed + ' · ' + grp(med), { 'text-anchor': anchor, 'font-size': 12, fill: '#8B5A46' });
    }
    // essaim des voisines
    var placed = [], gapY = R * 2 + 3;
    nbs.slice().sort(function (a, b) { return a.p - b.p; }).forEach(function (n, i) {
      var cx = x(n.p), k = 0, cy;
      for (;;) { cy = laneN + (k === 0 ? 0 : (k % 2 ? -1 : 1) * Math.ceil(k / 2) * gapY); var clash = placed.some(function (p) { return Math.abs(p[1] - cy) < 1 && Math.abs(p[0] - cx) < R * 2 + 2; }); if (!clash || k > 8) break; k++; }
      placed.push([cx, cy]);
      var c = el('circle', { cx: cx, cy: cy, r: R, fill: '#CBBFB8', stroke: '#fff', 'stroke-width': 1.5 }, svg);
      fade(c, 0.1 + i * 0.05);
      hover(c, T.tipNb({ price: idr(n.p), plat: n.plat, dist: ok(n.dist) ? km(n.dist) : '', rate: ok(n.r) ? '★ ' + n.r.toLocaleString(L) + (ok(n.rv) ? ' (' + n.rv + ')' : '') : '' }));
    });
    // votre villa + écart jusqu'à la médiane
    if (ok(you)) {
      var yx = x(you), g = el('g', {}, svg);
      if (ok(med) && Math.abs(x(med) - yx) > 30) {
        var x1 = Math.min(yx, x(med)), x2 = Math.max(yx, x(med));
        el('line', { x1: x1 + R + 6, x2: x2 - 4, y1: laneY, y2: laneY, stroke: '#A8705A', 'stroke-width': 2 }, g);
        el('path', { d: 'M' + (x2 - 4) + ' ' + (laneY - 4) + ' L' + x2 + ' ' + laneY + ' L' + (x2 - 4) + ' ' + (laneY + 4), fill: 'none', stroke: '#A8705A', 'stroke-width': 1.5 }, g);
        if (ok(gap) && x2 - x1 > 140) txt(g, (x1 + x2) / 2 + R / 2, laneY - 12, T.gapTxt(gap), { 'text-anchor': 'middle', 'font-size': small ? 12 : 13, fill: '#8B5A46' });
      }
      el('circle', { cx: yx, cy: laneY, r: R + 10, fill: '#3F2A3A', 'fill-opacity': .1 }, g);
      el('circle', { cx: yx, cy: laneY, r: R + 3, fill: '#3F2A3A', stroke: '#fff', 'stroke-width': 2.5 }, g);
      txt(g, yx, laneY + R + 30, grp(you), { 'text-anchor': yx < 60 ? 'start' : 'middle', 'font-size': small ? 15 : 17, fill: '#3F2A3A', class: 't-num' });
      fade(g, 0.9);
      hover(g, '<b>' + T.nbYou + '</b><br>' + idr(you) + ' / ' + (fr ? 'nuit' : 'night'));
    }
  }

  /* ---------- graphique : 12 mois (colonnes doubles) ---------- */
  function columns(box, rows, anim) {
    box.innerHTML = '';
    var W = Math.max(300, box.clientWidth), small = W < 560, H = small ? 260 : 340, padL = small ? 34 : 48, padB = 34, top = 14;
    var max = Math.max.apply(null, rows.map(function (r) { return Math.max(r.t, r.u); }));
    var stepV = max > 40e6 ? 10e6 : max > 16e6 ? 5e6 : max > 6e6 ? 2e6 : 1e6, ym = Math.ceil(max / stepV) * stepV;
    var y = function (v) { return top + (1 - v / ym) * (H - padB - top); };
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, 'aria-hidden': 'true' }, box);
    for (var v = 0; v <= ym + 1; v += stepV) {
      el('line', { x1: padL, x2: W, y1: y(v), y2: y(v), stroke: v === 0 ? '#E9E0D8' : '#F1EAE4' }, svg);
      txt(svg, padL - 10, y(v) + 4, v === 0 ? '0' : mshort(v), { 'text-anchor': 'end', 'font-size': 11, fill: '#8C8086' });
    }
    var band = (W - padL) / rows.length, bw = Math.max(5, Math.min(22, band * (small ? 0.3 : 0.26))), gp = small ? 2 : 4;
    rows.forEach(function (r, i) {
      var cx = padL + band * i + band / 2;
      var hit = el('rect', { x: cx - band / 2, y: top, width: band, height: H - padB - top, fill: 'transparent' }, svg);
      var b1 = el('rect', { x: cx - bw - gp / 2, y: y(r.t), width: bw, height: y(0) - y(r.t), rx: Math.min(3, bw / 3), fill: '#CBBFB8' }, svg);
      var b2 = el('rect', { x: cx + gp / 2, y: y(r.u), width: bw, height: y(0) - y(r.u), rx: Math.min(3, bw / 3), fill: 'url(#dxg)' }, svg);
      txt(svg, cx, H - 12, small ? T.months[r.i].slice(0, 1).toUpperCase() : T.months[r.i], { 'text-anchor': 'middle', 'font-size': 12, fill: '#8C8086' });
      [b1, b2].forEach(function (b, j) { b.style.transformBox = 'fill-box'; b.style.transformOrigin = 'bottom'; if (anim && !reduce) { b.style.transform = 'scaleY(0)'; b.style.transition = 'transform 1s cubic-bezier(.22,.61,.36,1) ' + (i * 0.06 + j * 0.12) + 's'; requestAnimationFrame(function () { requestAnimationFrame(function () { b.style.transform = 'scaleY(1)'; }); }); } });
      var h = T.tipMo(T.monthsL[r.i].charAt(0).toUpperCase() + T.monthsL[r.i].slice(1), r.n, mio(r.t), mio(r.u));
      [hit, b1, b2].forEach(function (n) { hover(n, h); n.addEventListener('pointerenter', function () { hit.setAttribute('fill', 'rgba(210,164,140,.08)'); }); n.addEventListener('pointerleave', function () { hit.setAttribute('fill', 'transparent'); }); });
    });
    var defs = el('defs', {}, svg), lg = el('linearGradient', { id: 'dxg', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    el('stop', { offset: '0', 'stop-color': '#A8705A' }, lg); el('stop', { offset: '1', 'stop-color': '#8B5A46' }, lg);
  }

  /* ---------- carte (tuiles OpenStreetMap, position floue ~1 km) ---------- */
  function map(box, lat, lng) {
    var Z = 13, n = Math.pow(2, Z);
    var tx = (lng + 180) / 360 * n, rad = lat * Math.PI / 180, ty = (1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2 * n;
    var draw = function () {
      box.innerHTML = '';
      var W = box.clientWidth || 600, H = box.clientHeight || 380;
      var px = tx * 256, py = ty * 256, x0 = px - W / 2, y0 = py - H / 2;
      var t = document.createElement('div'); t.className = 'dx-map__tiles'; 
      for (var i = Math.floor(x0 / 256); i <= Math.floor((x0 + W) / 256); i++) for (var j = Math.floor(y0 / 256); j <= Math.floor((y0 + H) / 256); j++) {
        var im = document.createElement('img'); im.alt = ''; im.loading = 'lazy'; im.referrerPolicy = 'origin'; im.decoding = 'async';
        im.onerror = function () { this.style.visibility = 'hidden'; }; im.src = 'https://tile.openstreetmap.org/' + Z + '/' + i + '/' + j + '.png';
        im.style.left = (i * 256 - x0) + 'px'; im.style.top = (j * 256 - y0) + 'px'; t.appendChild(im);
      }
      box.appendChild(t);
      var zz = document.createElement('div'); zz.className = 'dx-map__zone'; zz.style.left = W / 2 + 'px'; zz.style.top = H / 2 + 'px'; box.appendChild(zz);
      var cap = document.createElement('div'); cap.className = 'dx-map__cap'; cap.innerHTML = '<span>' + esc(T.mapCap) + '</span><span>© OpenStreetMap</span>'; box.appendChild(cap);
    };
    draw(); redraws.push(draw);
  }
})();
