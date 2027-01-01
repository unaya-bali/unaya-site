# Articles « Guides » (FR/EN) + page d'index. Génère src/pages/{fr,en}/Guide*.html et Guides.html.
# Les chiffres reprennent ceux du site (guide Investir, simulateur, tarifs) ; sources citées en bas d'article.
import os, json, re
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.abspath(os.path.join(HERE, '..', 'src', 'pages'))
ROUTES = json.load(open(os.path.join(SRC, '..', 'routes.json')))
def R(p, l): return ROUTES[p][l]
DATE = {'fr': '16 novembre 2026', 'en': '16 November 2026'}
ISO = '2026-11-16'

A = {}
# ---------------------------------------------------------------- 1. Leasehold
A['GuideLeasehold'] = dict(img='arawa-allee.jpg', min=7, fr=dict(
 title='Leasehold à Bali : comment ça marche, que vérifier | Unaya',
 desc="Le leasehold à Bali expliqué simplement : durée, prolongation, taxes, rôle du notaire, ce qu’il faut écrire dans le bail et les pièges à éviter.",
 card="Le leasehold à Bali expliqué simplement : durée, prolongation, taxes, rôle du notaire, ce qu’il faut faire écrire dans le bail et les pièges à éviter en 2026.",  # carte de /fr/guides/ inchangée (30/12/2026)
 kick='Acheter à Bali', h1='Leasehold à Bali : comment ça marche, et que vérifier avant de signer',
 lead="La plupart des étrangers qui « achètent » une villa à Bali signent en réalité un leasehold : un bail de longue durée sur le terrain. C’est légal, courant et solide, à condition de savoir ce qu’on signe. Voici l’essentiel, sans jargon.",
 body=[
  ('Le leasehold, c’est quoi exactement ?', [
   "Un étranger ne peut pas être pleinement propriétaire d’un terrain en Indonésie. Le leasehold (<em>hak sewa</em>) contourne la question de façon légale : vous louez le terrain au propriétaire indonésien pour une longue durée, par un bail signé chez le notaire, et vous êtes propriétaire de ce que vous construisez dessus pendant toute cette durée.",
   "Le loyer du bail est payé en une fois, au début. C’est pour ça qu’on parle « d’acheter » un leasehold : en pratique, on achète le droit d’occuper, de louer et de revendre le terrain jusqu’à la fin du bail."]),
  ('Combien de temps dure un leasehold ?', [
   "Le plus souvent entre 20 et 30 ans, parfois plus. Ce qui compte n’est pas seulement la durée, mais ce qui se passe à la fin : une bonne option de prolongation vaut parfois plus que cinq années de plus.",
   "Exemple concret : le bail du terrain d’Arawa Villas, à Balangan, court jusqu’au 21 mars 2055, avec une option de 30 ans supplémentaires au prix du marché du moment. Quand on achète une villa existante, on achète les années qui restent : une villa avec 28 ans de bail ne vaut pas une villa avec 12 ans."]),
  ('Ce qu’il faut faire écrire dans le bail', [
   "<strong>La durée et la date de fin</strong>, noir sur blanc.",
   "<strong>La prolongation</strong> : est-elle prévue ? À quel prix (fixé à l’avance, indexé, ou « au prix du marché ») ? Avec quel préavis ?",
   "<strong>Le droit de sous-louer</strong> aux voyageurs et <strong>le droit de céder</strong> le bail : sans eux, vous ne pouvez ni louer ni revendre facilement.",
   "<strong>Le sort de la construction</strong> en fin de bail : en général elle revient au propriétaire du terrain, sauf accord contraire.",
   "<strong>Qui signe</strong> : le titulaire du certificat de propriété, et souvent sa famille. Un bail signé par une seule personne alors que le terrain appartient à plusieurs héritiers est une source classique de litiges."]),
  ('Les vérifications avant de signer', [
   "Le notaire vérifie le certificat au cadastre (BPN), rédige et enregistre l’acte. Mais il ne remplace pas une vérification complète. Avant de signer, il faut contrôler :",
   "<strong>Le zonage</strong> : le terrain doit être dans une zone qui autorise ce que vous voulez faire. Pour louer aux voyageurs, on cherche en général la zone rose (tourisme) sur le plan officiel (RDTR).",
   "<strong>L’accès</strong> : une vraie route d’accès, pas un passage toléré par le voisin.",
   "<strong>Les permis</strong> (PBG, SLF) si la villa est déjà construite, et le respect des règles de construction.",
   "<strong>Les litiges</strong> en cours sur le terrain ou dans la famille du propriétaire. Un avocat indépendant est utile pour ça."]),
  ('Les taxes', [
   "Le loyer d’un bail est soumis à un impôt final de 10 % côté propriétaire du terrain (PPh 4(2)), souvent retenu au moment du paiement : vérifiez dans le contrat qui le paie. Les droits de mutation (BPHTB, jusqu’à 5 %) et l’impôt de 2,5 % du vendeur concernent les transferts de propriété (pleine propriété, HGB), pas un simple bail.",
   "Ensuite, si la villa est louée aux voyageurs, la taxe sur les nuitées (PBJT) est de 10 % dans la régence de Badung."]),
  ('Et pour louer la villa aux voyageurs ?', [
   "C’est le point qui a changé en 2026. Depuis mai, Bali n’accepte plus dans le système OSS les nouvelles demandes de PT PMA (sociétés à capitaux étrangers) pour l’hébergement touristique. Concrètement, depuis mai 2026, à Bali, les nouvelles PT PMA ne peuvent plus demander certains codes d’activité, dont des codes d’hébergement : vérifiez avec votre notaire quel code elle pourra obtenir.",
   "La solution la plus simple : confier la villa à une société de gestion déjà en règle, comme Unaya Villa Management, qui la loue pour vous et vous reverse les revenus chaque mois. Et à éviter absolument : acheter au nom d’un ami indonésien (prête-nom). Le bien lui appartient légalement, et ces montages sont interdits."]),
 ],
 key=('À retenir', ['Un leasehold, c’est un bail long (souvent 20-30 ans) signé chez le notaire.', 'La prolongation, le droit de sous-louer et le droit de céder doivent être écrits.', 'Vérifiez zonage, accès, permis et litiges : le notaire ne fait pas tout.', 'Pour louer à la nuit en 2026, passez par une société de gestion licenciée.']),
 links=['VraiCout', 'Investir', 'VillasAVendre', 'GuideRendement', 'Terrains'],
 src=[('Guide Unaya : investir à Bali (sources officielles citées)', '/fr/investir-a-bali/#sources'), ('NusaBali — 18 codes d’activité fermés aux nouvelles PT PMA (22/07/2026)', 'https://www.nusabali.com/berita/226314/gubernur-koster-batasi-akses-oss-bagi-pma-lindungi-ruang-usaha-umkm-bali')]),
 en=dict(
 title='Leasehold in Bali: How It Works & What to Check | Unaya',
 desc="Leasehold in Bali explained simply: length, extension, taxes, the notary’s role, what to put in the lease and the pitfalls to avoid in 2026.",
 kick='Buying in Bali', h1='Leasehold in Bali: how it works, and what to check before signing',
 lead="Most foreigners who “buy” a villa in Bali actually sign a leasehold: a long lease on the land. It is legal, common and solid, as long as you know what you are signing. Here are the essentials, without jargon.",
 body=[
  ('What exactly is a leasehold?', [
   "A foreigner cannot fully own land in Indonesia. A leasehold (<em>hak sewa</em>) solves this legally: you lease the land from the Indonesian owner for a long period, through a lease signed before a notary, and you own what you build on it for that whole period.",
   "The lease is paid upfront, in one go. That is why people talk about “buying” a leasehold: in practice, you buy the right to occupy, rent out and resell the land until the lease ends."]),
  ('How long does a leasehold last?', [
   "Usually 20 to 30 years, sometimes more. What matters is not only the length but what happens at the end: a good extension option can be worth more than five extra years.",
   "A real example: the land lease of Arawa Villas, in Balangan, runs until 21 March 2055, with an option for 30 more years at the market price at that time. When you buy an existing villa you buy the remaining years: a villa with 28 years left is not worth the same as one with 12."]),
  ('What to put in the lease', [
   "<strong>The length and the end date</strong>, in black and white.",
   "<strong>The extension</strong>: is there one? At what price (fixed in advance, indexed, or “market price”)? With how much notice?",
   "<strong>The right to sublet</strong> to guests and <strong>the right to transfer</strong> the lease: without them you can neither rent out nor resell easily.",
   "<strong>What happens to the building</strong> at the end: it usually goes to the landowner, unless agreed otherwise.",
   "<strong>Who signs</strong>: the holder of the land certificate, and often their family. A lease signed by one person when the land belongs to several heirs is a classic source of disputes."]),
  ('Checks before signing', [
   "The notary checks the land certificate at the land office (BPN), drafts and registers the deed. But that is not a full due diligence. Before signing, check:",
   "<strong>Zoning</strong>: the plot must be in a zone that allows what you plan. To rent to guests, you usually look for the pink (tourism) zone on the official plan (RDTR).",
   "<strong>Access</strong>: a real access road, not a path the neighbour tolerates.",
   "<strong>Permits</strong> (PBG, SLF) if the villa is already built, and compliance with building rules.",
   "<strong>Disputes</strong> over the land or within the owner’s family. An independent lawyer is useful here."]),
  ('Taxes', [
   "Lease payments carry a 10% final tax on the landowner’s side (PPh 4(2)), often withheld at payment: check in the contract who pays it. Transfer duty (BPHTB, up to 5%) and the seller’s 2.5% tax apply to ownership transfers (freehold, HGB), not to a simple lease.",
   "Then, if the villa is rented to guests, the tax on nightly stays (PBJT) is 10% in Badung regency."]),
  ('And renting the villa to guests?', [
   "This is what changed in 2026. Since May, Bali no longer accepts new PT PMA (foreign-owned company) applications for tourist accommodation in the OSS system. In practice, since May 2026, new PT PMA companies in Bali can no longer apply for some activity codes, including accommodation codes: check with your notary which code yours can obtain.",
   "The simplest solution: hand the villa to a management company that is already licensed, such as Unaya Villa Management, which rents it out for you and pays you the income every month. And avoid at all costs buying in an Indonesian friend’s name (nominee): the property legally belongs to them, and these arrangements are banned."]),
 ],
 key=('Key points', ['A leasehold is a long lease (often 20–30 years) signed before a notary.', 'Extension, the right to sublet and the right to transfer must be in writing.', 'Check zoning, access, permits and disputes: the notary does not do it all.', 'To rent by the night in 2026, go through a licensed management company.']),
 links=['VraiCout', 'Investir', 'VillasAVendre', 'GuideRendement', 'Terrains'],
 src=[('Unaya guide: investing in Bali (official sources listed)', '/invest-in-bali/#sources'), ('NusaBali — 18 business codes closed to new PT PMA (22/07/2026)', 'https://www.nusabali.com/berita/226314/gubernur-koster-batasi-akses-oss-bagi-pma-lindungi-ruang-usaha-umkm-bali')]))

