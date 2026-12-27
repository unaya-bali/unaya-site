{
/* « Votre villa dans 5 ans » : 7 images de la même villa 3D (tools/jeux-3d/s_age.py), le temps au doigt et un curseur pour comparer. */
const $=i=>document.getElementById('va-'+i),va=$('app'),l=va.dataset.lang,calme=matchMedia('(prefers-reduced-motion:reduce)').matches,L=({
fr:{jouer:'Avancer le temps',pause:'Pause',encore:'Recommencer',e:[
 ['Le jour des clés','Rien à signaler.','Rien à signaler. Les deux villas sont les mêmes.','Clés'],
 ['Après 6 mois','L’eau de la piscine se trouble, l’herbe monte. Dans les placards fermés, la moisissure a déjà commencé.','La piscine et le jardin sont faits chaque semaine, et on ouvre les pièces même quand personne n’y dort.','6 mois'],
 ['Après 1 an','La piscine est verte. Des traces sombres montent sur les murs, la peinture cloque, le métal rouille.','Après la saison des pluies, on lave les murs et on fait les retouches de peinture.','1 an'],
 ['Après 2 ans','Le soleil et la pluie ont mangé les tissus dehors. La mousse s’installe sur le toit.','Les coussins rentrent quand il pleut, le bois est huilé, le toit nettoyé.','2 ans'],
 ['Après 3 ans','Des lattes de la terrasse ont cédé. Le bois humide attire les termites, et le toit commence à percer.','Une latte abîmée se change avant de gâter les autres. Les poteaux sont contrôlés pour les termites.','3 ans'],
 ['Après 5 ans','Le toit est troué, l’eau entre dans les chambres. Plus personne ne peut y dormir.','Elle a pris 5 ans, comme tout le monde, et elle se loue toujours. Le toit en paille demandera bientôt du travail : même entretenu, il dure 5 à 10 ans.','5 ans']],
 cp:'Copier le message',fait:'Copié',wa:'Bonjour, je vis loin de ma villa à Bali et j’aimerais savoir dans quel état elle est. Pouvez-vous passer la voir ?',
 msg:'Hello,\n\nI’m far away and I’d like to see how the villa is doing. Could you send me these this week?\n\n1. The pool, with the edge and the water line\n2. The roof from outside, and the ceiling just under it\n3. The wall behind a wardrobe\n4. One air conditioner filter, taken out\n5. The pool pump running (a short video)\n6. The foot of the wooden posts, and the deck\n\nThank you!'},
en:{jouer:'Move time forward',pause:'Pause',encore:'Start again',e:[
 ['The day you get the keys','Nothing to report.','Nothing to report. The two villas are the same.','Keys'],
 ['After 6 months','The pool water turns cloudy and the grass grows. Inside the closed wardrobes, mould has already started.','The pool and garden are done every week, and the rooms are opened up even when nobody sleeps there.','6 mo'],
 ['After 1 year','The pool is green. Dark marks climb the walls, paint blisters, metal rusts.','After the rainy season, the walls are washed and the paint is touched up.','1 yr'],
 ['After 2 years','Sun and rain have eaten the outdoor fabrics. Moss settles on the roof.','Cushions come in when it rains, the wood is oiled, the roof is cleaned.','2 yrs'],
 ['After 3 years','Some deck boards have given way. Damp wood brings termites, and the roof starts to open up.','A damaged board is changed before it spoils the others. The posts are checked for termites.','3 yrs'],
 ['After 5 years','The roof has holes and water gets into the bedrooms. Nobody can sleep there any more.','It’s five years older, like all of us, and it still rents. The thatched roof will need work soon: even with good care, it lasts 5 to 10 years.','5 yrs']],
 cp:'Copy the message',fait:'Copied',wa:'Hello, I live far from my villa in Bali and I’d like to know what state it’s in. Could you go and see it?',
 msg:'Hello,\n\nI’m far away and I’d like to see how the villa is doing. Could you send me these this week?\n\n1. The pool, with the edge and the water line\n2. The roof from outside, and the ceiling just under it\n3. The wall behind a wardrobe\n4. One air conditioner filter, taken out\n5. The pool pump running (a short video)\n6. The foot of the wooden posts, and the deck\n\nThank you!'}
})[l];
const S=['n0','n1','n2','n3','n4','n5'].map(k=>$(k)),C=$('c5'),sc=$('sc'),N=S.length-1;let f=0,x=50,raf=0,n=-1,touche=false;
function rendre(){
 const a=Math.min(N,Math.floor(f)),q=f-a;S.forEach((e,i)=>{e.style.opacity=i===a?1:i===a+1?q:0});C.style.opacity=f/N;
 $('sans').style.clipPath=`inset(0 ${100-x}% 0 0)`;$('ligne').style.left=x+'%';$('poi').setAttribute('aria-valuenow',Math.round(x));
 $('t1').style.opacity=x<24?0:1;$('t2').style.opacity=x>76?0:1;
 const r=$('temps');r.value=f*100;r.style.setProperty('--p',f/N*100+'%');
 const k=Math.round(f);if(k!==n){n=k;r.setAttribute('aria-valuetext',L.e[k][0]);$('quand').textContent=L.e[k][0];$('x1').textContent=L.e[k][1];$('x2').textContent=L.e[k][2];[...$('dates').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===k))}}
