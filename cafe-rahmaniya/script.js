const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* INTRO: first visit only + curtain */
function endIntro(){const i=$('#intro');if(!i)return;const c=$('#curtain');c.classList.add('go');
setTimeout(()=>{i.remove();document.body.classList.add('loaded');countUp()},350);
setTimeout(()=>c.remove(),1300);}
if(sessionStorage.getItem('cr-intro')){$('#intro').remove();$('#curtain').remove();document.body.classList.add('loaded');}
else{sessionStorage.setItem('cr-intro','1');setTimeout(endIntro,2600);$('#skip').onclick=endIntro;}
function countUp(){$$('[data-count]').forEach(el=>{const end=+el.dataset.count,pre=el.dataset.pre||'';let s=null;
function f(t){if(!s)s=t;const p=Math.min((t-s)/1400,1);el.textContent=pre+Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)})}
if(sessionStorage.getItem('cr-intro'))countUp();
addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
(function(){const n=new Date(),m=n.getHours()*60+n.getMinutes(),fri=n.getDay()===5;
const open=(m>=420||m<30)&&!(fri&&m>=750&&m<900);
$('#openNow').textContent=open?'● Open now — till 12:30 AM':'○ Closed — opens 7 AM';})();
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
$$('.reveal').forEach(e=>io.observe(e));
/* WHEEL */
const SEG=['5% OFF','Free Chai','10% OFF','Try Again','15% OFF','Free Appam','5% OFF','10% OFF'];
const COL=['#b34724','#f4ead9','#c99a3c','#241a10','#b34724','#f4ead9','#c99a3c','#241a10'];
const cv=$('#wheelCanvas'),ctx=cv.getContext('2d');
(function(){const c=260,R=258;SEG.forEach((s,i)=>{const a=i*Math.PI/4;ctx.beginPath();ctx.moveTo(c,c);ctx.arc(c,c,R,a,a+Math.PI/4);ctx.closePath();ctx.fillStyle=COL[i];ctx.fill();
ctx.save();ctx.translate(c,c);ctx.rotate(a+Math.PI/8);ctx.textAlign='right';ctx.fillStyle=i%2?'#241a10':'#fff';ctx.font='800 25px Outfit';ctx.fillText(s,R-22,9);ctx.restore()})})();
let rot=0,spinning=false;
$('#spin').onclick=()=>{if(spinning)return;spinning=true;$('#wheelResult').textContent='Spinning…';
const idx=Math.floor(Math.random()*8);rot+=360*6+(360-(idx*45+22.5))-90-(rot%360);
cv.style.transform=`rotate(${rot}deg)`;
setTimeout(()=>{spinning=false;$('#wheelResult').textContent=SEG[idx]==='Try Again'?'So close — spin once more!':'You won: '+SEG[idx]+' — show this at the counter.'},5400)};
/* STEPPER */
const STEPS=[['7 AM','Kerala mornings','Appam, kadala curry and cutting chai while Marine Lines wakes up.',['Appam','Kadala Curry','Chai']],
['12 PM','Lunch rush','Triple rice for the table, chicken 65 on the side. The room fills fast.',['Triple Rice','Chicken 65','Biryani']],
['4 PM','Chai & snacks','Parotta on the tawa, chai in cutting glasses. Slow hour, best hour.',['Kothu Parotta','Chai']],
['8 PM','Dinner, full house','Mutton handi, prawns, Chinese — every kitchen firing at once.',['Mutton Handi','Prawns','Noodles']],
['12 AM','Last orders','Biryani till half past midnight. Mumbai sleeps, Rahmaniya feeds.',['Biryani','Takeaway']]];
let cur=0;
$('#tabs').innerHTML=STEPS.map((s,i)=>`<button data-i="${i}">${s[0]}</button>`).join('');
function showStep(i){cur=(i+STEPS.length)%STEPS.length;const card=$('#stepCard');card.classList.add('blur');
setTimeout(()=>{const s=STEPS[cur];card.innerHTML=`<div class="num">0${cur+1}</div><h3>${s[1]}</h3><p>${s[2]}</p><div class="chips">${s[3].map(c=>`<span>${c}</span>`).join('')}</div>`;
card.classList.remove('blur')},320);
$$('#tabs button').forEach((b,j)=>b.classList.toggle('on',j===cur));
$('#fill').style.width=((cur+1)/STEPS.length*100)+'%';}
$$('#tabs button').forEach(b=>b.onclick=()=>showStep(+b.dataset.i));
$('#next').onclick=()=>showStep(cur+1);$('#prev').onclick=()=>showStep(cur-1);showStep(0);
/* MENU */
const MENU=[['Chicken Triple Rice','chinese',240,'Rice, noodles & chicken in one generous plate — the friends\u2019 favourite.','triple'],
['Chicken 65 Boneless','chinese',140,'Hot, tangy, boneless. Order once, repeat forever.','c65'],
['Appam + Chicken Curry','kerala',180,'Lacy appam with Kerala chicken curry. Morning, sorted.','appam'],
['Kothu Parotta','kerala',170,'Parotta chopped on the tawa with masala.','appam'],
['Chicken Biryani','mughlai',220,'Dum-cooked, served with raita.','biryani'],
['Mutton Handi + Biryani Rice','mughlai',320,'The combination reviewers swear by.','biryani'],
['Prawns Fried Rice','sea',250,'For the seafood loyalists.','prawns'],
['Prawns Noodles','sea',230,'Best Chinese & prawns noodles at this price, say regulars.','prawns'],
['Kadala Curry + Appam','kerala',140,'The veg Kerala classic.','appam'],
['Veg Triple Rice','chinese',160,'The full plate, veg edition.','triple'],
['Cutting Chai','kerala',20,'Because every meal here ends with one.','chai']];
$('#rail').innerHTML=MENU.slice(0,6).map(d=>`<article class="rcard"><img loading="lazy" src="${IMGS[d[4]]}" alt="${d[0]}">
<div class="cap"><h3>${d[0]}</h3><div class="foot"><span class="price">₹${d[2]}</span><button class="add" onclick="addDish('${d[0]}',${d[2]})">Add +</button></div></div></article>`).join('');
let cart={};
function render(f='all'){$('#grid').innerHTML=MENU.filter(d=>f==='all'||d[1]===f).map(d=>`
<article class="dish"><img loading="lazy" src="${IMGS[d[4]]}" alt="${d[0]}"><div class="pad"><h3>${d[0]}</h3><p>${d[3]}</p>
<div class="foot"><span class="price">₹${d[2]}</span><button class="add" onclick="addDish('${d[0]}',${d[2]})">Add +</button></div></div></article>`).join('')}
render();
$$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');render(b.dataset.f)});
/* CATEGORIES + SHEET */
const CATS=[['01','Kerala','"Appam must try."','kerala','kerala'],['02','Chinese','"Best prawns noodles at this price."','chinese','chinese'],
['03','Mughlai & Biryani','"The royal plate."','mughlai','mughlai'],['04','Seafood','"Prawns tasted really good."','sea','sea']];
$('#cats').innerHTML=CATS.map((c,i)=>`<article class="cat" onclick="openSheet(${i})"><img loading="lazy" src="${IMGS[c[4]]}" alt="${c[1]}">
<span class="no">${c[0]}</span><p class="q">${c[2]}</p><h3>${c[1]}</h3><span class="explore">Explore →</span></article>`).join('');
window.openSheet=i=>{const c=CATS[i];const items=MENU.filter(d=>d[1]===c[3]);
$('#sheetBody').innerHTML=`<p class="eyebrow">— ${c[0]}</p><h2>${c[1]}</h2><p class="q" style="font-family:Fraunces;font-style:italic;font-size:22px">${c[2]}</p>
<div class="grid">${items.map(d=>`<article class="dish"><img src="${IMGS[d[4]]}" alt="${d[0]}"><div class="pad"><h3>${d[0]}</h3><p>${d[3]}</p>
<div class="foot"><span class="price">₹${d[2]}</span><button class="add" onclick="addDish('${d[0]}',${d[2]})">Add +</button></div></div></article>`).join('')}</div>`;
$('#sheet').classList.add('on');$('#scrim').classList.add('on')};
$('#sheetClose').onclick=()=>{$('#sheet').classList.remove('on');$('#scrim').classList.remove('on')};
/* CART */
window.addDish=(n,p)=>{cart[n]=cart[n]||{p,q:0};cart[n].q++;drawCart();openDrawer()};
window.chg=(n,d)=>{cart[n].q+=d;if(cart[n].q<1)delete cart[n];drawCart()};
function drawCart(){const k=Object.keys(cart);let t=0,c=0;
$('#cartItems').innerHTML=k.length?k.map(n=>{t+=cart[n].p*cart[n].q;c+=cart[n].q;return `<div class="citem"><div><b>${n}</b><br>₹${cart[n].p*cart[n].q}</div><div class="qty"><button onclick="chg('${n}',-1)">−</button> ${cart[n].q} <button onclick="chg('${n}',1)">+</button></div></div>`}).join(''):'<p>Your cart is empty. The triple rice is calling.</p>';
$('#total').textContent='₹'+t;$('#cartCount').textContent=c}
drawCart();
function openDrawer(){$('#drawer').classList.add('on');$('#scrim').classList.add('on')}
function closeAll(){$('#drawer').classList.remove('on');$('#sheet').classList.remove('on');$('#scrim').classList.remove('on')}
$('#cartBtn').onclick=openDrawer;$('#closeDrawer').onclick=closeAll;$('#scrim').onclick=closeAll;
$('#waOrder').onclick=()=>{const k=Object.keys(cart);if(!k.length)return alert('Add a dish first');
let t=0;const lines=k.map(n=>{t+=cart[n].p*cart[n].q;return `• ${n} x${cart[n].q} = ₹${cart[n].p*cart[n].q}`});
open('https://wa.me/919619582682?text='+encodeURIComponent(`Hello Cafe Rahmaniya! I am ${$('#cName').value||'a customer'}.\nMy order:\n${lines.join('\n')}\nTotal approx: ₹${t}\nNote: ${$('#cNote').value||'-'}`))};
$('#book').onsubmit=e=>{e.preventDefault();
open('https://wa.me/919619582682?text='+encodeURIComponent(`Hello Cafe Rahmaniya! Group enquiry.\nName: ${$('#bName').value}\nPeople: ${$('#bPeople').value}\nDate: ${$('#bDate').value} Time: ${$('#bTime').value}\nNote: ${$('#bNote').value||'-'}`))};

$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});

/* INFINITE AUTO-SCROLL GALLERY */
(function(){const items=MENU.concat(MENU);$('#mtrack').innerHTML=items.map(d=>`<figure><img loading="lazy" src="${IMGS[d[4]]}" alt="${d[0]}"><figcaption>${d[0]} · ₹${d[2]}</figcaption></figure>`).join('')})();