# ---------------------------------------------------------------- 2. Rendement
A['GuideRendement'] = dict(img='suma-piscine.jpg', min=6, fr=dict(
 title='Rentabilité d’une villa à Bali : ce qu’elle rapporte | Unaya',
 desc="Rentabilité d’une villa à Bali : revenu brut, commissions, taxe de 10 %, gestion, charges, rendement net. Un exemple chiffré et les pièges à éviter.",
 kick='Investir à Bali', h1='Rentabilité d’une villa à Bali : combien elle rapporte vraiment',
 lead="On lit souvent « 15 à 20 % de rendement par an ». La réalité est plus modeste, mais reste intéressante quand la villa est bien placée et bien gérée. Voici le calcul complet, avec un exemple réel de prix, sans rien oublier.",
 body=[
  ('Le revenu brut : nuits louées × prix moyen', [
   "Tout part de deux chiffres : le prix moyen par nuit et le nombre de nuits louées dans l’année. Prenons une villa de 2 ou 3 chambres bien située dans le sud de Bali, louée en moyenne IDR 3 000 000 la nuit, occupée 65 % de l’année : 237 nuits.",
   "Revenu brut : 237 × 3 000 000 = <strong>IDR 711 millions</strong> par an."]),
  ('Ce qui part avant d’arriver chez vous', [
   "<strong>Les plateformes</strong> (Airbnb, Booking…) prennent en moyenne autour de 15 % : environ IDR 107 millions. Moins si une partie des réservations se fait en direct sur votre site.",
   "<strong>La taxe sur les nuitées (PBJT)</strong> : 10 % dans la régence de Badung, comprise dans le prix affiché. Environ IDR 65 millions.",
   "<strong>La gestion</strong> : chez Unaya, 18 % calculés sur ce qui reste après plateformes et taxe, soit environ IDR 97 millions. Attention : certaines sociétés calculent leur commission sur le brut, ce qui change beaucoup le résultat.",
   "<strong>Les charges</strong> : personnel, électricité, eau, internet, entretien de la piscine et du jardin, linge, petites réparations, et une réserve pour remplacer le mobilier. Comptez environ 20 % du brut : IDR 142 millions."]),
  ('Le résultat : le revenu net', [
   "711 − 107 − 65 − 97 − 142 = <strong>environ IDR 300 millions</strong> par an, soit IDR 25 millions par mois, ou à peu près 16 500 USD par an.",
   "Si la villa a coûté 250 000 USD, le rendement net est d’environ <strong>6,6 % par an</strong>, avant impôt sur le revenu. C’est dans la fourchette que donnent les études de marché pour une villa bien gérée une fois lancée : 6 à 10 %."]),
  ('Les pièges à éviter', [
   "<strong>Les promesses de 15-20 %</strong> : elles oublient souvent les commissions, la taxe et les mois creux.",
   "<strong>La première année</strong> : il faut le temps d’avoir des avis et de bien se placer. Le rendement est en général plus bas au début.",
   "<strong>La durée du bail</strong> : en leasehold, la villa perd de la valeur au fil des années qui restent. Un bon rendement sur un bail court peut être un mauvais investissement.",
   "<strong>La licence</strong> : depuis 2026, les annonces sans licence peuvent être retirées des plateformes. Une villa non louable ne rapporte rien."]),
  ('Ce qui fait vraiment monter les revenus', [
   "L’emplacement (près d’une plage, d’un spot de surf, d’une zone animée), les photos, des prix ajustés chaque jour selon la demande, la vitesse de réponse aux voyageurs et les avis. Une villa notée 9,8/10 se loue plus cher et plus souvent qu’une villa à 8,5.",
   "Pour faire le calcul avec vos propres chiffres, utilisez <a href='/fr/investir-a-bali/#simulateur'>notre simulateur</a>, ou demandez-nous une estimation gratuite pour votre villa."]),
 ],
 key=('À retenir', ['Revenu net ≈ 40 à 50 % du brut, avant impôts.', 'Rendement réaliste d’une villa bien gérée : 6 à 10 % par an.', 'Regardez sur quelle base est calculée la commission de gestion.', 'Le bail restant et la licence comptent autant que le prix par nuit.']),
 links=['ProprietairesTarifs', 'Investir', 'GuideGestion'],
 src=[('Guide Unaya : investir à Bali, rendement et revenu net', '/fr/investir-a-bali/#sources'), ('Simulateur de rendement Unaya', '/fr/investir-a-bali/#simulateur')]),
 en=dict(
 title='Bali Villa Rental Yield: An Honest Calculation | Unaya',
 desc="What a villa in Bali really earns: gross income, commissions, 10% tax, management, running costs, net yield. A worked example and the pitfalls to avoid.",
 kick='Investing in Bali', h1='How much does a villa in Bali earn? An honest calculation',
 lead="You often read “15 to 20% yield a year”. The reality is more modest, but still attractive when the villa is well located and well run. Here is the full calculation, with a real price example, leaving nothing out.",
 body=[
  ('Gross income: nights booked × average rate', [
   "Everything starts with two numbers: the average nightly rate and the number of nights booked in the year. Take a well-located 2- or 3-bedroom villa in south Bali, rented at IDR 3,000,000 a night on average, booked 65% of the year: 237 nights.",
   "Gross income: 237 × 3,000,000 = <strong>IDR 711 million</strong> a year."]),
  ('What goes out before it reaches you', [
   "<strong>Platforms</strong> (Airbnb, Booking…) take around 15% on average: about IDR 107 million. Less if some bookings come direct through your website.",
   "<strong>Tax on nightly stays (PBJT)</strong>: 10% in Badung regency, included in the displayed rate. About IDR 65 million.",
   "<strong>Management</strong>: at Unaya, 18% calculated on what remains after platforms and tax, about IDR 97 million. Careful: some companies calculate their commission on gross, which changes the result a lot.",
   "<strong>Running costs</strong>: staff, electricity, water, internet, pool and garden upkeep, linen, small repairs, and a reserve to replace furniture. Allow about 20% of gross: IDR 142 million."]),
  ('The result: net income', [
   "711 − 107 − 65 − 97 − 142 = <strong>about IDR 300 million</strong> a year, i.e. IDR 25 million a month, or roughly USD 16,500 a year.",
   "If the villa cost USD 250,000, the net yield is about <strong>6.6% a year</strong>, before income tax. That is within the range market studies give for a well-run villa once established: 6 to 10%."]),
  ('Pitfalls to avoid', [
   "<strong>Promises of 15–20%</strong>: they often forget commissions, tax and the low months.",
   "<strong>The first year</strong>: it takes time to build reviews and find your place. Yield is usually lower at the start.",
   "<strong>Lease length</strong>: on a leasehold, the villa loses value as the remaining years shrink. A good yield on a short lease can be a poor investment.",
   "<strong>The licence</strong>: since 2026, listings without a licence can be removed from platforms. A villa you cannot rent earns nothing."]),
  ('What really lifts income', [
   "Location (near a beach, a surf spot, a lively area), photos, prices adjusted every day to demand, how fast you reply to guests, and reviews. A villa rated 9.8/10 rents for more, and more often, than one at 8.5.",
   "To run the numbers with your own figures, use <a href='/invest-in-bali/#simulateur'>our simulator</a>, or ask us for a free estimate for your villa."]),
 ],
 key=('Key points', ['Net income ≈ 40–50% of gross, before taxes.', 'Realistic yield for a well-run villa: 6–10% a year.', 'Check what base the management commission is calculated on.', 'Remaining lease and licence matter as much as the nightly rate.']),
 links=['ProprietairesTarifs', 'Investir', 'GuideGestion'],
 src=[('Unaya guide: investing in Bali, yield and net income', '/invest-in-bali/#sources'), ('Unaya yield simulator', '/invest-in-bali/#simulateur')]))

