const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
addEventListener('load',()=>setTimeout(()=>$('#loader').classList.add('done'),900));
$('#theme').onclick=()=>document.body.classList.toggle('dark');
(function(){const n=new Date(),m=n.getHours()*60+n.getMinutes(),fri=n.getDay()===5;
const open=(m>=420||m<30)&&!(fri&&m>=750&&m<900);
$('#openNow').textContent=open?'● Open now till 12:30 AM':'○ Closed — opens 7 AM';})();
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
$$('.reveal').forEach(e=>io.observe(e));
/* WHEEL */
const SEG=['5% OFF','Free Chai','10% OFF','Try Again','15% OFF','Free Appam','5% OFF','10% OFF'];
const COL=['#b34724','#f4ead9','#c99a3c','#241a10','#b34724','#f4ead9','#c99a3c','#241a10'];
const cv=$('#wheelCanvas'),ctx=cv.getContext('2d');
function drawWheel(){const c=260,R=258;SEG.forEach((s,i)=>{const a=i*Math.PI/4;
ctx.beginPath();ctx.moveTo(c,c);ctx.arc(c,c,R,a,a+Math.PI/4);ctx.closePath();ctx.fillStyle=COL[i];ctx.fill();
ctx.save();ctx.translate(c,c);ctx.rotate(a+Math.PI/8);ctx.textAlign='right';
ctx.fillStyle=(i%2)?'#241a10':'#fff';ctx.font='800 25px Outfit';ctx.fillText(s,R-22,9);ctx.restore();});}
drawWheel();let rot=0,spinning=false;
$('#spin').onclick=()=>{if(spinning)return;spinning=true;$('#wheelResult').textContent='Spinning…';
const idx=Math.floor(Math.random()*8);
const target=360*6+(360-(idx*45+22.5))-90;
rot+=target-(rot%360);cv.style.transform=`rotate(${rot}deg)`;
setTimeout(()=>{spinning=false;const prize=SEG[idx];
$('#wheelResult').textContent=prize==='Try Again'?'So close — spin once more!':'You won: '+prize+' — show this at the counter.';},5400);};
$$('.moods button').forEach(b=>b.onclick=()=>$('#moodResult').textContent=b.dataset.d);
/* MENU */
const MENU=[
['Chicken Triple Rice','chinese',240,'Rice, noodles & chicken in one generous plate — the friends\u2019 favourite.','triple'],
['Chicken 65 Boneless','chinese',140,'Hot, tangy, boneless. Order once, repeat forever.','chicken65'],
['Appam + Chicken Curry','kerala',180,'Lacy appam with Kerala chicken curry. Morning, sorted.','appam'],
['Kothu Parotta','kerala',170,'Parotta chopped on the tawa with masala.','parotta'],
['Chicken Biryani','mughlai',220,'Dum-cooked, served with raita.','biryani'],
['Mutton Handi + Biryani Rice','mughlai',320,'The combination reviewers swear by.','kheema'],
['Mutton Kheema','mughlai',240,'Best with parotta or pav.','kheema'],
['Prawns Fried Rice','sea',250,'For the seafood loyalists.','prawns'],
['Prawns Noodles','sea',230,'Best Chinese & prawns noodles at this price, say regulars.','prawns'],
['Kadala Curry + Appam','kerala',140,'The veg Kerala classic.','appam'],
['Veg Triple Rice','chinese',160,'The full plate, veg edition.','triple'],
['Cutting Chai','kerala',20,'Because every meal here ends with one.','chai']];
let cart={};
function render(f='all'){$('#grid').innerHTML=MENU.filter(d=>f==='all'||d[1]===f).map(d=>`
<article class="dish"><img loading="lazy" src="${IMGS[d[4]]}" alt="${d[0]}"><div class="pad">
<h3>${d[0]}</h3><p>${d[3]}</p><div class="foot"><span class="price">₹${d[2]}</span>
<button class="add" onclick="addDish('${d[0]}',${d[2]})">Add +</button></div></div></article>`).join('')}
render();
$$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');render(b.dataset.f)});
window.addDish=(n,p)=>{cart[n]=cart[n]||{p,q:0};cart[n].q++;drawCart();openDrawer()};
window.chg=(n,d)=>{cart[n].q+=d;if(cart[n].q<1)delete cart[n];drawCart()};
function drawCart(){const k=Object.keys(cart);let t=0,c=0;
$('#cartItems').innerHTML=k.length?k.map(n=>{t+=cart[n].p*cart[n].q;c+=cart[n].q;return `<div class="citem"><div><b>${n}</b><br>₹${cart[n].p*cart[n].q}</div><div class="qty"><button onclick="chg('${n}',-1)">−</button> ${cart[n].q} <button onclick="chg('${n}',1)">+</button></div></div>`}).join(''):'<p>Your cart is empty. The triple rice is calling.</p>';
$('#total').textContent='₹'+t;$('#cartCount').textContent=c;}
drawCart();
function openDrawer(){$('#drawer').classList.add('on');$('#scrim').classList.add('on')}
function closeDrawer(){$('#drawer').classList.remove('on');$('#scrim').classList.remove('on')}
$('#cartBtn').onclick=openDrawer;$('#closeDrawer').onclick=closeDrawer;$('#scrim').onclick=closeDrawer;
$('#waOrder').onclick=()=>{const k=Object.keys(cart);if(!k.length)return alert('Add a dish first');
let t=0;const lines=k.map(n=>{t+=cart[n].p*cart[n].q;return `• ${n} x${cart[n].q} = ₹${cart[n].p*cart[n].q}`});
const msg=`Hello Cafe Rahmaniya! I am ${$('#cName').value||'a customer'}.\nMy order:\n${lines.join('\n')}\nTotal approx: ₹${t}\nNote: ${$('#cNote').value||'-'}`;
open('https://wa.me/919619582682?text='+encodeURIComponent(msg))};
$('#book').onsubmit=e=>{e.preventDefault();
const msg=`Hello Cafe Rahmaniya! Group enquiry.\nName: ${$('#bName').value}\nPeople: ${$('#bPeople').value}\nDate: ${$('#bDate').value} Time: ${$('#bTime').value}\nNote: ${$('#bNote').value||'-'}`;
open('https://wa.me/919619582682?text='+encodeURIComponent(msg))};
