document.querySelectorAll('[data-img]').forEach(el=>{const k=el.dataset.img;if(window.IMG&&IMG[k])el.src=IMG[k];});
const pieces=[
{id:'muslinlong',f:'muslin',name:'Muslin Long Kurti — Crochet Lace',meta:'Muslin · latest drop',desc:'Lavender muslin, white floral embroidery, crochet lace detailing. The 20 Dec reel everyone is asking about.',url:'https://www.instagram.com/reel/DhM52gMNPpN/'},
{id:'coord',f:'cotton',name:'Mul Cotton Co-ord Set',meta:'Mul cotton · 4 colours',desc:'White floral embroidery and lace on a breezy silhouette — in yellow, pink, blue and lime.',url:'https://www.instagram.com/reel/DhFeiz5t4Ff/'},
{id:'mukaish',f:'muslin',name:'Chikankari Kurti — Mukaish Work',meta:'Chikankari · with inner',desc:'Badla shimmer through the embroidery, inner included for comfort and coverage.',url:'https://www.instagram.com/reel/DhAHGQ1MdCC/'},
{id:'muslinshort',f:'muslin',name:'Muslin Short Kurti — Cutwork',meta:'Muslin · short kurti',desc:'Delicate cutwork on sleeves and hem; the pastel short kurti that drew 661 comments.',url:'https://www.instagram.com/reel/Dg9XrsWzkBh/'},
{id:'modal',f:'modal',name:'Premium Modal Satin Short Kurti',meta:'Modal satin · cutwork',desc:'Intricate cutwork on a satin fall — contemporary, comfortable, unmistakably hand-finished.',url:'https://www.instagram.com/reel/DgzFM-0M5EL/'},
{id:'rayonset',f:'rayon',name:'Rayon Printed Set — Tulip Pants',meta:'Rayon · full set',desc:'Floral print, statement neckline, lace detailing and tulip pants that finish the look.',url:'https://www.instagram.com/reel/DgZYKcUsnOw/'},
{id:'neckline',f:'muslin',name:'Muslin Kurti — Statement Neckline',meta:'Muslin · white embroidery',desc:'A neckline that makes all the difference, with delicate white floral work throughout.',url:'https://www.instagram.com/reel/DgO9yaXMkN8/'},
{id:'back',f:'muslin',name:'Pure Muslin Kurti — Statement Back',meta:'Muslin · plus-size friendly',desc:'Front elegance, back steals the show. Ask about the 48–54 plus-size muslin range.',url:'https://www.instagram.com/reel/DgHtH-czdig/'}];
const bag=new Set();let mySize='';
const grid=document.getElementById('grid');
function render(filter){grid.innerHTML=pieces.filter(p=>filter==='all'||p.f===filter).map(p=>
'<article class="piece"><img src="'+IMG[p.id]+'" alt="'+p.name+'"><div><p class="meta">'+p.meta+'</p><h3>'+p.name+'</h3><p>'+p.desc+'</p><a href="'+p.url+'" target="_blank" rel="noopener">See the reel ↗</a><br><button class="add'+(bag.has(p.id)?' added':'')+'" data-add="'+p.id+'">'+(bag.has(p.id)?'Added ✓':'+ Add to my look')+'</button></div></article>').join('');
grid.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const id=b.dataset.add;bag.has(id)?bag.delete(id):bag.add(id);render(filter);renderBag();});}
document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));render(c.dataset.f);});
render('all');
const sizesRow=document.getElementById('sizesRow');
sizesRow.innerHTML=[36,38,40,42,44,46,48,50,52,54].map(s=>'<button class="size" data-s="'+s+'">'+s+'</button>').join('');
sizesRow.querySelectorAll('.size').forEach(b=>b.onclick=()=>{mySize=b.dataset.s;sizesRow.querySelectorAll('.size').forEach(x=>x.classList.toggle('on',x===b));
document.getElementById('sizeMsg').textContent='Size '+mySize+' picked — it will be included in your WhatsApp message.';});
function renderBag(){const list=document.getElementById('bagList');
document.getElementById('bagCount').textContent=bag.size;document.getElementById('stickyCount').textContent=bag.size;
list.innerHTML=bag.size?[...bag].map(id=>{const p=pieces.find(x=>x.id===id);return '<li><span>'+p.name+'</span><button class="add" data-rm="'+id+'">Remove</button></li>';}).join(''):'<li class="empty">Nothing added yet — tap + Add on any piece above.</li>';
list.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{bag.delete(b.dataset.rm);render(document.querySelector('.chip.on').dataset.f);renderBag();});}
renderBag();
document.getElementById('sendBag').onclick=()=>{const name=document.getElementById('custName').value.trim();const city=document.getElementById('custCity').value.trim();
let msg='Hi Kivash Studio! '+(name?'I\'m '+name+'. ':'')+'I saw these pieces and would like price + availability:\n';
msg+=bag.size?[...bag].map((id,i)=>{const p=pieces.find(x=>x.id===id);return (i+1)+'. '+p.name+' — '+p.url;}).join('\n'):'(I\'d like to see the latest chikankari drop.)';
if(mySize)msg+='\nMy size: '+mySize;
if(city)msg+='\nShipping to: '+city;
msg+='\nThank you!';
window.open('https://wa.me/917777033309?text='+encodeURIComponent(msg),'_blank');};
const reels=[['muslinlong','Muslin long kurti, crochet lace','https://www.instagram.com/reel/DhM52gMNPpN/'],['coord','Mul cotton co-ord, 4 colours','https://www.instagram.com/reel/DhFeiz5t4Ff/'],['mukaish','Mukaish shimmer kurti','https://www.instagram.com/reel/DhAHGQ1MdCC/'],['modal','Modal satin cutwork','https://www.instagram.com/reel/DgzFM-0M5EL/']];
document.getElementById('reelWall').innerHTML=reels.map(r=>'<a class="reel" href="'+r[2]+'" target="_blank" rel="noopener"><img src="'+IMG[r[0]]+'" alt="'+r[1]+'"><b>▶</b><span>'+r[1]+'</span></a>').join('');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));