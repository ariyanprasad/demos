(function(){
"use strict";
var loader=document.getElementById('loader');
function hideLoader(){loader.classList.add('done');setTimeout(function(){loader.remove();},800);}
document.getElementById('skipLoad').addEventListener('click',hideLoader);
window.addEventListener('load',function(){setTimeout(hideLoader,650);});
setTimeout(hideLoader,2600);

var bar=document.getElementById('progressBar');
window.addEventListener('scroll',function(){var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';},{passive:true});

var track=document.getElementById('galleryTrack');
track.innerHTML+=track.innerHTML;
Array.prototype.forEach.call(track.querySelectorAll('img'),function(im,i){if(i>=6){im.setAttribute('aria-hidden','true');im.alt='';}});

var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
document.querySelectorAll('.hero .reveal').forEach(function(el){el.classList.add('in');});
setTimeout(function(){document.querySelectorAll('.reveal').forEach(function(el){var r=el.getBoundingClientRect();if(r.top<window.innerHeight)el.classList.add('in');});},1800);

var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);
 var end=+e.target.dataset.count,t0=null;
 function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1200,1);e.target.textContent=Math.round(end*(1-Math.pow(1-p,3))).toLocaleString('en-IN');if(p<1)requestAnimationFrame(step);}
 requestAnimationFrame(step);});},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(function(el){cio.observe(el);});

/* Smile finder */
var who=null,worry=null;
var advice={
 'crooked teeth':{t:'Braces or clear aligners with Dr Smit (MDS orthodontist)',p:'An orthodontic assessment first — then honest rules: elastics/aligners worn as told, appointments kept, retainers forever after.'},
 'tooth pain':{t:'Book a pain assessment — root canal care is in-house',p:'Tooth pain rarely waits politely. The clinic handles root canal treatment; earlier is almost always simpler and cheaper.'},
 'bad breath':{t:'Start with a diagnosis, not mouthwash',p:'As Dr Arpita\u2019s reel says: mouthwash is temporary, diagnosis is permanent. Plaque, tongue coating and gum health get checked first.'},
 'dental fear':{t:'Sedation dentistry + a pediatric dentist\u2019s patience',p:'Sedation is a core service here, and Dr Arpita calms nervous little patients daily. Fear is a valid reason to book, not to avoid.'},
 'a routine check-up':{t:'A preventive check-up keeps small things small',p:'Gentle, consistent care beats aggressive fixes — the clinic\u2019s whole philosophy. Book the family in together.'}};
var result=document.getElementById('finderResult');
function chipGroup(id,setter){
 document.querySelectorAll('#'+id+' button').forEach(function(b){
  b.setAttribute('aria-pressed','false');
  b.addEventListener('click',function(){
   document.querySelectorAll('#'+id+' button').forEach(function(x){x.setAttribute('aria-pressed','false');});
   b.setAttribute('aria-pressed','true');setter(b);update();});});}
chipGroup('whoChips',function(b){who=b.dataset.who;});
chipGroup('worryChips',function(b){worry=b.dataset.worry;});
function update(){
 if(!who||!worry){result.innerHTML='<p>'+(who?'Now pick the worry.':'Pick who it is for, then the worry.')+'</p>';return;}
 var a=advice[worry];
 var msg='Hi Smile Casa, appointment for: '+who+'. Worry: '+worry+'. Please share the next available slot.';
 result.innerHTML='<p><strong>'+a.t+'</strong></p><p>'+a.p+'</p>'+
  '<a class="btn btn-plum" target="_blank" rel="noopener" href="https://wa.me/918169122846?text='+encodeURIComponent(msg)+'">WhatsApp this to the clinic</a>';}

/* Offer reveal (demo concept) */
var offers=['10% off your first family check-up','Free kids\u2019 dental check-up on first visit','5% off aligner consultation','15% off teeth cleaning for parents'];
var offerBtn=document.getElementById('offerCard'),offerText=document.getElementById('offerText'),revealed=false;
offerBtn.addEventListener('click',function(){
 if(revealed)return;revealed=true;
 var pick=offers[Math.floor(Math.random()*offers.length)];
 offerText.innerHTML='✦ '+pick+' ✦<small>Demo concept — the clinic decides the real first-visit offer. Screenshot this and ask on WhatsApp.</small>';});

/* Booking form -> WhatsApp */
var form=document.getElementById('enquiry'),out=document.getElementById('formOut');
form.addEventListener('submit',function(ev){ev.preventDefault();
 var d=new FormData(form);
 var msg='Hi Smile Casa, I am '+d.get('name')+'. Appointment for: '+d.get('who')+'. I need: '+d.get('need')+'.'+(d.get('when')?' Preferred: '+d.get('when')+'.':'')+' Please confirm a slot.';
 out.textContent='Opening WhatsApp with your appointment request…';
 window.open('https://wa.me/918169122846?text='+encodeURIComponent(msg),'_blank');});
})();