# ---------------------------------------------------------------- 3. Gestion
A['GuideGestion'] = dict(img='suma-chambre-1.jpg', min=9, iso='2026-12-09', date={'fr': '9 décembre 2026', 'en': '9 December 2026'}, fr=dict(
 title='Gestion de villa à Bali : services, prix et contrat | Unaya',
 desc="Gestion de villa à Bali : ce que fait une société de gestion, les commissions du marché, la base de calcul, les licences 2026 et les points à vérifier dans le contrat.",
 kick='Propriétaires', h1='Gestion de villa à Bali : ce que fait une société de gestion, et combien ça coûte',
 lead="Louer une villa à Bali depuis l’étranger, c’est un vrai métier : voyageurs à toute heure, équipe à encadrer, taxes, licences, pannes. Une société de gestion s’en occupe à votre place. Voici ce qu’elle fait, ce que ça coûte vraiment, ce qui a changé en 2026 et comment comparer les offres.",
 body=[
  ('Ce que fait une société de gestion de villa', [
   "<strong>Le marketing</strong> : les annonces sur Airbnb, Booking, Expedia et le site de la villa, les photos, les textes, et surtout les prix, ajustés chaque jour selon la saison et la demande.",
   "<strong>Les voyageurs</strong> : les réponses avant le séjour, l’arrivée, l’assistance 24h/24, le départ, et les avis.",
   "<strong>La villa</strong> : le personnel (ménage, jardin, piscine), le linge, les courses de base, l’entretien et les réparations.",
   "<strong>Les chiffres</strong> : l’encaissement, le paiement de la taxe sur les nuitées (PBJT), les dépenses avec justificatifs et un rapport chaque mois."]),
  ('Gestion complète ou marketing seul ?', [
   "La plupart des sociétés proposent deux niveaux. En <strong>gestion complète</strong>, elles s’occupent de tout, de l’annonce jusqu’au versement de vos revenus : c’est la formule à choisir si vous vivez loin de Bali.",
   "En <strong>marketing seul</strong> (ou « gestion en ligne »), elles gèrent les annonces, les prix et les messages des voyageurs, et vous gardez la villa en main sur place : ménage, personnel, entretien. C’est moins cher, mais il faut quelqu’un de fiable sur place.",
   "Chez Unaya, les deux existent : <a href='/fr/proprietaires/services/'>le détail des services</a> montre ce qui est compris dans chaque formule."]),
  ('Combien ça coûte ?', [
   "La plupart des sociétés se paient par une commission sur les revenus locatifs. Pour une gestion complète à Bali, on voit souvent autour de 20 % ; certaines offres en ligne plus légères sont autour de 15 %.",
   "Chez Unaya : <strong>gestion complète à partir de 18 %</strong>, ou <strong>marketing seul à 11 %</strong> si vous gérez la villa sur place. Aucun frais fixe, aucun frais d’entrée. Les shootings photo et vidéo sont facturés à part. Nous comparons les tarifs affichés par six gestionnaires de Bali dans <a href='/fr/guides/cout-gestion-villa-bali/'>combien coûte la gestion d'une villa à Bali</a>."]),
  ('Le piège : la base de calcul', [
   "Deux sociétés à 18 % ne coûtent pas la même chose. Sur IDR 10 000 000 de réservations, une commission calculée sur le brut fait IDR 1 800 000. Calculée après les plateformes (≈ 15 %) et la taxe de 10 %, comme chez Unaya, elle fait environ IDR 1 366 000.",
   "Demandez toujours : la commission est-elle calculée sur le brut, ou après plateformes et taxe ? Et qu’est-ce qui est facturé en plus (linge, photos, petits travaux, frais de dossier) ?"]),
  ('Les prix et les plateformes : là où se fait le revenu', [
   "Une villa bien gérée ne se loue pas au même prix toute l’année. Les prix montent en juillet-août et pour les fêtes de fin d’année, baissent en saison des pluies, et changent avec les événements et la concurrence du quartier. Une bonne société revoit ses prix chaque jour et règle les durées minimales pour éviter les nuits isolées impossibles à louer.",
   "Elle diffuse aussi la villa sur plusieurs plateformes avec un logiciel qui synchronise les calendriers (un « channel manager »), pour ne jamais avoir de double réservation. Les réservations en direct sur le site de la villa évitent la commission des plateformes : chez Unaya, les voyageurs peuvent réserver et payer par carte en ligne.",
   "Pour voir comment ces chiffres se traduisent en revenu net, lisez notre guide <a href='/fr/guides/combien-rapporte-une-villa-a-bali/'>combien rapporte une villa à Bali</a>."]),
  ('Licences et taxes : ce qui a changé en 2026', [
   "Plusieurs règles ont changé en 2026 pour les villas louées aux voyageurs. Ce qui suit est une information générale, pas un avis juridique : pour votre cas, demandez à votre notaire ou à votre comptable.",
   "<strong>Les plateformes vérifient les licences</strong> : depuis mai 2026, le ministère du Tourisme demande à Airbnb, Booking et aux autres de ne vendre aucun hébergement sans numéro d’entreprise valable (NIB), vérifié avec son code d’activité (KBLI) dans le système officiel OSS. Les annonces sans licence peuvent être retirées.",
   "<strong>De nouveaux codes d’activité</strong> : depuis le 15 juin 2026, OSS utilise la liste KBLI 2025. Le code « villa » 55193 devient 55203. Les licences existantes passent au nouveau code à la prochaine démarche dans OSS.",
   "<strong>Les sociétés étrangères (PT PMA)</strong> : depuis mai 2026, à Bali, les nouvelles PT PMA ne peuvent plus demander certains codes d’activité, dont des codes d’hébergement. Avant de créer une société pour louer une villa, vérifiez avec votre notaire quel code elle pourra obtenir ; passer par une société de gestion déjà en règle peut être une solution.",
   "<strong>La taxe sur les nuitées (PBJT)</strong> : 10 % du prix payé par le voyageur, à déclarer et payer chaque mois à la régence (Badung, Tabanan…). La villa doit avoir son numéro fiscal local (NPWPD)."]),
  ('Ce que doit montrer votre relevé mensuel', [
   "Un bon relevé vous permet de tout vérifier sans poser de question : la liste des réservations (dates, plateforme, prix), les commissions des plateformes, la taxe, chaque dépense avec son justificatif, la commission de gestion, et le montant qui vous est versé.",
   "Demandez aussi un accès en ligne pour suivre les réservations et les revenus en temps réel. Chez Unaya, chaque propriétaire a son <a href='https://owners.unayabali.com'>espace propriétaire</a> et reçoit son relevé et son versement au plus tard le 10 du mois suivant."]),
  ('Les points à vérifier dans le contrat', [
   "<strong>La durée et le préavis</strong> : pouvez-vous arrêter facilement si ça ne vous convient pas ?",
   "<strong>Le rapport mensuel</strong> : réservations, revenus, dépenses avec justificatifs, et l’accès à un espace en ligne.",
   "<strong>Qui fixe les prix</strong>, et votre droit d’utiliser la villa vous-même.",
   "<strong>Les dépenses</strong> : à partir de quel montant la société doit vous demander votre accord.",
   "<strong>La licence</strong> : au nom de qui la villa est louée, et qui s’occupe de la taxe sur les nuitées."]),
  ('Où trouver une société de gestion à Bali ?', [
   "Choisissez une société présente près de votre villa : une équipe à 20 minutes intervient vite, une équipe à une heure de route beaucoup moins. Nous proposons la <a href='/fr/zones/uluwatu-jimbaran/'>gestion de villa à Uluwatu et Jimbaran</a>, à <a href='/fr/zones/tanah-lot-canggu/'>Tanah Lot et Canggu</a> et à <a href='/fr/zones/seminyak-kerobokan/'>Seminyak et Kerobokan</a>.",
   "Avant de signer, demandez à voir des villas déjà gérées, leurs notes sur Airbnb et Booking, et un exemple de relevé mensuel. Les villas gérées par Unaya ont 4,93/5 sur Airbnb et SUMA Bali 9,8/10 sur Booking."]),
  ('Gérer seul, ou avec une société ?', [
   "Gérer seul, c’est garder la commission, mais aussi répondre aux voyageurs la nuit, en plusieurs langues, fixer les prix au jugé, recruter et encadrer l’équipe, payer les taxes et gérer la pompe de piscine en panne un samedi soir. Depuis l’étranger, c’est rarement tenable.",
   "Une bonne société de gestion se paie en général par de meilleurs revenus : plus de nuits louées, de meilleurs prix et de meilleurs avis. Pour voir ce que nous ferions pour votre villa, consultez notre page <a href='/fr/proprietaires/'>gestion de villa à Bali</a> ou <a href='/fr/proprietaires/confier-ma-villa/'>demandez une estimation gratuite</a>."]),
 ],
 key=('À retenir', ['Gestion complète : souvent 15 à 20 % du marché ; Unaya dès 18 %.', 'Vérifiez la base de calcul de la commission.', 'Exigez un rapport mensuel avec justificatifs et un accès en ligne.', 'En 2026, la licence (NIB, code KBLI) et la taxe PBJT sont essentielles pour rester sur les plateformes.']),
 links=['Proprietaires', 'ProprietairesTarifs', 'GuideRendement'],
 src=[('Own Property Abroad — Property management costs in Indonesia', 'https://ownpropertyabroad.com/indonesia/property-management-cost-and-pricing'), ('Ministère du Tourisme (Kemenpar), communiqué du 26/05/2026 sur les licences des hébergements vendus en ligne', 'https://api.kemenpar.go.id/storage/app/uploads/public/6a1/57b/f0b/6a157bf0b736a912215746.pdf'), ('OSS — conversion du code KBLI 55193', 'https://oss.go.id/en/kbli/konversi/55193'), ('Province de Bali — accès OSS limité pour les PMA (juillet 2026)', 'https://www.baliprov.go.id/web/gubernur-koster-batasi-akses-oss-untuk-pma-di-sejumlah-kbli-lindungi-umkm-lokal-dari-persaingan-tidak-sehat/'), ('Tarifs Unaya', '/fr/proprietaires/tarifs/')]),
 en=dict(
 title='Villa Management in Bali: Costs & How to Choose | Unaya',
 desc="How to choose a villa management company in Bali: what it does, market fees, the calculation base, 2026 licences and what to check in the contract.",
 card="Villa management in Bali: what a management company does, market commissions, the calculation base, 2026 licences and what to check in the contract.",  # texte de la carte sur /guides/ inchangé (consigne du 25/12 : seule la page du guide change)
 kick='Owners', h1='Villa management in Bali: what a manager does, and what it costs',
 lead="Renting out a villa in Bali from abroad is a real job: guests at any hour, staff to supervise, taxes, licences, breakdowns. A management company does it for you. Here is what it does, what it really costs, what changed in 2026 and how to compare offers.",
 body=[
  ('What a villa management company does', [
   "<strong>Marketing</strong>: listings on Airbnb, Booking, Expedia and the villa’s website, photos, copy, and above all pricing, adjusted every day to season and demand.",
   "<strong>Guests</strong>: replies before the stay, check-in, 24/7 support, check-out, and reviews.",
   "<strong>The villa</strong>: staff (cleaning, garden, pool), linen, basic supplies, maintenance and repairs.",
   "<strong>The numbers</strong>: collecting payments, paying the tax on nightly stays (PBJT), expenses with receipts and a report every month."]),
  ('Full management or marketing only?', [
   "Most companies offer two levels. With <strong>full management</strong> they handle everything, from the listing to paying out your income: the plan to choose if you live far from Bali.",
   "With <strong>marketing only</strong> (or “online management”) they run the listings, pricing and guest messages, and you keep the villa in hand on site: cleaning, staff, upkeep. It costs less, but you need someone reliable on the ground.",
   "Unaya offers both: <a href='/owners/services/'>our services page</a> shows what each plan includes."]),
  ('Management company, Airbnb manager, rental agency or booking platform?', [
   "These names are often mixed up, but they do not do the same job:",
   "<strong>A management company</strong> runs the whole villa for the owner: listings and prices, guests, staff, upkeep, tax and the monthly statement.",
   "<strong>An Airbnb manager</strong> (or co-host) runs the listing and the guests on Airbnb, usually for a commission.",
   "<strong>A rental agency</strong> (or booking agency) sells nights, often on its own website or to travel agents, and takes a commission per booking. It usually does not run the villa day to day.",
   "<strong>A booking platform</strong> (Airbnb, Booking.com) is a marketplace that takes a commission on each booking. It does not run the villa.",
   "<strong>A destination management company</strong> (DMC) organises trips for groups and travel agencies. It may book a villa, but it does not manage it.",
   "AFTER:Before signing, ask who does what on site (staff, maintenance, tax), not only who sells the nights."]),
  ('How much does it cost?', [
   "Most companies charge a commission on rental income. For full management in Bali you often see around 20%; some lighter online offers are around 15%.",
   "At Unaya: <strong>full management from 18%</strong>, or <strong>marketing only at 11%</strong> if you run the villa on site. No fixed fees, no set-up fee. Photo and video shoots are charged separately. We compare the rates published by six Bali managers in <a href='/guides/villa-management-cost-bali/'>how much villa management costs in Bali</a>."]),
  ('The trap: the calculation base', [
   "Two companies at 18% do not cost the same. On IDR 10,000,000 of bookings, a commission on gross is IDR 1,800,000. Calculated after platforms (≈ 15%) and the 10% tax, as at Unaya, it is about IDR 1,366,000.",
   "Always ask: is the commission on gross, or after platforms and tax? And what is billed on top (linen, photos, small works, admin fees)?"]),
  ('Pricing and platforms: where the income is made', [
   "A well-run villa does not rent at the same price all year. Rates go up in July–August and over the year-end holidays, down in the rainy season, and move with events and nearby competition. A good manager reviews prices every day and sets minimum stays to avoid single nights that cannot be sold.",
   "It also lists the villa on several platforms with software that syncs the calendars (a “channel manager”), so there is never a double booking. Direct bookings on the villa’s own website avoid platform commission: at Unaya, guests can book and pay by card online.",
   "To see how these figures turn into net income, read our guide <a href='/guides/bali-villa-rental-income/'>how much does a villa in Bali earn</a>."]),
  ('Licences and taxes: what changed in 2026', [
   "Several rules changed in 2026 for villas rented to travellers. What follows is general information, not legal advice: for your own case, ask your notary or accountant.",
   "<strong>Platforms check licences</strong>: since May 2026, Indonesia’s Ministry of Tourism asks Airbnb, Booking and the others not to sell any accommodation without a valid business number (NIB), checked together with its activity code (KBLI) in the government OSS system. Unlicensed listings can be removed.",
   "<strong>New activity codes</strong>: since 15 June 2026, OSS uses the KBLI 2025 list. The “villa” code 55193 becomes 55203. Existing licences move to the new code at the next OSS procedure.",
   "<strong>Foreign-owned companies (PT PMA)</strong>: since May 2026, new PT PMA companies in Bali can no longer apply for some activity codes, including accommodation codes. Before setting up a company to rent out a villa, check with your notary which code it can obtain; going through a licensed management company can be the solution.",
   "<strong>The tax on nightly stays (PBJT)</strong>: 10% of what the guest pays, declared and paid every month to the regency (Badung, Tabanan…). The villa needs its local tax number (NPWPD)."]),
  ('What your monthly statement should show', [
   "A good statement lets you check everything without asking: the list of bookings (dates, platform, price), platform commissions, the tax, every expense with its receipt, the management commission, and the amount paid to you.",
   "Also ask for online access to follow bookings and income in real time. At Unaya, every owner has an <a href='https://owners.unayabali.com'>owner portal</a> and receives the statement and payout by the 10th of the following month."]),
  ('What to check in the contract', [
   "<strong>Length and notice</strong>: can you stop easily if you are not happy?",
   "<strong>The monthly report</strong>: bookings, income, expenses with receipts, and access to an online portal.",
   "<strong>Who sets prices</strong>, and your right to use the villa yourself.",
   "<strong>Expenses</strong>: above what amount the company must ask for your approval.",
   "<strong>The licence</strong>: in whose name the villa is rented out, and who handles the tax on nightly stays."]),
  ('How to choose a villa management company in Bali', [
   "Choose a company based near your villa: a team 20 minutes away reacts fast, a team an hour’s drive away much less so. We offer <a href='/areas/uluwatu-jimbaran/'>villa management in Uluwatu & Jimbaran</a>, in <a href='/areas/tanah-lot-canggu/'>Tanah Lot & Canggu</a> and in <a href='/areas/seminyak-kerobokan/'>Seminyak & Kerobokan</a>.",
   "Before signing, ask to see villas already under management, their ratings on Airbnb and Booking, and a sample monthly statement. The villas managed by Unaya are rated 4.93/5 on Airbnb, and SUMA Bali 9.8/10 on Booking."]),
  ('Manage it yourself, or with a company?', [
   "Doing it yourself saves the commission, but means answering guests at night in several languages, guessing prices, hiring and supervising staff, paying taxes and dealing with a broken pool pump on a Saturday night. From abroad, it rarely works.",
   "A good management company usually pays for itself through better income: more nights booked, better rates and better reviews. To see what we would do for your villa, visit our <a href='/owners/'>villa management in Bali</a> page or <a href='/owners/list-your-villa/'>ask for a free estimate</a>."]),
 ],
 key=('Key points', ['Full management: often 15–20% in the market; Unaya from 18%.', 'Check the commission’s calculation base.', 'Insist on a monthly report with receipts and online access.', 'In 2026, the licence (NIB, KBLI code) and PBJT tax are essential to stay on the platforms.']),
 links=['Proprietaires', 'ProprietairesTarifs', 'GuideRendement'],
 src=[('Own Property Abroad — Property management costs in Indonesia', 'https://ownpropertyabroad.com/indonesia/property-management-cost-and-pricing'), ('Ministry of Tourism (Kemenpar), press release of 26/05/2026 on licences of accommodation sold online', 'https://api.kemenpar.go.id/storage/app/uploads/public/6a1/57b/f0b/6a157bf0b736a912215746.pdf'), ('OSS — conversion of KBLI code 55193', 'https://oss.go.id/en/kbli/konversi/55193'), ('Bali Province — OSS access limited for PMA companies (July 2026)', 'https://www.baliprov.go.id/web/gubernur-koster-batasi-akses-oss-untuk-pma-di-sejumlah-kbli-lindungi-umkm-lokal-dari-persaingan-tidak-sehat/'), ('Unaya pricing', '/owners/pricing/')]))

