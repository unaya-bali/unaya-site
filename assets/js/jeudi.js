(function(){
var z=document.getElementById('nj');if(!z||!window.fetch)return;var fr=z.dataset.lang==='fr',L=fr?'fr-FR':'en-GB';
var T=fr?{nuit:'la nuit',n:function(n){return n>1?n+' nuits':'1 nuit'},du:function(a,b){return'Du '+a+' au '+b},min:'Séjour minimum pour cette date',res:'Réserver',total:'au total',rien:'Tout est pris sur les 7 prochains jours.',err:'Les prix ne s’affichent pas pour le moment. Les dates libres sont sur la page de la villa.',pris:'pris',libre:'libre',ici:'≈ '}
:{nuit:'per night',n:function(n){return n>1?n+' nights':'1 night'},du:function(a,b){return a+' to '+b},min:'Shortest stay for this date',res:'Book',total:'in total',rien:'Everything is taken for the next 7 days.',err:'Prices aren’t loading right now. Free dates are on the villa page.',pris:'taken',libre:'free',ici:'≈ '};
var D=function(s,k){var d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+(k||0));return d},F=function(d,o){o.timeZone='UTC';return new Intl.DateTimeFormat(L,o).format(d)},N=function(n){return'IDR '+(fr?String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f'):Math.round(n).toLocaleString('en-US'))};
var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
z.querySelectorAll('.nj-v').forEach(function(a){
 var js=a.querySelector('.js'),of=a.querySelector('.of');
 var dit=function(t){of.textContent='';of.append(el('p','at',t))};
 fetch('/api/jeudi?v='+a.dataset.v).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
  var B=[];d.jours.forEach(function(j){var b=el('button');b.type='button';b.append(F(D(j.d),{weekday:'short'}).replace('.',''),el('b','',F(D(j.d),{day:'numeric'})));b.setAttribute('aria-label',F(D(j.d),{weekday:'long',day:'numeric',month:'long'})+', '+(j.libre?T.libre:T.pris));b.disabled=!j.libre;b.onclick=function(){montre(j,b)};js.append(b);B.push([j,b])});
  function montre(j,b){B.forEach(function(x){x[1].setAttribute('aria-pressed',x[1]===b)});of.textContent='';
   var o={weekday:'short',day:'numeric',month:'long'},p=el('p','se',T.du(F(D(j.d),o),F(D(j.d,j.n),o))+' · '+T.n(j.n));if(j.nom)p.append(el('small','',j.nom));if(j.n>1)p.append(el('small','',T.min));
   var x=el('p','px');x.append(el('b','',N(j.total/j.n)));if(j.code)x.append(el('s','',N(j.avant/j.n)));
   x.append(el('span','',T.nuit+(d.fx?' · '+T.ici+(fr?Math.round(j.total/j.n*d.fx.EUR)+' €':'€'+Math.round(j.total/j.n*d.fx.EUR)+' · US$'+Math.round(j.total/j.n*d.fx.USD)+' · A$'+Math.round(j.total/j.n*d.fx.AUD)):'')));
   var l=el('a','rs',T.res+' · '+N(j.total)+(j.n>1?' '+T.total:''));l.target='_blank';l.rel='noopener';
   l.href='https://beds24.com/booking2.php?propid='+d.prop+'&checkin='+j.d+'&numnight='+j.n+'&numadult=2&lang='+(fr?'fr':'en')+'&br2-'+j.room+'=Book'+(j.code?'&voucher='+encodeURIComponent(j.code):'');
   of.append(p,x,l)}
  var p=B.find(function(x){return x[0].libre});if(p)montre(p[0],p[1]);else dit(T.rien);
 }).catch(function(){js.remove();dit(T.err)})});
})();
