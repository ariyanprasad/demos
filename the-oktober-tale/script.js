document.querySelectorAll('[data-img]').forEach(i=>{if(window.IMGS[i.dataset.img])i.src=window.IMGS[i.dataset.img]});
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const track=document.getElementById('track');const keys=Object.keys(window.IMGS);
track.innerHTML=[...keys,...keys].map(k=>`<img src="${window.IMGS[k]}" alt="">`).join('');
const cols={christmas:{img:'combos',h:'Christmas, the Oktober way',p:'Eight combos built from the flea bestsellers — reindeers, trees and jars in vanilla, lavender and strawberry. Build your own box, mix and match designs, from a mini Secret Santa gift to a full holiday hamper. Bulk orders taken in advance.'},
diwali:{img:'ladoo',h:'Diwali, minus the calories',p:'Motichoor ladoo candles in pure soy wax, scented in rich kesar, beside handcrafted wooden tealight holders and urli candles for the rangoli, the pooja thali and every corner that needs a glow.'},
everyday:{img:'cake',h:'Cake My Day & body care',p:'Strawberries swirled with creamy vanilla frosting, without switching the oven on — plus lip balms and gentle scrubs made with beeswax, cocoa butter, shea butter and natural ingredients.'}};
const co=document.getElementById('colOut');
function showCol(k){const c=cols[k];co.innerHTML=`<img src="${window.IMGS[c.img]}" alt="${c.h}"><div><h3>${c.h}</h3><p>${c.p}</p><a class="btn" href="#builder">Build a box with these</a></div>`}
showCol('christmas');
document.querySelectorAll('[data-col]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-col]').forEach(x=>x.classList.remove('on'));b.classList.add('on');showCol(b.dataset.col)});
const state={candles:new Set(),scent:'',who:''};
function chips(id,items,multi,key){const el=document.getElementById(id);el.innerHTML=items.map(i=>`<button type="button">${i}</button>`).join('');
el.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(multi){b.classList.toggle('on');b.classList.contains('on')?state.candles.add(b.textContent):state.candles.delete(b.textContent)}
else{el.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');state[key]=b.textContent}render()})}
chips('candles',['Reindeer candle','Christmas tree candle','Christmas combo','Urli candle','Motichoor ladoo candle','Wooden tealight holder','Cake My Day','Lip balm'],true);
chips('scents',['Vanilla','Lavender','Strawberry','Kesar','Surprise me'],false,'scent');
chips('who',['Secret Santa','For family','Corporate / bulk','Just for me'],false,'who');
function orderText(){return `Hi Janhavi! I'm ${nm.value||'...'}${city.value?' from '+city.value:''}. I'd like to build a box: ${[...state.candles].join(', ')||'(candles to decide)'}${state.scent?'. Scent mood: '+state.scent:''}${state.who?'. It is for: '+state.who:''}. Please share prices and delivery timing.`}
function render(){const items=[...state.candles];boxList.innerHTML=items.length?items.map(i=>`<li>${i}</li>`).join('')+(state.scent?`<li>Scent: ${state.scent}</li>`:'')+(state.who?`<li>For: ${state.who}</li>`:''):'<li class="empty">Nothing picked yet — tap a candle.</li>';
mailBtn.href='mailto:theoktobertale@gmail.com?subject='+encodeURIComponent('Candle box order — The Oktober Tale')+'&body='+encodeURIComponent(orderText())}
nm.oninput=city.oninput=render;render();
copyBtn.onclick=async()=>{try{await navigator.clipboard.writeText(orderText());copyNote.textContent='Copied. Paste it into a DM to @theoktobertale.'}catch(e){copyNote.textContent=orderText()}};
const quiz={vanilla:'Vanilla it is — the reindeer and tree candles carry exactly that warm bakehouse glow. Start with a Christmas combo.',lavender:'Lavender, for the slow evenings. Ask Janhavi which of this season\u2019s jars she poured in lavender.',strawberry:'Strawberry and vanilla frosting: that is Cake My Day, the candle that smells like a freshly baked dream.',kesar:'Kesar means the motichoor ladoo candles — festive, warm, and sweet minus the calories.'};
document.querySelectorAll('#quiz button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#quiz button').forEach(x=>x.classList.remove('on'));b.classList.add('on');quizOut.textContent=quiz[b.dataset.a]});