# ---------------------------------------------------------------- 4. Où louer
A['GuideOuLoger'] = dict(img='suma-g1.jpg', min=5, fr=dict(
 title='Où louer une villa à Bali : Uluwatu, Canggu, Seminyak ou Tanah Lot ? | Unaya',
 desc="Où louer une villa à Bali ? Uluwatu, Jimbaran, Canggu, Seminyak, Tanah Lot : le style de chaque quartier, pour qui, et nos conseils pour bien choisir sa villa.",
 kick='Voyageurs', h1='Où louer une villa à Bali : Uluwatu, Canggu, Seminyak ou Tanah Lot ?',
 lead="Bali est plus grande qu’on ne le pense, et la circulation peut transformer 20 km en une heure de route. Choisir le bon quartier compte autant que choisir la bonne villa. Voici les principaux secteurs pour louer une villa, et pour qui ils sont faits.",
 body=[
  ('Uluwatu et Jimbaran : falaises, surf et plages', [
   "Tout au sud, sur la péninsule de Bukit. Des plages de sable blanc entre les falaises (Balangan, Bingin, Padang Padang, Melasti), le temple d’Uluwatu au coucher du soleil, et Jimbaran avec sa baie et ses restaurants de poisson sur le sable.",
   "Pour qui : couples, familles, surfeurs, et tous ceux qui veulent du calme près de l’aéroport (30 à 50 minutes). Nos villas ici : SUMA Bali et Rumah Jambu, à Balangan."]),
  ('Canggu : cafés, surf et vie de quartier', [
   "Le secteur le plus animé de la côte ouest : cafés, coworkings, restaurants, beach clubs et plages de surf. Idéal si vous voulez tout faire à pied ou en scooter, moins si vous cherchez le silence.",
   "Pour qui : jeunes voyageurs, nomades digitaux, groupes d’amis."]),
  ('Tanah Lot et Nyanyi : rizières et sable noir', [
   "Juste à l’ouest de Canggu, la côte devient campagne : rizières, plages de sable noir, et le temple de Tanah Lot sur son rocher. Les restaurants de Canggu et de Pererenan restent à 15-25 minutes.",
   "Pour qui : familles, longs séjours, ceux qui veulent le Bali des rizières. Notre villa ici : YUGA Bali, à Nyanyi, qui se loue à la chambre ou en entier."]),
  ('Seminyak et Kerobokan : restaurants et beach clubs', [
   "Seminyak et Petitenget, ce sont les restaurants, les boutiques et les beach clubs au bord de la plage. Kerobokan et Umalas, juste derrière, sont plus calmes, avec de grandes villas familiales.",
   "Pour qui : ceux qui veulent sortir le soir, faire du shopping, et rester à 30-45 minutes de l’aéroport."]),
  ('Nos conseils pour bien choisir sa villa', [
   "<strong>Regardez le trajet</strong> entre la villa et ce que vous voulez faire, pas seulement la distance.",
   "<strong>Vérifiez que la villa est en règle</strong> : depuis 2026, les annonces sans licence peuvent être retirées des plateformes, parfois après la réservation.",
   "<strong>Réservez en direct</strong> quand c’est possible : vous parlez à l’équipe qui vous accueille, et c’est souvent moins cher (chez Unaya, −15 % dès 7 nuits).",
   "<strong>Pensez au transfert</strong> depuis l’aéroport et à un scooter ou un chauffeur sur place : à Bali, on ne se déplace pas à pied."]),
 ],
 key=('En bref', ['Calme, plages et surf près de l’aéroport : Uluwatu et Jimbaran.', 'Animation et cafés : Canggu.', 'Rizières et grands espaces : Tanah Lot et Nyanyi.', 'Restaurants et beach clubs : Seminyak.']),
 links=['Villas', 'ZoneUluwatu', 'ZoneTanahLot'],
 src=[('Nos villas à Bali', '/fr/villas/'), ('Services voyageurs : transfert, chauffeur, scooter', '/fr/services-voyageurs/')]),
 en=dict(
 title='Best Areas to Rent a Villa in Bali: Where to Stay | Unaya',
 crumb='Where to Rent a Villa in Bali',
 desc="Where to rent a villa in Bali? Uluwatu, Jimbaran, Canggu, Seminyak, Tanah Lot: the feel of each area, who it suits, and our tips for choosing your villa.",
 kick='Guests', h1='Where to rent a villa in Bali: Uluwatu, Canggu, Seminyak or Tanah Lot?',
 lead="Bali is bigger than you think, and traffic can turn 20 km into an hour’s drive. Choosing the right area matters as much as choosing the right villa. Here are the main areas to rent a villa, and who they suit.",
 body=[
  ('Uluwatu & Jimbaran: cliffs, surf and beaches', [
   "At the very south, on the Bukit peninsula. White-sand beaches between the cliffs (Balangan, Bingin, Padang Padang, Melasti), Uluwatu temple at sunset, and Jimbaran with its bay and seafood restaurants on the sand.",
   "Who it suits: couples, families, surfers, and anyone wanting calm close to the airport (30–50 minutes). Our villas here: SUMA Bali and Rumah Jambu, in Balangan."]),
  ('Canggu: cafés, surf and neighbourhood life', [
   "The liveliest area on the west coast: cafés, coworking, restaurants, beach clubs and surf beaches. Great if you want to do everything on foot or by scooter, less so if you want silence.",
   "Who it suits: young travellers, digital nomads, groups of friends."]),
  ('Tanah Lot & Nyanyi: rice fields and black sand', [
   "Just west of Canggu, the coast turns to countryside: rice fields, black-sand beaches, and Tanah Lot temple on its rock. Canggu and Pererenan restaurants are 15–25 minutes away.",
   "Who it suits: families, long stays, anyone after rice-field Bali. Our villa here: YUGA Bali, in Nyanyi, rented by the room or as a whole."]),
  ('Seminyak & Kerobokan: restaurants and beach clubs', [
   "Seminyak and Petitenget are restaurants, boutiques and beach clubs by the sea. Kerobokan and Umalas, just behind, are quieter, with big family villas.",
   "Who it suits: those who want nights out, shopping, and to stay 30–45 minutes from the airport."]),
  ('Our tips for choosing your villa', [
   "<strong>Look at travel time</strong> between the villa and what you want to do, not just distance.",
   "<strong>Check the villa is licensed</strong>: since 2026, unlicensed listings can be removed from platforms, sometimes after you have booked.",
   "<strong>Book direct</strong> when you can: you talk to the team that welcomes you, and it is often cheaper (at Unaya, −15% from 7 nights).",
   "<strong>Plan the airport transfer</strong> and a scooter or driver on site: in Bali you don’t get around on foot."]),
 ],
 key=('In short', ['Calm, beaches and surf near the airport: Uluwatu & Jimbaran.', 'Buzz and cafés: Canggu.', 'Rice fields and space: Tanah Lot & Nyanyi.', 'Restaurants and beach clubs: Seminyak.']),
 links=['Villas', 'ZoneUluwatu', 'ZoneTanahLot'],
 src=[('Our villas in Bali', '/villas/'), ('Guest services: transfer, driver, scooter', '/guest-services/')]))


