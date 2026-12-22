document.querySelectorAll('img[data-img]').forEach(i=>{if(window.IMGS[i.dataset.img])i.src=window.IMGS[i.dataset.img]});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const CONCERNS={
"Acne":{t:"Acne, treated like a medical problem — because it is",b:"The consult maps your breakouts, triggers and current routine before anything is prescribed. No random actives layered because a reel said so.",bring:"Bring: photos of every product you use now."},
"Back acne":{t:"Back acne & body breakouts",b:"Her vacation-edition note says it plainly: skin doesn't end at the jawline. Body acne, keratosis pilaris and tanning get the same doctor-led attention as the face.",bring:"Bring: what you wear to train/sleep in, and your body wash."},
"Pigmentation / tanning":{t:"Pigmentation & tanning",b:"First, what kind of pigmentation it actually is — sun, heat, hormonal or post-acne — because each one is treated differently. Sunscreen technique is part of the prescription, not an afterthought.",bring:"Bring: your current sunscreen. Yes, really."},
"Hair fall":{t:"Hair fall",b:"Scalp, pattern, recent illness, diet and medicines — hair fall has causes, and the consult looks for yours before recommending treatment.",bring:"Bring: recent blood reports if you have them."},
"Toasted skin / heat marks":{t:"Net-like marks from heat?",b:"Erythema ab igne — toasted skin syndrome — comes from repeated low-grade heat: laptops on thighs, hot-water bags, heating pads. She spotted it in her own study posture and wrote about it.",bring:"Bring: a photo of where the marks are, and your heat habits."},
"Event coming up":{t:"Glow, on a timeline",b:"Her festive rule: procedures 10–15 days before, barrier repair and ceramide moisture after, layered sunscreen on the day. Book backwards from your event date.",bring:"Bring: your event date. We'll count backwards."}};
let concern="",slot="";
const chips=document.getElementById('concerns');
Object.keys(CONCERNS).forEach(k=>{const b=document.createElement('button');b.className='chip';b.textContent=k;
 b.onclick=()=>{concern=k;document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b));
  document.getElementById('fTitle').textContent=CONCERNS[k].t;document.getElementById('fBody').textContent=CONCERNS[k].b;
  document.getElementById('fBring').textContent=CONCERNS[k].bring;update()};chips.appendChild(b)});
document.querySelectorAll('.slot').forEach(b=>b.onclick=()=>{slot=b.dataset.slot;document.querySelectorAll('.slot').forEach(x=>x.classList.toggle('on',x===b));update()});
document.getElementById('fName').addEventListener('input',update);
function msg(){const n=document.getElementById('fName').value.trim();
 return `Hello Doctor, I'm ${n||'___'}. I'd like an appointment for ${concern||'a skin/hair concern'}${slot?`, preferably the ${slot.toLowerCase()} session`:''}. Please let me know a suitable day.`}
function update(){document.getElementById('fMsg').textContent='Message preview: “'+msg()+'”'}
document.getElementById('fCopy').onclick=async e=>{try{await navigator.clipboard.writeText(msg());e.target.textContent='Copied ✓'}catch(_){e.target.textContent='Select & copy below'}};
const PANES={
skin:[["Acne & scars","Medical treatment first, procedures when the skin is ready.","Outcome: fewer breakouts, calmer skin."],["Pigmentation","Diagnose the type before treating the colour.","Outcome: even tone, maintained with sunscreen."],["Barrier & sensitivity","Ceramide-rich repair before actives, always.","Outcome: skin that tolerates treatment."]],
hair:[["Hair fall","Cause-first: scalp, pattern, health, medicines.","Outcome: a plan matched to your cause."],["Scalp health","Dandruff and irritation treated as medical issues.","Outcome: a scalp that lets hair grow."],["Hair care routine","What to use, what to stop, in plain language.","Outcome: no 9-step shelf of regret."]],
body:[["Back acne","Body skin gets the same rigour as facial skin.","Outcome: clear back, confident sleeves."],["Keratosis pilaris","Those rough bumps on arms and thighs, explained and treated.","Outcome: smoother texture."],["Tanning & heat marks","Sun and heat pigmentation, including toasted skin syndrome.","Outcome: marks that fade, habits that change."]]};
const pane=document.getElementById('pane');
function showTab(k){pane.innerHTML=PANES[k].map(x=>`<article><h3>${x[0]}</h3><p>${x[1]}</p><p class="outcome">${x[2]}</p></article>`).join('')}
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x===t));showTab(t.dataset.tab)});
showTab('skin');
(function(){const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'}));
 const d=now.getDay(),mins=now.getHours()*60+now.getMinutes();
 const open=d!==0&&((mins>=660&&mins<840)||(mins>=1050&&mins<1260));
 document.getElementById('openNow').textContent=open?'Open now — call to book':'Closed right now — call in session hours'})();
update();
setTimeout(()=>document.querySelectorAll('.hero .reveal').forEach(el=>el.classList.add('in')),350);
