
setTimeout(()=>document.getElementById('intro').classList.add('done'),900);
document.getElementById('intro').addEventListener('click',e=>e.currentTarget.classList.add('done'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('on'));t.classList.add('on');
document.querySelectorAll('[data-prog]').forEach(c=>c.style.display=(t.dataset.f==='all'||c.dataset.prog===t.dataset.f)?'':'none')});
const f=document.getElementById('trial');if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
const msg=`Hi ${f.dataset.brand}! I'm ${d.get('name')}. I'd like a trial / enquiry for ${d.get('program')} (${d.get('when')}). ${d.get('note')||''}`;
if(f.dataset.wa)window.open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(msg),'_blank');
else window.open(f.dataset.fallback,'_blank');};