# ---------------------------------------------------------------- 5. Coût de la gestion (22/12/2026, article du mois n° 1 de l'Agent SEO)
A['GuideCout'] = {'img': 'rj-salon.jpg', 'min': 5, 'iso': '2026-12-22', 'pub': '2026-12-22', 'date': {'fr': '22 décembre 2026', 'en': '22 December 2026'}, 'fr': {'title': "Combien coûte la gestion d'une villa à Bali ? | Unaya", 'desc': "La gestion d'une villa à Bali coûte 8 à 25 % des revenus locatifs. Tarifs de 6 gestionnaires, base de calcul, forfaits, frais en plus, Unaya 11 % / 18 %.", 'kick': 'Propriétaires', 'h1': "Combien coûte la gestion d'une villa à Bali ?", 'lead': "<strong>Réponse courte :</strong> la gestion d'une villa à Bali coûte en général 8 % à 25 % des revenus locatifs : environ 8 à 15 % pour le marketing seul, 14 à 25 % pour la gestion complète. Regardez sur quoi le pourcentage est calculé, et s'il y a un forfait mensuel. Chez Unaya : 11 % ou dès 18 %, après plateformes et taxe.", 'body': [("Ce qu'affichent les gestionnaires à Bali", ['(Les chiffres ci-dessous sont les tarifs que les sociétés affichent sur leur propre site, relevés le 22 décembre 2026. Les tarifs changent : vérifiez-les avant de signer.)', 'RAW:<div class="gd-table"><table><thead><tr><th>Société</th><th>Formule légère (marketing)</th><th>Gestion complète</th><th>Calculé sur</th><th>Forfait mensuel</th></tr></thead><tbody><tr><td>Bali Management Villas</td><td>9 %</td><td>18 %</td><td>le prix affiché (avant commission des plateformes)</td><td>aucun ; personnel et frais de la villa non compris</td></tr><tr><td>Villa Bali Management</td><td>10–15 %</td><td>15–25 %</td><td>chaque réservation</td><td>gestion complète : 1 à 2,5 millions IDR par mois en plus</td></tr><tr><td>Bukit Vista</td><td>10–15 % (« Inspired Branding »)</td><td>20 %</td><td>le revenu d\'hébergement</td><td>non indiqué</td></tr><tr><td>Manta Villas</td><td>dès 15 %</td><td>dès 15 %</td><td>le revenu des réservations</td><td>aucun</td></tr><tr><td>balivilla.management</td><td>8 %</td><td>14 %</td><td>chaque réservation</td><td>formule sur place à part : 4 millions IDR par mois</td></tr><tr><td>Apex Property</td><td colspan="2">10–20 % (pas de détail par formule)</td><td>non indiqué</td><td>non indiqué</td></tr><tr class="gd-us"><td><strong>Unaya</strong></td><td><strong>11 %</strong></td><td><strong>dès 18 %</strong></td><td><strong>le revenu après commission des plateformes et taxe PBJT de 10 %</strong></td><td><strong>aucun</strong></td></tr></tbody></table></div>', 'Le pourcentage seul dit donc peu de chose. Trois points changent le vrai coût.']), ('1. La base de calcul', ["Le même pourcentage coûte plus cher pris sur le prix brut que sur ce qui reste après les plateformes et la taxe. Sur 10 000 000 IDR de réservations, 15 % du prix brut font 1 500 000 IDR : plus que 18 % chez Unaya, qui font 1 366 364 IDR parce qu'ils sont calculés après plateformes et taxe. L'exemple détaillé est sur <a href='/fr/proprietaires/tarifs/'>notre page tarifs</a>."]), ('2. Les forfaits mensuels', ['Certains contrats ajoutent un forfait mensuel à la commission, par exemple 1 à 2,5 millions IDR par mois pour la gestion complète chez Villa Bali Management. Sur un an, cela fait 12 à 30 millions IDR, payés même un mois avec peu de réservations. Unaya ne facture aucun frais fixe ni abonnement : nous sommes payés seulement quand la villa est réservée.']), ('3. Ce qui est facturé en plus', ["La commission paie le travail du gestionnaire. Elle ne paie presque jamais les frais de la villa : salaires du personnel, électricité, eau, internet, piscine et jardin, linge, réparations. Bali Management Villas l'écrit clairement : le personnel et les frais de fonctionnement ne sont pas compris dans sa commission. Bukit Vista donne un mois en exemple : 30 millions IDR de revenus, 6 millions IDR de commission (20 %) et 9 millions IDR de frais de fonctionnement.", "Demandez la liste de ce qui est facturé à part : photos, linge, petits travaux, frais administratifs, et toute marge sur les factures. En gestion complète chez Unaya, les frais de la villa (personnel, énergie, entretien) sont payés sur la part de la villa et figurent dans le rapport financier détaillé de chaque mois et dans l'accès propriétaire en ligne ; les séances photo, vidéo et drone sont facturées à part.", "Les formules d'Unaya et ce que chacune comprend sont sur <a href='/fr/proprietaires/tarifs/'>notre page tarifs</a>."]), ('Les questions à poser avant de signer', ['RAW:<ul class="gd-list"><li>La commission est-elle calculée sur le prix brut, ou après plateformes et taxe ?</li><li>Y a-t-il un forfait mensuel, des frais de mise en place ou une durée minimale de contrat ?</li><li>Quels frais sont facturés en plus, et avec quels justificatifs ?</li><li>Qui fixe les prix, et à quelle fréquence sont-ils revus ?</li><li>Quand le relevé est-il envoyé, et y a-t-il un accès propriétaire en ligne ?</li></ul>', "Pour le reste (licences, contrat, relevé mensuel), lisez notre guide <a href='/fr/guides/gestion-de-villa-a-bali/'>gestion de villa à Bali</a>."]), ('FAQ', ['RAW:<div class="u-faq gd-faq"><details><summary>Un gestionnaire à 15 % est-il moins cher qu\'un gestionnaire à 18 % ?</summary><p>Pas toujours. 15 % du prix brut peut coûter plus que 18 % du revenu qui reste après plateformes et taxe, et un forfait mensuel change le total. Comparez le montant que vous paieriez sur le même mois de réservations.</p></details><details><summary>Y a-t-il des frais fixes chez Unaya ?</summary><p>Non. Aucun frais fixe, aucun abonnement : 11 % (marketing seul) ou dès 18 % (gestion complète) du revenu après commission des plateformes et taxe PBJT de 10 %. Le taux exact de la gestion complète dépend de la villa et est fixé dans le contrat.</p></details><details><summary>La commission comprend-elle le personnel et les factures de la villa ?</summary><p>En général non. Le personnel, l\'énergie, l\'entretien et le linge sont les frais de la villa, payés sur la part du propriétaire. Demandez sa liste à chaque société.</p></details></div>', "AFTER:Pour savoir ce que votre villa pourrait rapporter avec nous, <a href='/fr/proprietaires/confier-ma-villa/'>demandez une estimation gratuite</a> : réponse sous 24 heures."])], 'links': ['ProprietairesTarifs', 'GuideGestion', 'Proprietaires'], 'src': [('Tarifs affichés sur leur site, relevés le 22/12/2026 : balimanagement.villas/pricing/ ; villabalimanagement.com ; bukitvista.com/bali-villa-management/ ; mantavillas.com/bali-villa-management/pricing ; balivilla.management ; apexbali.com ; unayabali.com/fr/proprietaires/tarifs/.', None)]}, 'en': {'title': 'How Much Does Villa Management Cost in Bali? | Unaya', 'desc': "Villa management in Bali costs 8–25% of rental income. Rates published by 6 Bali managers, gross vs net base, monthly fees, extras, and Unaya's 11% / 18%.", 'kick': 'Owners', 'h1': 'How much does villa management cost in Bali?', 'lead': '<strong>Short answer:</strong> villa management in Bali usually costs 8% to 25% of rental income: about 8–15% for marketing only, 14–25% for full management. Check what the percentage is calculated on, and any monthly fee. At Unaya: 11% or from 18%, after platforms and tax.', 'body': [('What managers in Bali publish', ['(The figures below are the rates companies publish on their own websites, noted on 22 December 2026. Rates change: check them before you sign.)', 'RAW:<div class="gd-table"><table><thead><tr><th>Company</th><th>Lighter plan (marketing)</th><th>Full management</th><th>Calculated on</th><th>Monthly fee</th></tr></thead><tbody><tr><td>Bali Management Villas</td><td>9%</td><td>18%</td><td>published rate (before platform commission)</td><td>none; staff and running costs not included</td></tr><tr><td>Villa Bali Management</td><td>10–15%</td><td>15–25%</td><td>per booking</td><td>full management: IDR 1–2.5 million a month on top</td></tr><tr><td>Bukit Vista</td><td>10–15% (“Inspired Branding”)</td><td>20%</td><td>accommodation revenue</td><td>not mentioned</td></tr><tr><td>Manta Villas</td><td>from 15%</td><td>from 15%</td><td>booking revenue</td><td>none</td></tr><tr><td>balivilla.management</td><td>8%</td><td>14%</td><td>per booking</td><td>separate on-site plan: IDR 4 million a month</td></tr><tr><td>Apex Property</td><td colspan="2">10–20% (no detail by plan)</td><td>not stated</td><td>not stated</td></tr><tr class="gd-us"><td><strong>Unaya</strong></td><td><strong>11%</strong></td><td><strong>from 18%</strong></td><td><strong>income after platform commission and the 10% PBJT tax</strong></td><td><strong>none</strong></td></tr></tbody></table></div>', 'So the percentage alone tells you little. Three things change the real cost.']), ('1. The calculation base', ["The same percentage costs more when it is taken on the gross price than on what is left after the platforms and the tax. On IDR 10,000,000 of bookings, 15% of the gross price is IDR 1,500,000: more than 18% at Unaya, which is IDR 1,366,364 because it is calculated after platforms and tax. The detailed example is on <a href='/owners/pricing/'>our pricing page</a>."]), ('2. Fixed monthly fees', ['Some contracts add a monthly fee to the commission, for example IDR 1 to 2.5 million a month for full management at Villa Bali Management. Over a year, that is IDR 12 to 30 million, paid even in a month with few bookings. Unaya charges no fixed fee and no subscription: we are paid only when the villa is booked.']), ('3. What is billed on top', ["The commission pays the manager's work. It almost never pays for the villa's running costs: staff salaries, electricity, water, internet, pool and garden, linen, repairs. Bali Management Villas says it plainly: staff and operating expenses are not included in its commission. Bukit Vista gives an example month: IDR 30 million of revenue, IDR 6 million of fees (20%) and IDR 9 million of running costs.", "Ask for the list of what is billed separately: photos, linen, small works, admin fees, and any markup on bills. With Full Management at Unaya, the running costs (staff, energy, maintenance) are paid from the villa's share and shown in the detailed monthly financial report and in the owner portal; photo, video and drone shoots are charged separately.", "The plans and what each includes at Unaya are on <a href='/owners/pricing/'>our pricing page</a>."]), ('Questions to ask before you sign', ['RAW:<ul class="gd-list"><li>Is the commission calculated on the gross price, or after platforms and tax?</li><li>Is there a monthly fee, a set-up fee or a minimum length of contract?</li><li>Which costs are billed on top, and with which receipts?</li><li>Who sets the prices, and how often are they reviewed?</li><li>When is the statement sent, and is there an online owner portal?</li></ul>', "For the rest (licences, contract, monthly report), read our guide <a href='/guides/villa-management-in-bali/'>villa management in Bali: what a manager does</a>."]), ('FAQ', ['RAW:<div class="u-faq gd-faq"><details><summary>Is a 15% manager cheaper than an 18% manager?</summary><p>Not always. 15% of the gross price can cost more than 18% of the income left after platforms and tax, and a monthly fee changes the total. Compare the amount you would pay on the same month of bookings.</p></details><details><summary>Are there fixed fees at Unaya?</summary><p>No. No fixed fee, no subscription: 11% (marketing only) or from 18% (full management) of the income after platform commission and the 10% PBJT tax. The exact full-management rate depends on the villa and is set in the contract.</p></details><details><summary>Does the commission include the villa\'s staff and bills?</summary><p>Usually not. Staff, energy, maintenance and linen are the villa\'s running costs, paid from the owner\'s share. Ask each company for its list.</p></details></div>', "AFTER:To see what your villa could earn with us, <a href='/owners/list-your-villa/'>ask for a free estimate</a>: we reply within 24 hours."])], 'links': ['ProprietairesTarifs', 'GuideGestion', 'Proprietaires'], 'src': [('Rates published on their websites, noted 22/12/2026: balimanagement.villas/pricing/ ; villabalimanagement.com ; bukitvista.com/bali-villa-management/ ; mantavillas.com/bali-villa-management/pricing ; balivilla.management ; apexbali.com ; unayabali.com/owners/pricing/.', None)]}}