function aller(z,d){cancelAnimationFrame(raf);const a=f,t0=performance.now();if(calme||!d){f=z;rendre();return}$('jouer').textContent=L.pause;const pas=t=>{const q=Math.min(1,(t-t0)/d);f=a+(z-a)*q;rendre();if(q<1)raf=requestAnimationFrame(pas);else fin()};raf=requestAnimationFrame(pas);va.dataset.joue=1}
function fin(){cancelAnimationFrame(raf);delete va.dataset.joue;$('jouer').textContent=f>=N?L.encore:L.jouer}
$('dates').innerHTML=L.e.map(e=>`<button type="button">${e[3]}</button>`).join('');[...$('dates').children].forEach((b,i)=>b.onclick=()=>{touche=true;aller(i,Math.max(350,Math.abs(i-f)*350));});
$('temps').oninput=e=>{touche=true;fin();f=e.target.value/100;rendre();fin()};
$('jouer').onclick=()=>{touche=true;if(va.dataset.joue)return fin();if(f>=N)f=0;aller(N,(N-f)*1700)};
const bouge=e=>{const r=sc.getBoundingClientRect();x=Math.max(2,Math.min(98,(e.clientX-r.left)/r.width*100));rendre()};let prise=false;
sc.addEventListener('pointerdown',e=>{if(e.button)return;prise=true;sc.setPointerCapture(e.pointerId);bouge(e)});sc.addEventListener('pointermove',e=>prise&&bouge(e));for(const k of['pointerup','pointercancel'])sc.addEventListener(k,()=>prise=false);
$('poi').onkeydown=e=>{const d={ArrowLeft:-4,ArrowRight:4}[e.key];if(d){e.preventDefault();x=Math.max(2,Math.min(98,x+d));rendre()}};
$('msg').value=L.msg;$('copie').textContent=L.cp;$('copie').onclick=async()=>{try{await navigator.clipboard.writeText($('msg').value);$('copie').textContent=L.fait}catch(z){$('msg').focus();$('msg').select()}};
$('wa').href='https://wa.me/6285190211324?text='+encodeURIComponent(L.wa);
rendre();fin();
// une première lecture toute seule, quand les images sont là et que la scène est à l'écran
if(!calme)Promise.all([...S,C].map(i=>i.decode().catch(()=>0))).then(()=>new IntersectionObserver((v,o)=>{if(v[0].isIntersecting){o.disconnect();setTimeout(()=>touche||aller(N,8500),900)}},{threshold:.6}).observe(sc));
}
