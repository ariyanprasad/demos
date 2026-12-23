
document.querySelectorAll('.reveal').forEach(e=>new IntersectionObserver((x)=>x.forEach(y=>y.isIntersecting&&y.target.classList.add('in'))).observe(e));
setTimeout(()=>document.getElementById('loader').classList.add('done'),900);
function wa(num,msg){window.open('https://wa.me/'+num+'?text='+encodeURIComponent(msg),'_blank')}

const imgs=[0,1,2,3,4,5,7];const track=document.getElementById('track');
[...imgs,...imgs].forEach(i=>{let im=document.createElement('img');im.src='assets/'+i+'.jpg';im.alt='Klub K9 pet photo';im.width=220;im.height=280;track.appendChild(im)});
const reels=[[4,'Diwali grooming & treats reel','https://www.instagram.com/reel/DfeeZx_McQp/'],[5,'Boarding at Mahim & Santacruz','https://www.instagram.com/reel/DYZnWCqtEOp/'],[6,'Meet founders Ira & Rashi','https://www.instagram.com/reel/DhNhVyWx_l_/'],[0,'PET Gala looks','https://www.instagram.com/p/DX9N6YfDJgT/']];
reels.forEach(r=>{let a=document.createElement('a');a.href=r[2];a.innerHTML=`<img src="assets/${r[0]}.jpg" alt="${r[1]}"><p>▶ ${r[1]}</p>`;document.getElementById('reelRow').appendChild(a)});
let taps=0;document.getElementById('pawBtn').onclick=e=>{taps++;for(let i=0;i<14;i++){let s=document.createElement('span');s.textContent='🐾';s.style.left=Math.random()*90+'%';s.style.top='10px';document.getElementById('rain').appendChild(s);setTimeout(()=>s.remove(),1700)}
document.getElementById('pawMsg').textContent=taps<3?`Paw magic ${taps}/3 — keep tapping`:'🎉 Demo treat unlocked: ask Klub K9 about a first-visit offer on WhatsApp (demo concept)';};
document.getElementById('send').onclick=()=>wa('919619890559',`Hi Klub K9! I'm ${name.value||'...'} — booking ${need.value} for my ${pet.value} at ${store.value} on ${date.value||'a date you suggest'}. Please share slot & price.`);
