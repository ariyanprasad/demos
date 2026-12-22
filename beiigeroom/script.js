document.querySelectorAll('img[data-img]').forEach(i=>{if(window.IMGS&&IMGS[i.dataset.img])i.src=IMGS[i.dataset.img];});
const words='BRIDAL NAILS · OLIVE AURA · CAT-EYE · CHROME · 3D ART · HAND-PAINTED · EXTENSIONS · LASHES · BROWS · HAIR · TRAINING · ';
document.getElementById('mq').textContent=words+words;
let picked='';
const note=document.getElementById('picked');
document.querySelectorAll('.look').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.look').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 picked=b.dataset.look;note.textContent='Look picked: '+picked+' — add your name and time, then send.';
 document.getElementById('bookForm').scrollIntoView({behavior:'smooth',block:'center'});}));
document.getElementById('bookForm').addEventListener('submit',e=>{e.preventDefault();
 const f=new FormData(e.target);
 const msg=`Hi Beiige Room, I'm ${f.get('name')}. I'd like to book: ${f.get('service')}${picked?` — the look I want: ${picked}`:''}. Preferred time: ${f.get('when')||'flexible'}. Please confirm my slot.`;
 window.open('https://wa.me/919004077262?text='+encodeURIComponent(msg),'_blank');});
