'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const loader=$('#loader');const hide=()=>loader.classList.add('done');
$('#skipLoad').addEventListener('click',hide);setTimeout(hide,1400);
/* infinite gallery, duplicated track, no pause button */
const gallery=[['salon-feeling','LYS Salon reception, Lower Parel'],['soft-layers','Soft layered haircut at LYS Salon'],['velvet-mocha','Velvet Mocha Brown colour at LYS Salon'],['lash-lift','Lash lift result at LYS Salon'],['kids-fade','Kids fade haircut at LYS Salon'],['christmas-hair','Festive hair at LYS Salon'],['gift-glow','Hair spa gift post from LYS Salon'],['favourite-moments','Inside LYS Salon, Lower Parel']];
$('#galleryTrack').innerHTML=[...gallery,...gallery].map(([f,a])=>`<img src="assets/${f}.webp" width="640" height="800" loading="lazy" alt="${a}">`).join('');
const reels=[['soft-layers','Fresh cut, lighter feel','https://www.instagram.com/reel/DhLaR5LIkJE/'],['kids-fade','Little man, big glow-up','https://www.instagram.com/reel/Dg9-vspzivf/'],['lash-lift','Your lashes, naturally gorgeous','https://www.instagram.com/reel/Dg4zXClI_sl/'],['velvet-mocha','Velvet Mocha Brown','https://www.instagram.com/reel/Dg2H2tsofoH/'],['lash-lift-2','Lashes, with a little extra lift','https://www.instagram.com/reel/DgzE5oAIr_r/']];
$('#reelRow').innerHTML=reels.map(([f,t,u])=>`<a class="reel" href="${u}" target="_blank" rel="noopener"><img src="assets/${f}.webp" width="640" height="1138" loading="lazy" alt="Cover of Instagram reel: ${t}"><span class="play" aria-hidden="true">▶</span><p>${t}</p></a>`).join('');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
$$('[data-count]').forEach(el=>{const end=+el.dataset.count;let n=0;const step=Math.max(1,Math.round(end/50));const t=setInterval(()=>{n+=step;if(n>=end){n=end;clearInterval(t)}el.textContent=n.toLocaleString('en-IN')+'+'},28)});
/* open-now chip from real listed hours: Tue-Sun 11-21, Mon closed */
(function(){const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'}));const day=now.getDay(),h=now.getHours()+now.getMinutes()/60;
 const open=day!==1&&h>=11&&h<21;$('#openChip').textContent=open?'Open now · closes 9 pm · opposite Phoenix Palladium':(day===1?'Closed Mondays · opens Tuesday 11 am':'Opens 11 am · Tue–Sun · opposite Phoenix Palladium');})();
/* Glow-up Chair game */
const moods={tired:['Hair spa / facial','The week got heavy — your chair says hair spa. Switch off, let the wash do the work, walk out with the glow.'],
party:['Lash lift','Big night coming — lash lift plus a bouncy blowdry. Wake up party-ready, no curler needed.'],
change:['Hair colour','Need a change — Velvet Mocha Brown, or soft layers that keep your length and lose the boredom.'],
kids:['Kids haircut','Little one\'s turn — a neat fade, scissor finish and gentle wash. Shy in, smiling out.']};
let chosenService='',offer='';
$$('.mood').forEach(b=>b.addEventListener('click',()=>{$$('.mood').forEach(x=>x.classList.remove('active'));b.classList.add('active');
 const [service,text]=moods[b.dataset.mood];chosenService=service;$('#chairText').textContent=text;$('#serviceSelect').value=service;}));
$$('.add').forEach(b=>b.addEventListener('click',()=>{chosenService=b.dataset.service;$('#serviceSelect').value=chosenService;
 document.getElementById('book').scrollIntoView({behavior:'smooth'});}));
/* tap-the-mirror first-visit reveal (demo concept) */
$('#mirrorReveal').addEventListener('click',e=>{if(offer)return;const treats=['5% off','10% off','15% off'];offer=treats[Math.floor(Math.random()*treats.length)];
 e.currentTarget.querySelector('span').textContent=offer;
 $('#offerOut').textContent=`The mirror revealed ${offer} on a first visit — demo concept for LYS to approve. Mention it when you book.`;});
/* booking builder: no confirmed WhatsApp number, so prepare text + call/DM routes */
$('#bookForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);
 const when=f.get('when')?new Date(f.get('when')).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'}):'flexible';
 const text=`Hi LYS Salon! I'm ${f.get('name')} (${f.get('phone')}). I'd like to book: ${f.get('service')}. Preferred: ${when}.${offer?' First-visit treat revealed on the demo: '+offer+' (demo concept).':''}`;
 const out=$('#bookOut');out.textContent='Your request is ready — copy it, then call 098335 35960 or DM @lys.salon to confirm:';
 const ta=document.createElement('textarea');ta.value=text;ta.rows=4;ta.style.cssText='width:100%;margin-top:.6rem;border-radius:14px;padding:.8rem;font:inherit';
 out.after(ta);ta.select();if(navigator.clipboard)navigator.clipboard.writeText(text).catch(()=>{});});
