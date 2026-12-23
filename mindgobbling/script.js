'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* loading screen: never blocks */
const loader=$('#loader');const hide=()=>loader.classList.add('done');
$('#skipLoad').addEventListener('click',hide);setTimeout(hide,1400);
/* infinite gallery (duplicated track, no pause button) */
const gallery=[['brownie-strawberry','Brownie strawberry cheesecake slice'],['basque-biscoff','Burnt Basque cheesecake with Biscoff and strawberries'],['ny-cheesecake','Strawberry New York cheesecake'],['shot-glasses','Strawberry cheesecake shot glasses'],['wedding-favours','Mindgobbling wedding favours'],['diwali-hampers','Mindgobbling festive hampers'],['strawberry-reel','Strawberry season desserts at Mindgobbling'],['menu-reel','Mindgobbling menu treats']];
$('#galleryTrack').innerHTML=[...gallery,...gallery].map(([f,a])=>`<img src="assets/${f}.webp" width="640" height="800" loading="lazy" alt="${a}">`).join('');
/* reel cards: real thumbnails linking to originals */
const reels=[['strawberry-reel','Strawberry season is here','https://www.instagram.com/reel/DhNSYU2AVQM/'],['wedding-favours','Wedding favours, wrapped with love','https://www.instagram.com/reel/Dgrux90tPKg/'],['menu-reel','A little something for every craving','https://www.instagram.com/reel/Df1itKCgcPv/'],['diwali-hampers','Thank you, Diwali season','https://www.instagram.com/reel/Dfd9IPMNe3J/'],['priyanka-mango','Priyanka tastes the mango menu','https://www.instagram.com/reel/DXrUS8HjMr7/']];
$('#reelRow').innerHTML=reels.map(([f,t,u])=>`<a class="reel" href="${u}" target="_blank" rel="noopener"><img src="assets/${f}.webp" width="640" height="1138" loading="lazy" alt="Cover of Instagram reel: ${t}"><span class="play" aria-hidden="true">▶</span><p>${t}</p></a>`).join('');
/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
/* count-up proof */
$$('[data-count]').forEach(el=>{const end=+el.dataset.count;let n=0;const step=Math.max(1,Math.round(end/50));const t=setInterval(()=>{n+=step;if(n>=end){n=end;clearInterval(t)}el.textContent=n.toLocaleString('en-IN')},28)});
/* Berry Box game */
const box=[];let offer='';
function renderBox(){const list=$('#boxList');$('#boxCount').textContent=box.length;
 list.innerHTML=box.length?box.map((item,i)=>`<li><span>${item}</span><button type="button" data-remove="${i}" aria-label="Remove ${item}">✕</button></li>`).join(''):'<li class="empty">Nothing yet — tap a bake to start.</li>';
 list.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{box.splice(+b.dataset.remove,1);renderBox()}));}
function addItem(item){if(box.length>=12){$('#offerOut').textContent='That is a full box — send this order and start a second one.';return}box.push(item);renderBox();
 document.getElementById('box').scrollIntoView({behavior:'smooth',block:'nearest'});}
$$('.add,.pick[data-item]').forEach(b=>b.addEventListener('click',()=>addItem(b.dataset.item)));
$('#clearBox').addEventListener('click',()=>{box.length=0;renderBox()});
/* tap-to-reveal first-order treat (demo concept) */
$('#berryReveal').addEventListener('click',e=>{if(offer)return;const treats=['5% off','10% off','15% off'];offer=treats[Math.floor(Math.random()*treats.length)];
 e.currentTarget.classList.add('won');e.currentTarget.querySelector('span').textContent=offer;
 $('#offerOut').textContent=`You revealed ${offer} on a first order — demo concept for Mehakk & Sitara to approve. It rides along with your WhatsApp order.`;});
/* WhatsApp order builder -> confirmed number from bio wa.link */
$('#orderForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);
 const lines=[`Hi Mindgobbling! I'm ${f.get('name')}. I'd like to order:`,
 ...(box.length?box.map(i=>'• '+i):['• (help me choose from the menu)']),
 f.get('date')?`Needed on: ${f.get('date')}`:'',offer?`First-order treat revealed on the demo: ${offer} (demo concept)`:'',
 f.get('msg')||'',`My number: ${f.get('phone')}`].filter(Boolean);
 window.open('https://wa.me/919321762132?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');});
renderBox();
