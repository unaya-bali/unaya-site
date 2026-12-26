{
/*QUESTIONS*/
const $=i=>document.getElementById('cs-'+i),calme=matchMedia('(prefers-reduced-motion:reduce)').matches,N=Q.length,PTS=[10,5,0,3];
const T={
fr:{title:'Passez votre contrat au scanner',sub:'Quelqu’un gère votre villa à Bali ? 10 questions, 2 minutes : vous voyez ce qui vous protège et ce qui manque.',play:'Commencer',priv:'Vos réponses restent sur votre appareil. Sortez le contrat si vous l’avez, sinon répondez de mémoire.',back:'Question précédente',num:n=>`Question ${n} sur ${N}`,sais:'Je ne sais pas',sur:'sur 100',
 v:[['Un contrat solide','Il vous protège bien. Gardez-le à portée de main.'],['Plutôt bon, avec des trous','Quelques points à faire écrire, et vous serez tranquille.'],['Des points à régler','Rien d’irréparable, mais demandez ces réponses par écrit.'],['Ce contrat vous protège mal','Commencez par le premier point de la liste.']],
 n:['à risque','à préciser','solides'],ph:'Ce qu’il faut regarder',okl:'Rien à redire sur : ',tout:'Rien à signaler. C’est rare !',ns:' (vous ne saviez pas)',
 mh:'Le message pour votre gérant',mp:'Les bonnes questions, en anglais, prêtes à envoyer. Un gérant sérieux y répond sans se fâcher.',cp:'Copier le message',fait:'Copié',
 uh:'On en parle ?',up:'Envoyez-nous votre résultat. On vous dit ce qu’on en pense, sans engagement.',ub:'Envoyer mon résultat à Unaya',
 ch:'Et chez Unaya ?',chez:['Commission dès 18 %, calculée après les plateformes et la taxe','Aucun frais fixe ; les photos et vidéos sont facturées à part','Relevé détaillé avec les factures, et versement au plus tard le 10 du mois','Un espace en ligne pour suivre réservations et dépenses'],cb:'Voir nos tarifs',again:'Recommencer',
 fine:'Un repère pour poser les bonnes questions, pas un avis juridique. Avant de signer ou d’arrêter un contrat, demandez à un notaire ou à un avocat. Vérifié en décembre 2026.',
 wa:(s,l)=>`Bonjour, j’ai passé mon contrat de gestion au scanner : ${s}/100.${l?'\nÀ regarder : '+l+'.':''}\nJ’aimerais en parler avec vous.`},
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
