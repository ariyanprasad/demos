(function(){
"use strict";
document.querySelectorAll("[data-img]").forEach(function(el){var k=el.getAttribute("data-img");if(window.IMGS&&IMGS[k])el.src=IMGS[k];});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});
var WA="919818192575", inr=function(n){return "₹"+n.toLocaleString("en-IN");};

/* marquee of real delivery cities from CUP2EAT posts */
var track=document.getElementById("cityTrack");
if(track){var cities=["Delhi","Hyderabad","Jaipur","Ahmedabad","Amritsar","Dehradun","Ludhiana","Jamnagar","Meerut","Ajmer"];
var html=cities.map(function(c){return "<span>Delivered to "+c+"</span>";}).join("");
track.innerHTML=html+html;}

/* catalogue — prices from CUP2EAT's own Dec 2026 Instagram posts */
var PRODUCTS=[
{id:"classic",img:"wholesale",tag:"Wholesale box",name:"Classic Edible Cups — 396 pcs",desc:"Chocolate, Vanilla and Elaichi in one wholesale box. For chai, coffee and hot chocolate counters that move volume.",price:3700,unit:"per box of 396 · delivery extra",src:"Posted by @cup2eat, 5 Dec 2026 (limited-time wholesale rate)"},
{id:"coated",img:"choc_coated",tag:"Best for hot chocolate",name:"Chocolate-Coated Cups — 200 pcs",desc:"The double-chocolate one. Built for hot coffee and hot chocolate; customers eat the cup after the last sip.",price:3800,unit:"per box of 200",src:"Posted by @cup2eat, 5 Dec 2026 (special wholesale offer)"},
{id:"cup90",img:"cup90",tag:"New launch",name:"90 ml Chocolate-Coated Cup — 200 pcs",desc:"The smaller 90 ml serve for cafés, restaurants and events that want a premium chocolate finish.",price:3600,unit:"per box of 200 · launch price",src:"Posted by @cup2eat, 7 Dec 2026 (launch price)"},
{id:"sample",img:"vanilla",tag:"Start here",name:"Mixed Sample Box",desc:"Not sure which flavour fits your menu? Ask for a mixed sample box first, taste them with your own chai and coffee, then order boxes.",price:0,unit:"price on enquiry",src:"Sample pricing confirmed on WhatsApp"}];
var cart={};
var pwrap=document.getElementById("products");
if(pwrap){pwrap.innerHTML=PRODUCTS.map(function(p){
 return '<article class="card"><img src="'+IMGS[p.img]+'" alt="'+p.name+'"><div class="pad"><span class="tag">'+p.tag+'</span><h3>'+p.name+'</h3><p>'+p.desc+'</p>'+
 '<div class="price">'+(p.price?inr(p.price):"Ask us")+' <small>'+p.unit+'</small></div><p class="src">'+p.src+'</p>'+
 (p.price?'<button class="btn" data-add="'+p.id+'">Add to cart</button>':'<a class="btn" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent("Hi CUP2EAT, I want a mixed sample box of edible cups. Please share the price.")+'">Request sample on WhatsApp</a>')+
 '</div></article>';}).join("");}

var drawer=document.getElementById("drawer"),scrim=document.getElementById("scrim");
function cartQty(){return Object.values(cart).reduce(function(a,b){return a+b;},0);}
function cartSum(){return Object.entries(cart).reduce(function(s,e){var p=PRODUCTS.find(function(x){return x.id===e[0];});return s+(p?p.price*e[1]:0);},0);}
function renderCart(){
 var cc=document.getElementById("cartCount"); if(cc)cc.textContent=cartQty();
 var box=document.getElementById("cartItems"); if(!box)return;
 var ids=Object.keys(cart).filter(function(id){return cart[id]>0;});
 box.innerHTML=ids.length?ids.map(function(id){var p=PRODUCTS.find(function(x){return x.id===id;});
  return '<div class="citem"><div><strong>'+p.name+'</strong><br><small>'+inr(p.price)+' × '+cart[id]+' = '+inr(p.price*cart[id])+'</small></div>'+
  '<div class="stepper"><button data-dec="'+id+'">−</button><b>'+cart[id]+'</b><button data-inc="'+id+'">+</button></div></div>';}).join("")
  :'<p class="note">Your cart is empty. Add a box from the catalogue, or build a café order below.</p>';
 document.getElementById("cartTotal").textContent=ids.length?("Subtotal "+inr(cartSum())+" · delivery confirmed on WhatsApp"):"";
}
function openDrawer(o){if(!drawer)return;drawer.classList.toggle("open",o);scrim.classList.toggle("on",o);drawer.setAttribute("aria-hidden",String(!o));}
document.addEventListener("click",function(e){
 var t=e.target;
 if(t.dataset.add){cart[t.dataset.add]=(cart[t.dataset.add]||0)+1;renderCart();openDrawer(true);}
 if(t.dataset.inc){cart[t.dataset.inc]++;renderCart();}
 if(t.dataset.dec){cart[t.dataset.dec]--;if(cart[t.dataset.dec]<=0)delete cart[t.dataset.dec];renderCart();}
});
var cb=document.getElementById("cartBtn"); if(cb)cb.onclick=function(){openDrawer(true);};
var cd=document.getElementById("closeDrawer"); if(cd)cd.onclick=function(){openDrawer(false);};
if(scrim)scrim.onclick=function(){openDrawer(false);};
renderCart();

/* modal: login preview + demo checkout with invoice & tracking */
var modal=document.getElementById("modal"),mbody=document.getElementById("modalBody");
function openModal(html){if(!modal)return;mbody.innerHTML=html;modal.classList.add("open");modal.setAttribute("aria-hidden","false");}
function closeModal(){if(modal){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}}
var mc=document.getElementById("modalClose"); if(mc)mc.onclick=closeModal;
if(modal)modal.addEventListener("click",function(e){if(e.target===modal)closeModal();});
var lb=document.getElementById("loginBtn");
if(lb)lb.onclick=function(){openModal('<h2 style="font-size:1.7rem">Customer login</h2><p class="note">Preview screen. In the live store this is where cafés see order history, invoices and tracking.</p>'+
 '<label>Mobile / email<input placeholder="you@cafe.in"></label><label>Password<input type="password" placeholder="••••••••"></label>'+
 '<button class="btn wide" id="loginGo">Login (demo)</button><p class="note">New here? <a href="https://wa.me/'+WA+'" target="_blank" rel="noopener">WhatsApp us</a> and we will set up your account with your first order.</p>');
 document.getElementById("loginGo").onclick=function(){openModal('<h2 style="font-size:1.7rem">Welcome back (demo)</h2><p>Your last order, invoices and live tracking would appear here.</p><ul class="timeline"><li class="done">Order placed</li><li class="done">Packed at Ghaziabad</li><li>Out for delivery</li><li>Delivered</li></ul><button class="btn wide" onclick="document.getElementById(\'modal\').classList.remove(\'open\')">Close preview</button>');};};
var co=document.getElementById("checkoutBtn");
if(co)co.onclick=function(){
 if(!cartQty()){openModal('<h2 style="font-size:1.6rem">Cart is empty</h2><p>Add a box first — or use the café order builder and send it on WhatsApp.</p>');return;}
 openDrawer(false);
 openModal('<h2 style="font-size:1.7rem">Checkout (demo)</h2><p class="note">No payment is taken on this demo. The live store connects UPI/cards and generates the invoice automatically.</p>'+
 '<label>Name<input id="coName" placeholder="Your name"></label><label>City<input id="coCity" placeholder="Delivery city"></label>'+
 '<label>Payment<select><option>UPI (live store)</option><option>Card (live store)</option><option>Pay after WhatsApp confirmation</option></select></label>'+
 '<div class="invoice"><strong>Order summary</strong><br>'+Object.keys(cart).map(function(id){var p=PRODUCTS.find(function(x){return x.id===id;});return p.name+" × "+cart[id]+" — "+inr(p.price*cart[id]);}).join("<br>")+'<br><strong>Subtotal '+inr(cartSum())+'</strong> · delivery extra, confirmed before dispatch</div>'+
 '<button class="btn wide" id="placeDemo" style="margin-top:1rem">Place demo order</button>');
 document.getElementById("placeDemo").onclick=function(){
  var oid="C2E-DEMO-"+Math.floor(1000+Math.random()*9000);
  openModal('<h2 style="font-size:1.7rem">Order '+oid+' placed (demo)</h2><div class="invoice"><strong>Tax invoice preview</strong><br>CUP2EAT, Indirapuram, Ghaziabad<br>'+Object.keys(cart).map(function(id){var p=PRODUCTS.find(function(x){return x.id===id;});return p.name+" × "+cart[id]+" — "+inr(p.price*cart[id]);}).join("<br>")+'<br><strong>Total '+inr(cartSum())+'</strong> + delivery</div>'+
  '<h3 style="margin-top:1.2rem">Track this order</h3><ul class="timeline"><li class="done">Order placed</li><li>Confirmed on WhatsApp</li><li>Packed at Ghaziabad</li><li>Dispatched</li><li>Delivered</li></ul>'+
  '<a class="btn wa wide" style="text-align:center" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent("Hi CUP2EAT, I just placed demo order "+oid+" ("+inr(cartSum())+"). Please confirm delivery to my city.")+'">Confirm this order on WhatsApp</a>');
 };};

/* café order builder */
var FLAV=[{id:"choc",name:"Chocolate",sub:"Classic box · 396 pcs",price:3700,cups:396},
{id:"van",name:"Vanilla",sub:"Classic box · 396 pcs",price:3700,cups:396},
{id:"ela",name:"Elaichi",sub:"Classic box · 396 pcs",price:3700,cups:396},
{id:"coat",name:"Chocolate-coated",sub:"Coated box · 200 pcs",price:3800,cups:200}];
var mix={choc:1,van:0,ela:0,coat:1};
var fwrap=document.getElementById("flavours");
function renderBuilder(){
 if(!fwrap)return;
 fwrap.innerHTML=FLAV.map(function(f){return '<div class="flav"><div><strong>'+f.name+'</strong><small>'+f.sub+' · '+inr(f.price)+'</small></div>'+
  '<div class="stepper"><button data-fdec="'+f.id+'">−</button><b>'+mix[f.id]+'</b><button data-finc="'+f.id+'">+</button></div></div>';}).join("");
 var boxes=0,cups=0,sum=0;
 FLAV.forEach(function(f){boxes+=mix[f.id];cups+=mix[f.id]*f.cups;sum+=mix[f.id]*f.price;});
 var city=(document.getElementById("bCity").value||"").trim();
 document.getElementById("bSummary").innerHTML=
  '<div class="row"><span>Boxes</span><b>'+boxes+'</b></div><div class="row"><span>Total cups</span><b>'+cups.toLocaleString("en-IN")+'</b></div>'+
  '<div class="row"><span>Cost per cup</span><b>'+(cups?("₹"+(sum/cups).toFixed(2)):"—")+'</b></div>'+
  '<div class="row total"><span>Estimate</span><span>'+inr(sum)+'</span></div>';
 var lines=FLAV.filter(function(f){return mix[f.id]>0;}).map(function(f){return "• "+f.name+" × "+mix[f.id]+" box ("+(mix[f.id]*f.cups)+" cups)";}).join("\n");
 var msg="Hi CUP2EAT, I run a "+document.getElementById("bType").value+(city?" in "+city:"")+".\nI want to order:\n"+(lines||"• (help me choose)")+"\nEstimate on your site: "+inr(sum)+" ("+cups+" cups). Please confirm final price with delivery.";
 var name=(document.getElementById("bName").value||"").trim(); if(name)msg+="\n— "+name;
 document.getElementById("bWhats").href="https://wa.me/"+WA+"?text="+encodeURIComponent(msg);
}
if(fwrap){
 document.addEventListener("click",function(e){
  if(e.target.dataset.finc){mix[e.target.dataset.finc]++;renderBuilder();}
  if(e.target.dataset.fdec){var id=e.target.dataset.fdec;mix[id]=Math.max(0,mix[id]-1);renderBuilder();}
 });
 ["bType","bCity","bName"].forEach(function(id){document.getElementById(id).addEventListener("input",renderBuilder);});
 renderBuilder();
 var sb=document.getElementById("sampleBtn");
 if(sb)sb.onclick=function(){var city=(document.getElementById("bCity").value||"").trim();
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent("Hi CUP2EAT, I run a "+document.getElementById("bType").value+(city?" in "+city:"")+". Please send me a mixed sample box of edible cups — share price and delivery time."),"_blank");};
}

/* plastic-saved calculator (visitor's own inputs) */
var cdEl=document.getElementById("cupsDay");
if(cdEl){var upd=function(){var d=+cdEl.value,m=+document.getElementById("daysOpen").value;
 document.getElementById("cupsDayVal").textContent=d;document.getElementById("daysVal").textContent=m;
 document.getElementById("calcMonth").textContent=(d*m).toLocaleString("en-IN");
 document.getElementById("calcYear").textContent=(d*m*12).toLocaleString("en-IN");};
 cdEl.addEventListener("input",upd);document.getElementById("daysOpen").addEventListener("input",upd);upd();}

/* gallery strip — real posts, tap to open Instagram */
var gal=document.getElementById("gallery");
if(gal){var shots=[["hero","Hot chocolate, eaten cup and all","https://www.instagram.com/p/DhNZsNdyzA-/"],
["delivery","400 chocolate-coated cups → Hyderabad","https://www.instagram.com/p/DhLVVCxyWvR/"],
["vanilla","Vanilla cups for ice cream & desserts","https://www.instagram.com/reel/Dg7Kv2sSAdi/"],
["cup90","The new 90 ml chocolate-coated cup","https://www.instagram.com/p/DgpH_qFBNOb/"],
["packing","Packing orders, back to back","https://www.instagram.com/reel/DgwWCEnSQAz/"],
["brownie","Brownie in a chocolate-coated cup","https://www.instagram.com/reel/DgpRNBNBm8r/"]];
var ghtml=shots.map(function(s){return '<a href="'+s[2]+'" target="_blank" rel="noopener"><img src="'+IMGS[s[0]]+'" alt="'+s[1]+'"><span>'+s[1]+' ↗</span></a>';}).join("");
gal.innerHTML=ghtml+ghtml;}

/* FAQ */
var faq=document.getElementById("faqList");
if(faq){var QA=[["What can I serve in them?","Chai, coffee, hot chocolate, brownies and ice cream — that is what CUP2EAT's own posts show being served. The chocolate-coated range is the one pushed for hot chocolate and coffee."],
["Which flavours and box sizes exist?","Classic cups in Chocolate, Vanilla and Elaichi (wholesale box of 396), chocolate-coated cups (box of 200), and the newer 90 ml chocolate-coated cup (box of 200)."],
["What does a box cost?","The rates CUP2EAT posted in December 2026: ₹3,700 for 396 classic cups, ₹3,800 for 200 chocolate-coated, ₹3,600 launch price for 200 of the 90 ml coated cup. Delivery is extra outside Delhi. Confirm the current rate on WhatsApp before paying."],
["Do you deliver to my city?","Dispatch is pan-India from Ghaziabad. CUP2EAT has posted deliveries to Delhi, Hyderabad, Jaipur, Ahmedabad, Amritsar, Dehradun, Ludhiana, Jamnagar, Meerut and Ajmer, among others."],
["Can I try before ordering boxes?","Yes — ask for a mixed sample box on WhatsApp (98181 92575), taste them with your own menu, then order."],
["Is CUP2EAT FSSAI registered?","CUP2EAT announced its FSSAI registration renewal on Instagram in November 2026."]];
faq.innerHTML=QA.map(function(q){return "<details><summary>"+q[0]+"</summary><p>"+q[1]+"</p></details>";}).join("");}
})();
