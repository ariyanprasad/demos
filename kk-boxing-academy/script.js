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
 function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1100,1);e.target.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step);}
 requestAnimationFrame(step);});},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(function(el){cio.observe(el);});

var tabs={
 kids:{t:'Kids & teens — discipline before medals',p:'Under-15 runners Lalit and Arundhati, cadet champion Inaya, DSO gold medalists Sujit, Ajit, Maitreyee and Simran — this academy is built for young boxers. School and college tournaments are the pathway, character is the curriculum.'},
 women:{t:"Women — the Pink Power corner",p:'Khushbu Singh beat a Mumbai Police boxer and won Most Promising Boxer at Mumbai University. Nidhi Shinde took gold at Pink Power. Girls here are not a side batch — they are the headline.'},
 fitness:{t:'Fitness first — no fight required',p:'Students joined to lose weight and stayed for the discipline: 10 kg in five months, 12 kg in three, 4 kg in one — in their own review words. Intense, structured, and far cheaper than boutique MMA gyms.'},
 compete:{t:'Compete — tournament pathway',p:'DSO, LEO, SASMIRA, Mumbai Divisional, Khasdar Krida Mahotsav, Golden Gloves — the calendar is real and the medal count keeps moving. If you want a bout, the coach will get you ready for one.'}};
var panel=document.getElementById('tabPanel');
function showTab(k){panel.innerHTML='<h3>'+tabs[k].t+'</h3><p>'+tabs[k].p+'</p>';}
showTab('kids');
document.querySelectorAll('[data-tab]').forEach(function(b){b.addEventListener('click',function(){
 document.querySelectorAll('[data-tab]').forEach(function(x){x.setAttribute('aria-selected','false');});
 b.setAttribute('aria-selected','true');showTab(b.dataset.tab);});});

/* Combo game */
var rounds=[['Jab','Cross'],['Jab','Cross','Hook'],['Jab','Jab','Cross','Uppercut','Hook']];
var round=0,step=0,score=0,playing=false,timer=null,startAt=0;
var call=document.getElementById('comboCall'),msg=document.getElementById('gameMsg'),
 roundLabel=document.getElementById('roundLabel'),scoreLabel=document.getElementById('scoreLabel'),
 timerLabel=document.getElementById('timerLabel'),startBtn=document.getElementById('startGame'),cta=document.getElementById('gameCta');
function setPads(on){document.querySelectorAll('.pad').forEach(function(p){p.disabled=!on;});}
setPads(false);
function tick(){timerLabel.textContent=((Date.now()-startAt)/1000).toFixed(1)+'s';}
startBtn.addEventListener('click',function(){
 round=0;score=0;playing=true;cta.classList.add('hidden');startBtn.textContent='Restart';
 startAt=Date.now();clearInterval(timer);timer=setInterval(tick,100);beginRound();});
function beginRound(){step=0;setPads(true);
 roundLabel.textContent='Round '+(round+1)+' of 3';
 scoreLabel.textContent='Score '+score;
 call.textContent='Coach calls: '+rounds[round].join(' → ');
 msg.textContent='Tap the pads in order. No skipping, champ.';}
document.querySelectorAll('.pad').forEach(function(pad){pad.addEventListener('click',function(){
 if(!playing)return;
 var want=rounds[round][step];
 if(pad.dataset.punch===want){
  pad.classList.add('hit');setTimeout(function(){pad.classList.remove('hit');},180);
  step++;score+=10;scoreLabel.textContent='Score '+score;
  if(step===rounds[round].length){
   round++;
   if(round===rounds.length){playing=false;setPads(false);clearInterval(timer);
    var secs=((Date.now()-startAt)/1000).toFixed(1);
    call.textContent='Bell! Combo cleared in '+secs+'s.';
    msg.textContent='Score '+score+'. That footwork belongs in Marol. Tell the coach your goal below.';
    cta.classList.remove('hidden');startBtn.textContent='Play again';}
   else{msg.textContent='Clean round. Next combo coming…';setTimeout(beginRound,700);setPads(false);}
  }
 }else{
  pad.classList.add('wrong');setTimeout(function(){pad.classList.remove('wrong');},260);
  score=Math.max(0,score-5);scoreLabel.textContent='Score '+score;
  msg.textContent='Wrong pad — coach wanted '+want+'. Reset your feet, go again.';}
});});

/* Enquiry builder */
var form=document.getElementById('enquiry'),out=document.getElementById('formOut'),links=document.getElementById('formLinks'),built='';
form.addEventListener('submit',function(ev){ev.preventDefault();
 var d=new FormData(form);
 built='Hi KK Boxing Academy, I am '+d.get('name')+' ('+d.get('age')+'). I want to: '+d.get('goal')+'.'+(d.get('msg')?' '+d.get('msg'):'')+' Please share batch timings and fees.';
 out.textContent='Your message is ready:\n“'+built+'”\nSend it on Instagram DM, or just call +91 88284 24514.';
 links.classList.remove('hidden');});
document.getElementById('copyMsg').addEventListener('click',function(){
 if(navigator.clipboard&&built){navigator.clipboard.writeText(built);out.textContent='Copied. Paste it into the academy\u2019s Instagram DM.';}});
})();
