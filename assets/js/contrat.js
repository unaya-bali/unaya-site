{
// « Passez votre contrat au scanner » : 10 questions. o = réponses, dans l'ordre : solide (10), à préciser (5), à risque (0), je ne sais pas (3).
// c = ce qu'on affiche dans le résultat · d = la phrase à envoyer au gérant (toujours en anglais)
const Q=[
{k:'societe',fr:{q:'Qui a signé, en face de vous ?',o:['Une société avec son nom complet et son numéro','Une société, sans numéro ni adresse','Juste un nom commercial ou un prénom'],t:'La société',c:'Sans société identifiée, vous ne savez pas à qui vous adresser en cas de litige. Il faut le nom de la PT, son numéro d’entreprise (NIB) et son adresse.'},
 en:{q:'Who signed on the other side?',o:['A company, with its full name and number','A company, no number or address','Just a trade name or a first name'],t:'The company',c:'If the company isn’t identified, you don’t know who to turn to in a dispute. You need the PT’s name, its business number (NIB) and its address.'},
 d:'What is the full legal name of your company (PT), its NIB number and its registered address?'},
{k:'base',fr:{q:'La commission se calcule sur quoi ?',o:['Ce qui reste après les plateformes et la taxe','Le prix total payé par le client','Ce n’est pas écrit clairement'],t:'La base de calcul',c:'Deux gérants à 18 % ne coûtent pas la même chose. Sur 10 000 000 Rp de réservations, 18 % du total font 1 800 000 Rp. Après les plateformes (environ 15 %) et la taxe de 10 %, c’est environ 1 366 000 Rp.'},
 en:{q:'What is the commission calculated on?',o:['What’s left after platforms and tax','The full price paid by the guest','It isn’t clearly written'],t:'The calculation base',c:'Two managers at 18% don’t cost the same. On Rp 10,000,000 of bookings, 18% of the total is Rp 1,800,000. After platforms (about 15%) and the 10% tax, it’s about Rp 1,366,000.'},
 d:'Is your commission calculated on the gross price, or on what is left after platform fees and the 10% tax? Could you show me the calculation on one booking?'},
{k:'frais',fr:{q:'Et en plus de la commission ?',o:['Rien, ou une liste écrite avec les prix','Un forfait chaque mois','Des frais ou des « taxes » que je ne comprends pas'],t:'Les frais en plus',c:'Photos, linge, petits travaux, forfait, « service tax » : tout ce qui s’ajoute doit être écrit avec son prix. Pour une ligne appelée « taxe », demandez laquelle, et à qui elle est versée.'},
 en:{q:'And on top of the commission?',o:['Nothing, or a written list with prices','A fixed fee every month','Fees or “taxes” I don’t understand'],t:'Extra fees',c:'Photos, linen, small works, monthly fee, “service tax”: anything added should be written down with its price. If a line is called a tax, ask which one, and who it is paid to.'},
 d:'Please send me the full list of what you charge on top of the commission, with prices. If any of it is a tax, which tax is it and who is it paid to?'},
{k:'argent',fr:{q:'Où arrive l’argent des réservations ?',o:['Sur mon compte, ou celui de la société du contrat','Le contrat ne le dit pas','Sur le compte personnel de quelqu’un'],t:'L’argent',c:'L’argent des clients doit arriver chez vous, ou sur le compte de la société qui a signé. Le contrat doit aussi dire quel jour du mois vous êtes payé.'},
 en:{q:'Where does the booking money go?',o:['To my account, or the contract company’s','The contract doesn’t say','To someone’s personal account'],t:'The money',c:'Guest payments should reach you, or the account of the company that signed. The contract should also say which day of the month you get paid.'},
 d:'Which bank account receives the guest payments, in whose name, and on which day of the month am I paid?'},
{k:'releve',fr:{q:'Que recevez-vous chaque mois ?',o:['Chaque réservation, chaque dépense, les factures','Un total, sans le détail','Rien de régulier'],t:'Le relevé',c:'Un bon relevé montre les dates, la plateforme, le prix, la taxe, la commission et la photo de chaque facture. Avec un simple total, vous ne pouvez rien vérifier.'},
 en:{q:'What do you receive every month?',o:['Every booking, every expense, the receipts','A total, without details','Nothing regular'],t:'The statement',c:'A good statement shows dates, platform, price, tax, commission and a photo of every receipt. With just a total, there is nothing you can check.'},
 d:'Can you send me a monthly statement with every booking (dates, platform, price), every expense with its receipt, the tax and your commission?'},
{k:'depenses',fr:{q:'Une réparation : qui décide ?',o:['Mon accord au-delà d’un montant, avec un total par mois','Mon accord au-delà d’un montant par dépense','Le gérant dépense sans me demander'],t:'Les dépenses',c:'Un plafond par dépense ne suffit pas : dix petites factures passent en dessous. Ajoutez un plafond par mois, et la définition d’une urgence.'},
 en:{q:'A repair is needed: who decides?',o:['My approval above an amount, plus a monthly cap','My approval above an amount per expense','The manager spends without asking me'],t:'Expenses',c:'A limit per expense isn’t enough: ten small bills slip under it. Add a monthly cap, and define what counts as an emergency.'},
 d:'Above what amount do you need my approval for an expense? Can we also set a monthly cap and define what counts as an emergency?'},
{k:'sortie',fr:{q:'Pouvez-vous arrêter le contrat ?',o:['Oui, à tout moment, préavis de 3 mois au plus','Seulement à la date anniversaire','Préavis plus long, ou pénalité'],t:'La sortie',c:'Vérifiez le préavis, les pénalités et le renouvellement automatique. Regardez aussi les remboursements cachés : un shooting photo « offert » peut vous être facturé si vous partez.'},
 en:{q:'Can you end the contract?',o:['Yes, any time, up to 3 months’ notice','Only on the anniversary date','Longer notice, or a penalty'],t:'Leaving',c:'Check the notice period, the penalties and the automatic renewal. Look for hidden refunds too: a “free” photo shoot can be billed to you if you leave.'},
 d:'How can I end the contract: what notice, on which date, and is there anything I would have to pay (photo shoot included)?'},
{k:'apres',fr:{q:'Si vous partez, que deviennent les réservations ?',o:['C’est écrit : réservations, cautions, annonces, clés','Une partie seulement est écrite','Le contrat n’en parle pas'],t:'Après le départ',c:'Des clients ont déjà réservé pour plus tard. Il faut écrire qui les accueille et qui garde l’argent, qui rend les cautions, et à qui restent les annonces, les avis et les photos.'},
 en:{q:'If you leave, what happens to the bookings?',o:['It’s written: bookings, deposits, listings, keys','Only part of it is written','The contract doesn’t mention it'],t:'After you leave',c:'Some guests have already booked for later. The contract should say who hosts them and keeps the money, who returns the deposits, and who keeps the listings, reviews and photos.'},
 d:'If the contract ends, what happens to future bookings, guest deposits, the listings with their reviews, the photos and the keys?'},
{k:'langue',fr:{q:'En quelles langues est le contrat ?',o:['Indonésien et la mienne, et on sait laquelle compte','Deux langues, sans dire laquelle compte','Une langue seulement'],t:'La langue',c:'Avec une société indonésienne, le contrat doit exister en indonésien, et dans votre langue ou en anglais. Sans phrase qui dit laquelle compte, deux chiffres différents peuvent se contredire. Ça arrive vraiment.'},
 en:{q:'What languages is the contract in?',o:['Indonesian and mine, and it says which prevails','Two languages, not saying which prevails','One language only'],t:'The language',c:'With an Indonesian company, the contract must exist in Indonesian, plus your language or English. If it doesn’t say which one prevails, two different figures can contradict each other. It does happen.'},
 d:'Is there an Indonesian version of the contract, and which language prevails if the two versions differ?'},
{k:'licence',fr:{q:'La licence et la taxe de 10 % : qui s’en charge ?',o:['C’est écrit, et j’ai les preuves de paiement','C’est écrit, mais sans preuve','Le contrat n’en parle pas'],t:'Licence et taxe',c:'Il faut savoir sous quelle licence votre villa est louée, et qui paie chaque mois la taxe sur les nuits (PBJT). Demandez les reçus : sans licence valable, l’annonce peut être retirée des plateformes.'},
 en:{q:'The licence and the 10% tax: who handles them?',o:['It’s written, and I have proof of payment','It’s written, but no proof','The contract doesn’t mention it'],t:'Licence and tax',c:'You need to know which licence your villa is rented under, and who pays the monthly tax on nights (PBJT). Ask for the receipts: without a valid licence, the listing can be taken off the platforms.'},
 d:'Under which licence (NIB and KBLI code) is the villa rented out, and can you send me the receipts for the 10% PBJT tax?'}
];

const $=i=>document.getElementById('cs-'+i),calme=matchMedia('(prefers-reduced-motion:reduce)').matches,N=Q.length,PTS=[10,5,0,3];
const T={
fr:{title:'Passez votre contrat au scanner',sub:'Quelqu’un gère votre villa à Bali ? 10 questions, 2 minutes : vous voyez ce qui vous protège et ce qui manque.',play:'Commencer',priv:'Vos réponses restent sur votre appareil. Sortez le contrat si vous l’avez, sinon répondez de mémoire.',back:'Question précédente',num:n=>`Question ${n} sur ${N}`,sais:'Je ne sais pas',sur:'sur 100',
 v:[['Un contrat solide','Il vous protège bien. Gardez-le à portée de main.'],['Plutôt bon, avec des trous','Quelques points à faire écrire, et vous serez tranquille.'],['Des points à régler','Rien d’irréparable, mais demandez ces réponses par écrit.'],['Ce contrat vous protège mal','Commencez par le premier point de la liste.']],
 n:['à risque','à préciser','solides'],ph:'Ce qu’il faut regarder',okl:'Rien à redire sur : ',tout:'Rien à signaler. C’est rare !',ns:' (vous ne saviez pas)',
 mh:'Le message pour votre gérant',mp:'Les bonnes questions, en anglais, prêtes à envoyer. Un gérant sérieux y répond sans se fâcher.',cp:'Copier le message',fait:'Copié',
 uh:'On en parle ?',up:'Envoyez-nous votre résultat. On vous dit ce qu’on en pense, sans engagement.',ub:'Envoyer mon résultat à Unaya',
 ch:'Et chez Unaya ?',chez:['Commission dès 18 %, calculée après les plateformes et la taxe','Aucun frais fixe ; les photos et vidéos sont facturées à part','Relevé détaillé avec les factures, et versement au plus tard le 10 du mois','Un espace en ligne pour suivre réservations et dépenses'],cb:'Voir nos tarifs',again:'Recommencer',
 fine:'Un repère pour poser les bonnes questions, pas un avis juridique. Avant de signer ou d’arrêter un contrat, demandez à un notaire ou à un avocat. Vérifié en décembre 2026.',
 wa:(s,l)=>`Bonjour, j’ai passé mon contrat de gestion au scanner : ${s}/100.${l?'\nÀ regarder : '+l+'.':''}\nJ’aimerais en parler avec vous.`},
en:{title:'Scan your villa contract',sub:'Does someone manage your villa in Bali? 10 questions, 2 minutes: see what protects you and what’s missing.',play:'Start',priv:'Your answers stay on your device. Get the contract out if you have it, or answer from memory.',back:'Previous question',num:n=>`Question ${n} of ${N}`,sais:'I don’t know',sur:'out of 100',
 v:[['A solid contract','It protects you well. Keep it close at hand.'],['Fairly good, with gaps','Get a few points in writing and you can relax.'],['Some points to sort out','Nothing that can’t be fixed, but ask for these answers in writing.'],['This contract protects you poorly','Start with the first point on the list.']],
 n:['at risk','to clarify','solid'],ph:'What to look at',okl:'All good on: ',tout:'Nothing to report. That’s rare!',ns:' (you didn’t know)',
 mh:'The message for your manager',mp:'The right questions, ready to send. A serious manager will answer without getting upset.',cp:'Copy the message',fait:'Copied',
 uh:'Shall we talk?',up:'Send us your result. We’ll tell you what we think, no strings attached.',ub:'Send my result to Unaya',
 ch:'What about Unaya?',chez:['Commission from 18%, calculated after platforms and tax','No fixed fees; photo and video shoots are billed separately','Detailed statement with receipts, and payout by the 10th of the month','An online space to follow bookings and expenses'],cb:'See our pricing',again:'Start again',
 fine:'A guide to help you ask the right questions, not legal advice. Before signing or ending a contract, ask a notary or a lawyer. Checked in December 2026.',
 wa:(s,l)=>`Hello, I ran my management contract through your scanner: ${s}/100.${l?'\nTo look at: '+l+'.':''}\nI’d like to talk about it with you.`}
};
const cs=document.getElementById('cs'),l=cs.dataset.lang;let v='home',i=0,g=[],bloque=false,raf=0;
const coul=a=>a===0?'v':a===2?'r':'o',C={v:'#2f7a55',o:'#b9771c',r:'#b93a26'},SI={v:'M-7 0L-2 5 7-6',o:'M0-7V2M0 7V7.1',r:'M-5-5L5 5M5-5L-5 5'};
function feuille(rep,cur,rayon,neuf){ // le contrat dessiné : un article par question
 let o='';for(let k=0;k<N;k++){const y=74+k*34,a=rep[k],w=[150,176,132,168,144,180,126,160,150,138][k];
  o+=`<g opacity="${cur===undefined||k<=cur?1:.45}">${k===cur?`<rect x="18" y="${y-15}" width="264" height="31" rx="7" fill="#f3dccb"/>`:''}<rect x="30" y="${y-7}" width="${w*.42}" height="5" rx="2.5" fill="#3f2a3a"/><rect x="30" y="${y+3}" width="${w}" height="4" rx="2" fill="#c9b8c0"/>${a===undefined?`<circle cx="262" cy="${y}" r="9.5" fill="none" stroke="#c9b8c0" stroke-width="2" stroke-dasharray="4 4"/>`:`<g transform="translate(262 ${y})"><g class="${k===neuf?'pose':''}"><circle r="11.5" fill="${C[coul(a)]}"/><path d="${SI[coul(a)]}" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></g></g>`}</g>`}
 return `<svg viewBox="0 0 300 430"><path d="M10 6H252L290 44V424H10Z" fill="#f7f2ee"/><path d="M252 6V44H290Z" fill="#dccbd3"/><rect x="30" y="26" width="120" height="9" rx="4.5" fill="#d2a48c"/><rect x="30" y="42" width="78" height="5" rx="2.5" fill="#c9b8c0"/>${o}<path d="M30 412q14-16 24-2t20-6 26 4" fill="none" stroke="#3f2a3a" stroke-width="2.5" stroke-linecap="round"/>${rayon?'<g class="rayon"><rect x="2" y="56" width="296" height="34" fill="#d2a48c" opacity=".22"/><rect x="2" y="88" width="296" height="3.5" rx="1.7" fill="#e79a55"/></g>':''}</svg>`}
const score=()=>g.reduce((s,a)=>s+PTS[a],0);
const ORD=['argent','societe']; // d'abord l'argent et la société, puis l'ordre des questions
const liste=c=>Q.map((q,k)=>({q,k,a:g[k]})).filter(z=>coul(z.a)===c).sort((a,b)=>(ORD.includes(b.q.k)-ORD.includes(a.q.k)));
function textes(){const L=T[l];for(const n of cs.querySelectorAll('[data-t]'))n.textContent=L[n.dataset.t]}
const haut=()=>{const y=cs.getBoundingClientRect().top+scrollY-(document.querySelector('.site-header')?.offsetHeight||0);scrollTo({top:Math.max(0,y),behavior:'instant'})};
function question(neuf){const L=T[l],q=Q[i][l];$('num').textContent=L.num(i+1);$('q').textContent=q.q;$('f1').innerHTML=feuille(g,i,false,neuf);const s=$('f1').firstChild,h=$('f1').clientHeight,H=s.clientWidth*430/300,y=Math.min(Math.max(0,H-h),Math.max(0,(74+i*34)/430*H-h*.5));s.style.transform=`translateY(${-y}px)`;
 $('rep').replaceChildren(...[...q.o,L.sais].map((t,k)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.className=(k===3?'sais ':'')+(g[i]===k?'pris':'');b.onclick=()=>choisir(k,b);return b}));$('retour').hidden=!i}