# ---------------------------------------------------------------- 6. Acheter un terrain (mis en ligne le 02/01/2027 heure de Bali = 01/01 heure de Zurich, article du mois n° 2 de l'Agent SEO, validé par le chef d'orchestre)
A['GuideTerrain'] = dict(img='terrain-melasti-plage.jpg', min=6, iso='2027-01-02', pub='2027-01-02', date={'fr': '2 janvier 2027', 'en': '2 January 2027'}, fr=dict(
 title='Acheter un terrain à Bali quand on est étranger | Unaya',
 desc="Acheter un terrain à Bali quand on est étranger : bail ou PT PMA, prix par are, taxes (et quand les payer), papiers à vérifier, étapes chez le notaire.",
 kick='Acheter à Bali', h1='Acheter un terrain à Bali quand on est étranger',
 lead="<strong>En bref :</strong> un étranger ne peut pas acheter un terrain à Bali en pleine propriété à son nom. Il le prend en bail chez le notaire, ou l'achète par une société PT PMA. Dans les deux cas, on vérifie le certificat, le zonage et l'accès avant de verser le moindre acompte.",
 intro=["(Règles lues dans les textes officiels indonésiens, à jour du 1er janvier 2027. Elles changent souvent : faites valider votre dossier par un notaire foncier (PPAT) et un avocat avant de signer.)",
  "Ce que veulent dire « leasehold », « Hak Pakai » et « PT PMA » est expliqué dans <a href='/fr/investir-a-bali/'>notre guide Investir à Bali</a> et <a href='/fr/guides/leasehold-bali/'>le guide du leasehold</a>. Ici, on parle de ce qui se passe quand on achète vraiment : le prix, les taxes et leur date, les papiers, et l'ordre des étapes."],
 body=[
  ("Prix d'un terrain à Bali : bail ou pleine propriété, sur un exemple réel", [
   "À Bali, un terrain s'affiche au are (100 m²) : par are et par an pour un bail, par are pour la pleine propriété. Voici le calcul sur <a href='/fr/terrains/melasti-uluwatu/'>notre terrain de 500 m² à Melasti, Uluwatu</a> (zone rose, certificat SHM) :",
   'RAW:<div class="gd-table"><table><thead><tr><th></th><th>Bail de 30 ans</th><th>Pleine propriété (par une PT PMA)</th></tr></thead><tbody><tr><td>Prix affiché</td><td>21 000 000 IDR par are et par an</td><td>990 000 000 IDR par are</td></tr><tr><td>Calcul</td><td>5 ares × 21 000 000 × 30 ans</td><td>5 ares × 990 000 000</td></tr><tr><td>Total</td><td>3 150 000 000 IDR</td><td>4 950 000 000 IDR</td></tr><tr><td>Ce que vous obtenez</td><td>le droit d\'utiliser le terrain 30 ans, avec une option de 30 ans de plus</td><td>un droit de construire (HGB) au nom de la société, pas un Hak Milik</td></tr></tbody></table></div>',
   "Les prix changent beaucoup d'un quartier à l'autre : comparez toujours le prix par are et par an, et la durée qui reste. <a href='/fr/terrains/'>Voir nos terrains à vendre</a>"]),
  ('Les taxes : qui paie quoi, et surtout quand', [
   "Pour un <strong>bail</strong>, pas de droit de mutation ni d'impôt de 2,5 % : le loyer a son propre impôt, expliqué dans <a href='/fr/guides/leasehold-bali/'>le guide du leasehold</a>.",
   "Pour un <strong>achat</strong> (pleine propriété par une PT PMA), deux taxes, à des dates précises :",
   "<strong>L'acheteur paie la BPHTB</strong> (droit de mutation) : jusqu'à 5 % du prix, ou de la valeur fiscale (NJOP) si elle est plus haute, après un abattement d'au moins 80 000 000 IDR. Cet abattement ne vaut que pour votre <strong>premier</strong> achat dans la régence. La taxe est due <strong>dès la signature de la promesse de vente (PPJB)</strong>, pas seulement à l'acte final. Sur le terrain de 500 m² : au plus 5 % × (4 950 000 000 − 80 000 000) ≈ 243 500 000 IDR (taux exact de la régence de Badung à confirmer par le notaire).",
   "<strong>Le vendeur paie 2,5 % du prix</strong> : 123 750 000 IDR sur l'exemple. Il est dû sur <strong>chaque somme reçue, acompte compris</strong>, au plus tard le 15 du mois suivant. Ensuite, le bureau des impôts donne une lettre de vérification, au plus tard 3 jours ouvrés après une demande complète.",
   "AFTER:Pourquoi c'est important pour vous : le notaire ne peut pas signer l'acte sans la preuve de paiement de la BPHTB (sinon, amende de 10 000 000 IDR par acte), ni sans la lettre des impôts du vendeur. Et le bureau foncier n'inscrit rien sans la preuve de la BPHTB. Une taxe oubliée, c'est un rendez-vous de signature repoussé."]),
  ('Les papiers à vérifier avant de payer', [
   'RAW:<ol class="gd-list">'
   "<li><strong>Le certificat original</strong> (SHM, HGB ou Hak Pakai), au nom de la personne qui signe. Les vieux papiers de terrain coutumier (girik, letter C, petok D) ne prouvent plus la propriété depuis le 2 février 2026 : si le vendeur n'a que ça, il doit d'abord faire enregistrer le terrain au bureau foncier.</li>"
   "<li><strong>Le contrôle du certificat au bureau foncier (BPN)</strong> par le notaire, avec le plan de bornage officiel.</li>"
   "<li><strong>Le zonage</strong> : la couleur du terrain sur le plan officiel (RDTR) ne suffit pas, il faut la liste des activités permises dans la sous-zone. Pour louer une villa aux voyageurs, la villa doit y être prévue. Le plan se lit sur GISTARU, le site du ministère ATR/BPN. <a href='/fr/investir-a-bali/#zonage'>Lire le zonage d'un terrain</a></li>"
   "<li><strong>L'accès, les permis et les héritiers du propriétaire</strong> : la liste est dans <a href='/fr/guides/leasehold-bali/'>le guide du leasehold</a>.</li></ol>"]),
  ("Les étapes d'un achat de terrain, dans l'ordre", [
   'RAW:<ol class="gd-list">'
   "<li><strong>Les vérifications</strong> ci-dessus, avant tout acompte.</li>"
   "<li><strong>L'offre et l'acompte.</strong> Pour un achat, le vendeur doit déjà payer 2,5 % de cet acompte avant le 15 du mois suivant.</li>"
   "<li><strong>La promesse de vente (PPJB)</strong> chez le notaire : votre BPHTB devient due.</li>"
   "<li><strong>Le solde</strong>, l'impôt du vendeur et sa lettre de vérification (3 jours ouvrés au plus si le dossier est complet).</li>"
   "<li><strong>L'acte de vente (AJB)</strong> devant le notaire foncier (PPAT), les deux parties et au moins 2 témoins. Le PPAT l'envoie au bureau foncier au plus tard 7 jours ouvrés après.</li>"
   "<li><strong>Le certificat au nom de la PT PMA.</strong></li></ol>",
   "Pour un bail, c'est plus court : vérifications, bail signé chez le notaire, paiement du loyer."]),
  ('Les montages qui font tout perdre', [
   "<strong>Acheter au nom d'un Indonésien (prête-nom).</strong> Un acte qui fait passer un Hak Milik à un étranger, même de façon indirecte, est nul, et le terrain revient à l'État. Un accord qui dit que des actions de PT sont détenues « pour le compte » d'un autre est nul lui aussi.",
   "<strong>Une procuration irrévocable qui cache une vente.</strong> Le notaire foncier doit refuser l'acte dans ce cas, comme quand le certificat original manque ou que le terrain est en litige.",
   "<strong>Une vente « sous seing privé ».</strong> Elle ne change rien au registre : seul l'acte du PPAT transfère le terrain."]),
  ('Et si le but est de construire une villa à louer ?', [
   "Une PT PMA demande au moins 2 500 000 000 IDR de capital versé. Pour l'hébergement, les 10 milliards IDR d'investissement prévus par la loi comprennent le terrain et les bâtiments. Et depuis mai 2026, à Bali, certains codes d'hébergement sont fermés aux nouvelles PT PMA : faites vérifier par votre notaire quel code la société pourra obtenir, avant d'acheter. La voie la plus simple pour louer : <a href='/fr/proprietaires/'>confier la villa à Unaya</a>, société de gestion déjà en règle."]),
  ('Questions fréquentes', [
   'RAW:<div class="u-faq gd-faq">'
   "<details><summary>Peut-on acheter un terrain qui n'a qu'un girik ou un letter C ?</summary><p>Pas tel quel. Depuis le 2 février 2026, ces papiers ne prouvent plus la propriété : le vendeur doit d'abord faire enregistrer le terrain au bureau foncier et obtenir un certificat. On signe ensuite, sur la base du certificat.</p></details>"
   "<details><summary>Quand l'acheteur doit-il payer la BPHTB ?</summary><p>Dès la signature de la promesse de vente (PPJB), et au plus tard à l'acte de vente. Si la promesse est annulée ou changée, on demande le remboursement du trop-payé à la régence.</p></details>"
   "<details><summary>J'ai déjà acheté un bien dans la même régence : ai-je droit à l'abattement ?</summary><p>Non. L'abattement d'au moins 80 000 000 IDR ne vaut que pour le premier achat dans la régence. Pour un deuxième achat, la BPHTB se calcule sur le prix entier.</p></details></div>"]),
 ],
 key=('À retenir', ['Vérifier avant de payer.', 'Prévoir les taxes à leur date (PPJB pour l’acheteur, chaque versement pour le vendeur).', 'Ne signer que chez un notaire foncier (PPAT), jamais par prête-nom.']),
 links=['Terrains', 'Investir', 'GuideLeasehold'],
 src=[('Loi agraire UU 5/1960, art. 21 et 26 (pleine propriété réservée, actes nuls)', 'https://jdih.kemenkeu.go.id/fulltext/1960/5TAHUN~1960UU.htm'),
      ('PP 18/2021, art. 95, 96 et 104 (anciens papiers coutumiers, délai du 02/02/2026)', 'https://www.peraturan.go.id/files3/pp-no-18-tahun-2021_asli.pdf'),
      ('PP 24/1997, art. 37 à 40 (acte du PPAT, refus, envoi en 7 jours ouvrés)', 'https://peraturan.go.id/files/pp24-1997.pdf'),
      ('Loi UU 1/2022 (HKPD), art. 46, 47 et 49 (BPHTB, abattement au premier achat, due à la PPJB)', 'https://peraturan.go.id/files/uu1-2022bt.pdf'),
      ('PP 35/2023, art. 18, 59, 60 et 61 (date de la BPHTB, amende du notaire)', 'https://jdih.kemenkeu.go.id/download/06195e1e-c66b-4254-b3b0-877cfa443aa3/35TAHUN2023PP.pdf'),
      ('PP 34/2016 et PMK 81/2024, art. 193 (2,5 % du vendeur, sur chaque versement, avant le 15)', 'https://jdih.kemenkeu.go.id/FullText/2016/34TAHUN2016PP.pdf'),
      ('PER-8/PJ/2025, art. 115 à 123 (lettre de vérification en 3 jours ouvrés)', 'https://jdih.kemenkeu.go.id/download/c391f62b-eac4-47ec-8cc2-50e4fe748b13/PER-8_PJ_2025.pdf'),
      ('Règlement BKPM 5/2025 modifié par 7/2026, art. 26 et 27 (capital et investissement d’une PT PMA)', 'https://peraturan.bpk.go.id/Details/361024/permeninvesbkpm-no-7-tahun-2026-perubahan-atas-peraturan-menteri-investasi-dan-h'),
      ('Loi UU 25/2007, art. 33 (actions au nom d’un autre : nul)', 'https://jdih.kemenkeu.go.id/api/download/fulltext/2007/25tahun2007uu.htm')]),
 en=dict(
 title='Buying Land in Bali: Checks, Taxes and Timeline | Unaya',
 desc="Buying land in Bali as a foreigner: leasehold or PT PMA, price per are, taxes and when they fall due, papers to check, the notary steps in order.",
 kick='Buying in Bali', h1='Buying land in Bali: checks, taxes and timeline',
 lead="<strong>Short answer:</strong> a foreigner cannot buy land in Bali freehold in their own name. You lease it at the notary, or buy it through a PT PMA company. Either way, check the certificate, the zoning and the access before you pay any deposit.",
 intro=["(Rules read in the official Indonesian texts, up to date on 1 January 2027. They change often: have your file checked by a land notary (PPAT) and a lawyer before you sign.)",
  "What “leasehold”, “Hak Pakai” and “PT PMA” mean is explained in <a href='/invest-in-bali/'>our Invest in Bali guide</a> and <a href='/guides/leasehold-bali/'>the leasehold guide</a>. This page is about what happens when you actually buy: the price, the taxes and when they are due, the papers, and the order of the steps."],
 body=[
  ('Land prices in Bali: leasehold or freehold, on a real plot', [
   "In Bali, land is priced per are (100 m²): per are per year for a lease, per are for freehold. Here is the calculation on <a href='/land/melasti-uluwatu/'>our 500 m² plot in Melasti, Uluwatu</a> (pink zone, SHM certificate):",
   'RAW:<div class="gd-table"><table><thead><tr><th></th><th>30-year lease</th><th>Freehold (through a PT PMA)</th></tr></thead><tbody><tr><td>Listed price</td><td>IDR 21,000,000 per are per year</td><td>IDR 990,000,000 per are</td></tr><tr><td>Calculation</td><td>5 ares × 21,000,000 × 30 years</td><td>5 ares × 990,000,000</td></tr><tr><td>Total</td><td>IDR 3,150,000,000</td><td>IDR 4,950,000,000</td></tr><tr><td>What you get</td><td>the right to use the land for 30 years, with a 30-year option</td><td>a right to build (HGB) in the company\'s name, not a Hak Milik</td></tr></tbody></table></div>',
   "Prices vary a lot from one area to the next: always compare the price per are per year, and the years left. <a href='/land/'>See our land for sale</a>"]),
  ('Taxes: who pays what, and above all when', [
   "For a <strong>lease</strong>, there is no transfer duty and no 2.5% tax: the rent has its own tax, explained in <a href='/guides/leasehold-bali/'>the leasehold guide</a>.",
   "For a <strong>purchase</strong> (freehold through a PT PMA), two taxes, on set dates:",
   "<strong>The buyer pays BPHTB</strong> (transfer duty): up to 5% of the price, or of the tax value (NJOP) if that is higher, after an allowance of at least IDR 80,000,000. The allowance only applies to your <strong>first</strong> purchase in that regency. The duty is due <strong>when the sale agreement (PPJB) is signed</strong>, not only at the final deed. On the 500 m² plot: at most 5% × (4,950,000,000 − 80,000,000) ≈ IDR 243,500,000 (the exact Badung rate to be confirmed by the notary).",
   "<strong>The seller pays 2.5% of the price</strong>: IDR 123,750,000 in the example. It is due on <strong>every payment received, deposit included</strong>, by the 15th of the following month. The tax office then issues a verification letter, at the latest 3 working days after a complete request.",
   "AFTER:Why it matters to you: the notary cannot sign the deed without proof that BPHTB is paid (or faces a fine of IDR 10,000,000 per deed), nor without the seller's tax letter. And the land office records nothing without the BPHTB receipt. A forgotten tax means a postponed signing."]),
  ('Papers to check before you pay', [
   'RAW:<ol class="gd-list">'
   "<li><strong>The original certificate</strong> (SHM, HGB or Hak Pakai), in the name of the person who signs. Old customary land papers (girik, letter C, petok D) no longer prove ownership since 2 February 2026: if that is all the seller has, the land must first be registered at the land office.</li>"
   "<li><strong>The certificate check at the land office (BPN)</strong> by the notary, with the official boundary map.</li>"
   "<li><strong>The zoning</strong>: the colour on the official plan (RDTR) is not enough; you need the list of activities allowed in the sub-zone. To rent a villa to guests, villas must be listed there. The plan can be read on GISTARU, the ATR/BPN ministry's site. <a href='/invest-in-bali/#zonage'>How to read a plot's zoning</a></li>"
   "<li><strong>Access, permits and the owner's heirs</strong>: the list is in <a href='/guides/leasehold-bali/'>the leasehold guide</a>.</li></ol>"]),
  ('The steps of a land purchase, in order', [
   'RAW:<ol class="gd-list">'
   "<li><strong>The checks</strong> above, before any deposit.</li>"
   "<li><strong>The offer and the deposit.</strong> For a purchase, the seller already owes 2.5% of that deposit by the 15th of the following month.</li>"
   "<li><strong>The sale agreement (PPJB)</strong> at the notary: your BPHTB falls due.</li>"
   "<li><strong>The balance</strong>, the seller's tax and its verification letter (3 working days at most if the file is complete).</li>"
   "<li><strong>The sale deed (AJB)</strong> before the land notary (PPAT), both parties and at least 2 witnesses. The PPAT sends it to the land office within 7 working days.</li>"
   "<li><strong>The certificate in the PT PMA's name.</strong></li></ol>",
   "For a lease it is shorter: checks, lease signed at the notary, rent paid."]),
  ('Set-ups that lose you everything', [
   "<strong>Buying in an Indonesian's name (nominee).</strong> Any deed that passes a Hak Milik to a foreigner, even indirectly, is void, and the land goes to the State. An agreement saying that PT shares are held “on behalf of” someone else is void too.",
   "<strong>An irrevocable power of attorney that hides a sale.</strong> The land notary must refuse the deed in that case, as when the original certificate is missing or the land is in dispute.",
   "<strong>A private sale contract.</strong> It changes nothing in the land register: only the PPAT's deed transfers the land."]),
  ('What if the goal is a villa to rent out?', [
   "A PT PMA needs at least IDR 2,500,000,000 of paid-up capital. For accommodation, the IDR 10 billion investment set by the rules includes the land and buildings. And since May 2026, some accommodation codes are closed to new PT PMAs in Bali: have your notary check which code the company can get, before you buy. The simplest way to rent: <a href='/owners/'>hand the villa to Unaya</a>, a management company already licensed."]),
  ('FAQ', [
   'RAW:<div class="u-faq gd-faq">'
   "<details><summary>Can you buy land that only has a girik or a letter C?</summary><p>Not as it is. Since 2 February 2026, these papers no longer prove ownership: the seller must first register the land at the land office and get a certificate. You then sign on the basis of the certificate.</p></details>"
   "<details><summary>When does the buyer pay BPHTB?</summary><p>When the sale agreement (PPJB) is signed, and at the latest at the sale deed. If the agreement is cancelled or changed, you claim the overpayment back from the regency.</p></details>"
   "<details><summary>I have already bought in the same regency: do I get the allowance?</summary><p>No. The allowance of at least IDR 80,000,000 only applies to the first purchase in the regency. For a second purchase, BPHTB is calculated on the full price.</p></details></div>"]),
 ],
 key=('Key points', ['Check before you pay.', 'Plan the taxes for their date (PPJB for the buyer, every payment for the seller).', 'Only sign before a land notary (PPAT), never through a nominee.']),
 links=['Terrains', 'Investir', 'GuideLeasehold'],
 src=[('Agrarian Law UU 5/1960, art. 21 and 26 (freehold reserved, void deeds)', 'https://jdih.kemenkeu.go.id/fulltext/1960/5TAHUN~1960UU.htm'),
      ('PP 18/2021, art. 95, 96 and 104 (old customary papers, 02/02/2026 deadline)', 'https://www.peraturan.go.id/files3/pp-no-18-tahun-2021_asli.pdf'),
      ('PP 24/1997, art. 37 to 40 (PPAT deed, refusal, filing within 7 working days)', 'https://peraturan.go.id/files/pp24-1997.pdf'),
      ('Law UU 1/2022 (HKPD), art. 46, 47 and 49 (BPHTB, first-purchase allowance, due at the PPJB)', 'https://peraturan.go.id/files/uu1-2022bt.pdf'),
      ('PP 35/2023, art. 18, 59, 60 and 61 (BPHTB due date, notary fine)', 'https://jdih.kemenkeu.go.id/download/06195e1e-c66b-4254-b3b0-877cfa443aa3/35TAHUN2023PP.pdf'),
      ('PP 34/2016 and PMK 81/2024, art. 193 (seller’s 2.5%, on every payment, by the 15th)', 'https://jdih.kemenkeu.go.id/FullText/2016/34TAHUN2016PP.pdf'),
      ('PER-8/PJ/2025, art. 115 to 123 (verification letter within 3 working days)', 'https://jdih.kemenkeu.go.id/download/c391f62b-eac4-47ec-8cc2-50e4fe748b13/PER-8_PJ_2025.pdf'),
      ('BKPM Regulation 5/2025 as amended by 7/2026, art. 26 and 27 (PT PMA capital and investment)', 'https://peraturan.bpk.go.id/Details/361024/permeninvesbkpm-no-7-tahun-2026-perubahan-atas-peraturan-menteri-investasi-dan-h'),
      ('Law UU 25/2007, art. 33 (shares held for someone else: void)', 'https://jdih.kemenkeu.go.id/api/download/fulltext/2007/25tahun2007uu.htm')]))

