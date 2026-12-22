document.querySelectorAll('img[data-img]').forEach(i=>{if(window.IMGS[i.dataset.img])i.src=window.IMGS[i.dataset.img]});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const pick={};
document.querySelectorAll('.chips').forEach(group=>{
 group.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{
  group.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));
  pick[group.dataset.group]=b.textContent;update()})});
document.getElementById('bName').addEventListener('input',update);
document.getElementById('bDate').addEventListener('change',update);
function update(){
 const n=document.getElementById('bName').value.trim();
 const d=document.getElementById('bDate').value;
 const dateTxt=d?new Date(d+'T00:00:00').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'a date that works for you';
 const msg=`Hi The Workshop Culture! I'm ${n||'___'}. I'd like to plan a workshop — occasion: ${pick.occasion||'___'}, format: ${pick.format||'___'}, group: ${pick.size||'___'}, where: ${pick.where||'___'}, preferred date: ${dateTxt}. Please share details and pricing.`;
 document.getElementById('brief').textContent='“'+msg+'”';
 document.getElementById('bSend').href='https://wa.me/918850963134?text='+encodeURIComponent(msg);
}
update();
setTimeout(()=>document.querySelectorAll('.hero .reveal').forEach(el=>el.classList.add('in')),350);
