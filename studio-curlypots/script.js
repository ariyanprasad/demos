
document.querySelectorAll('.reveal').forEach(e=>new IntersectionObserver((x)=>x.forEach(y=>y.isIntersecting&&y.target.classList.add('in'))).observe(e));
setTimeout(()=>document.getElementById('loader').classList.add('done'),900);
function wa(num,msg){window.open('https://wa.me/'+num+'?text='+encodeURIComponent(msg),'_blank')}

const imgs=[0,1,2,3,4];const track=document.getElementById('track');
[...imgs,...imgs,...imgs].forEach(i=>{let im=document.createElement('img');im.src='assets/'+i+'.jpg';im.alt='Studio Curlypots pottery photo';im.width=220;im.height=280;track.appendChild(im)});
const reels=[[3,'Couple pottery claydate','https://www.instagram.com/reel/DgFiqaYoiks/'],[4,'First pottery, loved every second','https://www.instagram.com/reel/De6pB0VT83y/'],[0,'Made by hand','https://www.instagram.com/p/DfUWQ9DiA_U/'],[2,'Coffee in your own cup','https://www.instagram.com/p/DeJ6QAhiDBT/']];
reels.forEach(r=>{let a=document.createElement('a');a.href=r[2];a.innerHTML=`<img src="assets/${r[0]}.jpg" alt="${r[1]}"><p>▶ ${r[1]}</p>`;document.getElementById('reelRow').appendChild(a)});
let deg=0;const makes=['☕ a mug for slow mornings','🥣 a bowl with character','🏺 a vase, gloriously wonky','🍽️ a plate you will brag about','💛 a claydate keepsake'];
document.getElementById('spinBtn').onclick=()=>{deg+=720+Math.random()*360;document.getElementById('disc').style.transform=`rotate(${deg}deg)`;let m=makes[Math.floor(Math.random()*makes.length)];setTimeout(()=>document.getElementById('spinMsg').innerHTML=`The wheel says: <b>${m}</b> — book it below. Demo treat idea: ask about a first-workshop offer (demo concept).`,2400)};
document.getElementById('send').onclick=()=>wa('917304195171',`Hi Studio Curlypots! I'm ${name.value||'...'} — I'd like ${exp.value} for ${people.value} people on ${date.value||'a date you suggest'}. Please share slot & price.`);