ORDER = ['GuideLeasehold', 'GuideTerrain', 'GuideRendement', 'GuideGestion', 'GuideCout', 'GuideOuLoger']
LBL = {'fr': dict(min='min de lecture', toc='Dans cet article', rel='À lire aussi', src='Sources', upd='Mis à jour le', by='Par l’équipe Unaya',
                  cta=('Une question sur votre projet ?', 'Écrivez-nous : on vous répond sous 24 h, en français.', 'Nous contacter'), more='Lire l’article',
                  idx_t='Guides : gestion de villa, location et achat à Bali | Unaya', idx_d="Nos guides pratiques sur Bali : leasehold, rendement d’une villa, gestion de villa et où louer une villa. Écrits par l’équipe Unaya, sur place à Jimbaran.",
                  idx_k='Le journal Unaya', idx_h='Guides pratiques sur Bali', idx_p='Acheter, louer, faire gérer : ce qu’on explique tous les jours à nos clients, écrit noir sur blanc.'),
       'en': dict(min='min read', toc='In this article', rel='Read next', src='Sources', upd='Updated', by='By the Unaya team',
                  cta=('A question about your project?', 'Write to us: we reply within 24 hours.', 'Contact us'), more='Read the article',
                  idx_t='Guides: Villa Management, Rentals & Buying in Bali | Unaya', idx_d="Our practical guides to Bali: leasehold, villa rental income, villa management and where to rent a villa. Written by the Unaya team, on the ground in Jimbaran.",
                  idx_k='The Unaya journal', idx_h='Practical guides to Bali', idx_p='Buying, renting, getting a villa managed: what we explain to clients every day, written down.')}
