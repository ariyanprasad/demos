document.querySelectorAll('img[data-img]').forEach(i=>{if(window.IMGS&&IMGS[i.dataset.img])i.src=IMGS[i.dataset.img];});
const tabs=document.querySelectorAll('.tab'),panels=document.querySelectorAll('.panel');
tabs.forEach(t=>t.addEventListener('click',()=>{tabs.forEach(x=>x.classList.remove('on'));panels.forEach(x=>x.classList.remove('on'));t.classList.add('on');panels[+t.dataset.t].classList.add('on');}));
const result=document.getElementById('result'),goal=document.getElementById('goal');
document.querySelectorAll('#goals button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('#goals button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 result.textContent=b.dataset.r;goal.value=b.dataset.g;
 result.scrollIntoView({behavior:'smooth',block:'nearest'});}));
document.querySelectorAll('[data-pick]').forEach(a=>a.addEventListener('click',()=>{document.getElementById('session').value=a.dataset.pick;}));
document.getElementById('enquiry').addEventListener('submit',e=>{e.preventDefault();
 const f=new FormData(e.target);
 const msg=`Hi The Pilates Edit, I'm ${f.get('name')}. I'd like to enquire about: ${f.get('session')}. My goal: ${f.get('goal')||'—'}. Preferred time: ${f.get('when')||'flexible'}. Please share slot availability and packages.`;
 const note=document.getElementById('draft');
 note.innerHTML='Your message is ready — copy it into Instagram DM, or tap below:<br><br><em></em><br><br><a class="btn" target="_blank" rel="noopener" href="https://www.instagram.com/pilateseditmumbai/">Open @pilateseditmumbai →</a>';
 note.querySelector('em').textContent=msg;
 if(navigator.clipboard)navigator.clipboard.writeText(msg).catch(()=>{});
});
