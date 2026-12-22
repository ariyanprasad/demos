const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
addEventListener('load',()=>setTimeout(()=>$('#loader').classList.add('done'),1250));
$('#years').textContent=new Date().getFullYear()-1966;
function openNow(){const n=new Date(),m=n.getHours()*60+n.getMinutes(),fri=n.getDay()===5;
 let open=(m>=420||m<30)&&!(fri&&m>=750&&m<900);
 $('#openNow').textContent=open?'🟢 Abhi khula hai — aa jao ya call kar lo':'🔴 Abhi band hai — subah 7 baje khulega';}
openNow();setInterval(openNow,60000);
$('#theme').onclick=()=>{document.body.classList.toggle('dark');$('#theme').textContent=document.body.classList.contains('dark')?'☀️':'🌙'};
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')));$$('.reveal').forEach(e=>io.observe(e));
$$('.boxes button').forEach(b=>b.onclick=()=>{$$('.boxes button').forEach(x=>x.textContent='🎁');b.textContent='🎉';
 $('#offerResult').textContent='Badhaai ho! Tumhe mila '+b.dataset.offer+' — counter pe ye screen dikha do.';});
$$('#quiz button').forEach(b=>b.onclick=()=>$('#quizResult').textContent='👉 '+b.dataset.dish);
const MENU=[
['Chicken Triple Rice','chinese','🍚',240,'4 doston ke liye full plate — rice + noodles + chicken, doston ka favourite'],
['Chicken 65 Boneless','chinese','🍗',140,'Teekha, chatpata, boneless — ek baar khaya toh repeat pakka'],
['Appam + Chicken Curry','kerala','🥞',180,'Lacy appam, Kerala chicken curry — subah ka sukoon'],
['Kothu Parotta','kerala','🫓',170,'Tawa pe kata parotta, masala full'],
['Chicken Biryani','mughlai','🍛',220,'Dum biryani, raita ke saath'],
['Mutton Handi + Biryani Rice','mughlai','🥘',320,'Reviewers ka favourite combo'],
['Mutton Kheema','mughlai','🍖',240,'Pav/parotta ke saath best'],
['Egg Biryani (2 Eggs)','mughlai','🥚',150,'Budget me full pet'],
['Prawns Fried Rice','sea','🍤',250,'Seafood lovers ke liye'],
['Prawns Noodles','sea','🍜',230,'Affordable rate me best, reviewers kehte hai'],
['Chicken Tikka Masala','mughlai','🔥',240,'Creamy, masaledar'],
['Kadala Curry + Appam','kerala','🫘',140,'Veg Kerala classic'],
['Veg Triple Rice','chinese','🥦',160,'Veg doston ke liye bhi full plate'],
['Chai','kerala','☕',20,'Khane ke baad ek cutting toh banti hai']];
let cart={};
function render(f='all'){$('#grid').innerHTML=MENU.filter(d=>f==='all'||d[1]===f).map(d=>`
<article class="dish"><div class="emo">${d[2]}</div><h3>${d[0]}</h3><p>${d[4]}</p>
<span class="price">₹${d[3]}</span><button class="add" onclick="add('${d[0]}',${d[3]})">+ Add</button></article>`).join('')}
render();
$$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');render(b.dataset.f)});
window.add=(n,p)=>{cart[n]=cart[n]||{p,q:0};cart[n].q++;draw()};
window.dec=n=>{cart[n].q--;if(!cart[n].q)delete cart[n];draw()};
function draw(){const k=Object.keys(cart);let t=0;
 $('#cartItems').innerHTML=k.length?k.map(n=>{t+=cart[n].p*cart[n].q;return `<p>${n} × ${cart[n].q} — ₹${cart[n].p*cart[n].q} <button onclick="dec('${n}')">−</button></p>`}).join(''):'Abhi khaali hai. Kuch tasty add karo.';
 $('#total').textContent='₹'+t;}
$('#waOrder').onclick=()=>{const k=Object.keys(cart);if(!k.length)return alert('Pehle kuch add karo 😋');
 let t=0,lines=k.map(n=>{t+=cart[n].p*cart[n].q;return `• ${n} x${cart[n].q} = ₹${cart[n].p*cart[n].q}`});
 let msg=`Hello Cafe Rahmaniya! Main ${$('#custName').value||'customer'}.\nMera order:\n${lines.join('\n')}\nTotal approx: ₹${t}\nNote: ${$('#custNote').value||'-'}`;
 open('https://wa.me/919619582682?text='+encodeURIComponent(msg))};
$('#bookForm').onsubmit=e=>{e.preventDefault();
 let msg=`Hello Cafe Rahmaniya! Group enquiry.\nNaam: ${$('#bName').value}\nLog: ${$('#bPeople').value}\nDate: ${$('#bDate').value} Time: ${$('#bTime').value}\nNote: ${$('#bNote').value||'-'}`;
 open('https://wa.me/919619582682?text='+encodeURIComponent(msg))};
$$('.strip img').forEach(i=>i.onclick=()=>{$('#lightbox img').src=i.src;$('#lightbox').classList.add('on')});
$('#lightbox').onclick=()=>$('#lightbox').classList.remove('on');