function choisir(k,b){if(bloque)return;bloque=true;g[i]=k;for(const x of $('rep').children)x.classList.toggle('pris',x===b);const t=$('f1').firstChild.style.transform;$('f1').innerHTML=feuille(g,i,false,i);$('f1').firstChild.style.transform=t;try{navigator.vibrate?.(12)}catch(e){}
 setTimeout(()=>{bloque=false;if(i<N-1){i++;question();haut();$('q').focus({preventScroll:true})}else{v='res';draw(true);haut();$('vt').focus({preventScroll:true})}},calme?150:620)}
function resultat(anim){
 const L=T[l],s=score(),k=s>=85?0:s>=60?1:s>=35?2:3,c=['#4fae7c','#e0a043','#e0a043','#e0705a'][k],P=2*Math.PI*88,A=$('arc');A.style.stroke=c;A.style.strokeDasharray=P;
 const pose=x=>{A.style.strokeDashoffset=P*(1-Math.max(.004,x/100));$('note').textContent=Math.round(x)};cancelAnimationFrame(raf);
 if(anim&&!calme){const t0=performance.now(),f=t=>{const q=Math.min(1,(t-t0)/1300);pose(s*(1-Math.pow(1-q,3)));if(q<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}else pose(s);
 $('vt').textContent=L.v[k][0];$('vp').textContent=L.v[k][1];
 const R=liste('r'),O=liste('o'),V=liste('v'),X=[...R,...O];
 $('trois').innerHTML=[R,O,V].map((z,j)=>`<div><strong>${z.length}</strong>${L.n[j]}</div>`).join('');
 $('ph').textContent=X.length?L.ph:L.tout;
 $('pts').innerHTML=X.map(z=>`<div class="pt ${coul(z.a)}"><i aria-hidden="true">${coul(z.a)==='r'?'!':'?'}</i><b>${z.q[l].t}${z.a===3?L.ns:''}</b><p>${z.q[l].c}</p></div>`).join('');
 $('ok').textContent=V.length&&X.length?L.okl+V.map(z=>z.q[l].t.toLowerCase()).join(', ')+'.':'';
 $('bmsg').hidden=!X.length;$('msg').value='Hello,\n\nI’m going through our management contract and would like a few points in writing:\n\n'+X.map((z,j)=>`${j+1}. ${z.q.d}`).join('\n')+'\n\nThank you!';$('copie').textContent=L.cp;
 $('chez').innerHTML=L.chez.map(t=>`<li>${t}</li>`).join('');$('tar').href=l==='fr'?'/fr/proprietaires/tarifs/':'/owners/pricing/';
 $('wa').href='https://wa.me/6285190211324?text='+encodeURIComponent(L.wa(s,X.map(z=>z.q[l].t.toLowerCase()).join(', ')));
}
function draw(anim){textes();for(const k of ['home','quiz','res'])$(k).hidden=v!==k;if(v==='home')$('f0').innerHTML=feuille([0,1,0,2,1,3,0,2,1,0],undefined,true);if(v==='quiz')question();if(v==='res')resultat(anim)}
$('start').onclick=$('again').onclick=()=>{v='quiz';i=0;g=[];draw();haut()};
$('retour').onclick=()=>{if(i&&!bloque){i--;question()}};
$('copie').onclick=async()=>{try{await navigator.clipboard.writeText($('msg').value);$('copie').textContent=T[l].fait}catch(e){$('msg').focus();$('msg').select()}};
addEventListener('resize',()=>v==='quiz'&&!bloque&&question());
draw();
}