TITLE_OF = {}

def rel_card(p, lang):
    if p in A:
        a = A[p]; t = a[lang]
        return f'<a class="gd-rel" href="{R(p, lang)}"><img src="/assets/images/{a["img"]}" alt="" loading="lazy"><span><small>{t["kick"]}</small><strong>{t["h1"]}</strong></span></a>'
    names = {'VraiCout': ('cout-ile.jpg', {'fr': 'Le vrai coût d’une villa à Bali : le calcul', 'en': 'The real cost of a villa in Bali: do the maths'}),
             'Investir': ('arawa-facade.jpg', {'fr': 'Le guide pour investir à Bali', 'en': 'The guide to investing in Bali'}),
             'VillasAVendre': ('arawa-piscine.jpg', {'fr': 'Nos villas à vendre', 'en': 'Our villas for sale'}),
             'Proprietaires': ('yuga-drone.jpg', {'fr': 'Gestion de villa à Bali avec Unaya', 'en': 'Villa management in Bali with Unaya'}),
             'ProprietairesTarifs': ('suma-terrasse.jpg', {'fr': 'Nos tarifs de gestion', 'en': 'Our management fees'}),
             'ProprietairesServices': ('yuga-terrasse.jpg', {'fr': 'Nos services de gestion', 'en': 'Our management services'}),
             'Villas': ('suma-piscine-2.jpg', {'fr': 'Nos villas à louer', 'en': 'Our villas for rent'}),
             'ZoneUluwatu': ('zone-uluwatu-jimbaran.jpg', {'fr': 'Uluwatu et Jimbaran', 'en': 'Uluwatu & Jimbaran'}),
             'ZoneTanahLot': ('zone-tanah-lot-canggu.jpg', {'fr': 'Tanah Lot et Canggu', 'en': 'Tanah Lot & Canggu'}),
             'Terrains': ('terrain-melasti-plage.jpg', {'fr': 'Nos terrains à vendre à Bali', 'en': 'Our land for sale in Bali'})}
    img, n = names[p]
    return f'<a class="gd-rel" href="{R(p, lang)}"><img src="/assets/images/{img}" alt="" loading="lazy"><span><small>Unaya</small><strong>{n[lang]}</strong></span></a>'

def page(key, lang):
    a = A[key]; t = a[lang]; l = LBL[lang]
    toc = ''.join(f'<li><a href="#s{i}">{re.sub(r"^[0-9]+[.] ", "", h)}</a></li>' for i, (h, _) in enumerate(t['body'], 1))  # « 1. » du titre pas répété dans le sommaire numéroté
    secs = ''
    for i, (h, ps) in enumerate(t['body'], 1):
        # Texte d'abord, puis la liste (lignes qui commencent par <strong>) ; une phrase marquée « AFTER: » va après la liste (17/12/2026).
        lst = [p for p in ps if p.startswith('<strong>')]
        txt = [p for p in ps if not p.startswith('<strong>') and not p.startswith('AFTER:')]
        aft = [p[6:] for p in ps if p.startswith('AFTER:')]
        # « RAW: » = bloc HTML mis tel quel (tableau, liste, FAQ), à sa place dans le texte (22/12/2026).
        secs += f'<h2 id="s{i}">{h}</h2>' + ''.join(p[4:] if p.startswith('RAW:') else f'<p>{p}</p>' for p in txt) + (('<ul class="gd-list">' + ''.join(f'<li>{p}</li>' for p in lst) + '</ul>') if lst else '') + ''.join(f'<p>{p}</p>' for p in aft)
    kh, kl = t.get('key', ('', []))
    s = f'<!-- title: {t["title"]} -->\n<div class="hm">\n'
    s += (f'<section class="hm-hero hm-hero--sm gd-hero"><img src="/assets/images/{a["img"]}" alt="" fetchpriority="high"><div class="hm-hero__in"><p class="hm-hero__k"><a href="{R("Guides", lang)}">{l["idx_k"]}</a> · {t["kick"]}</p>'
          f'<h1 class="gd-h1">{t["h1"]}</h1><p class="gd-meta">{l["by"]} · {l["upd"]} <time datetime="{a.get('iso', ISO)}">{a.get('date', DATE)[lang]}</time> · {a["min"]} {l["min"]}</p></div></section>\n')
    s += (f'<section class="u-sec hm-sec gd-sec"><div class="gd-wrap"><article class="gd-art"><p class="gd-lead">{t["lead"]}</p>'
          + ''.join(f'<p>{x}</p>' for x in t.get('intro', []))  # « intro » : paragraphes après « En bref », avant le sommaire (01/01/2027)
          + f'<nav class="gd-toc" aria-label="{l["toc"]}"><strong>{l["toc"]}</strong><ol>{toc}</ol></nav>{secs}'
          + (f'<aside class="gd-key"><strong>{kh}</strong><ul>' + ''.join(f'<li>{x}</li>' for x in kl) + '</ul></aside>' if kl else '')
          + f'<div class="gd-src"><strong>{l["src"]}</strong><ul>' + ''.join((f'<li>{n}</li>' if not u else f'<li><a href="{u}"{" target=_blank rel=noopener" if u.startswith("http") else ""}>{n}</a></li>') for n, u in t['src']) + '</ul></div></article></div></section>\n')
    s += (f'<section class="u-sec u-sec--white hm-sec"><div class="u-wrap"><div class="u-head u-head--c"><h2>{l["rel"]}</h2></div><div class="gd-rels">' + ''.join(rel_card(p, lang) for p in t['links']) + '</div></div></section>\n')
    s += (f'<section class="u-cta"><img src="/assets/images/{a["img"]}" alt="" loading="lazy"><div class="u-cta__in"><h2>{l["cta"][0]}</h2><p>{l["cta"][1]}</p>'
          f'<div class="u-btns"><a class="u-btn u-btn--rose" href="{R("Contact", lang)}">{l["cta"][2]}</a></div></div></section>\n</div>\n')
    return s

def index(lang):
    l = LBL[lang]
    s = f'<!-- title: {l["idx_t"]} -->\n<div class="hm">\n'
    s += (f'<section class="hm-hero hm-hero--sm"><img src="/assets/images/yuga-terrasse.jpg" alt="" fetchpriority="high"><div class="hm-hero__in"><p class="hm-hero__k">{l["idx_k"]}</p>'
          f'<h1 class="gd-h1">{l["idx_h"]}</h1><p class="hm-hero__sub">{l["idx_p"]}</p></div></section>\n')
    s += '<section class="u-sec hm-sec"><div class="u-wrap"><div class="gd-grid">'
    for k in ORDER:
        a = A[k]; t = a[lang]
        s += (f'<a class="gd-card" href="{R(k, lang)}"><div class="gd-card__img"><img src="/assets/images/{a["img"]}" alt="" loading="lazy"><span>{t["kick"]}</span></div>'
              f'<div class="gd-card__b"><h2>{t["h1"]}</h2><p>{t.get("card", t["desc"])}</p><em>{a["min"]} {l["min"]} · {l["more"]} →</em></div></a>')
    s += '</div></div></section>\n</div>\n'
    return s

META = {}
for k in ORDER:
    for lang in ('fr', 'en'):
        META[(lang, k)] = (A[k][lang]['title'], A[k][lang]['desc'])
for lang in ('fr', 'en'):
    META[(lang, 'Guides')] = (LBL[lang]['idx_t'], LBL[lang]['idx_d'])

if __name__ == '__main__':
    for lang in ('fr', 'en'):
        for k in ORDER:
            open(os.path.join(SRC, lang, f'{k}.html'), 'w').write(page(k, lang))
        open(os.path.join(SRC, lang, 'Guides.html'), 'w').write(index(lang))
    print('ok')
