(function(){
"use strict";
document.querySelectorAll("[data-img]").forEach(function(el){var k=el.getAttribute("data-img");if(window.IMGS&&IMGS[k])el.src=IMGS[k];});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});
var WA="918698053044";

/* menu — every item from Junos' own Instagram posts; no prices invented */
var MENU=[
{cat:"Winter specials",items:[
 {id:"pinni",img:"pinni",tag:"Most loved",name:"Punjabi Pinni",desc:"Maa ke haath jaisi pinni — organic atta, desi khand instead of refined sugar, and lots of ghee. The reel Mumbai shared all winter.",link:"https://www.instagram.com/reel/DgxT05ezuJI/"},
 {id:"panjiri",img:"panjiri",tag:"Winter staple",name:"Jowar Panjiri",desc:"Punjabio ki shaan — jowar panjiri made with desi ghee, sweetened with organic jaggery.",link:"https://www.instagram.com/reel/DgUvGvpTzDW/"},
 {id:"plum",img:"christmas",tag:"Christmas",name:"Plum Cake & Christmas Goodies",desc:"Eggless plum cakes and Christmas bakes, customisation available. Pre-book — December slots go first.",link:"https://www.instagram.com/reel/DgFW0QStQz6/"}]},
{cat:"Cakes",items:[
 {id:"hazelnut",img:"hazelnut_cake",tag:"Custom cake",name:"Hazelnut Praline Feuilletine Cake",desc:"Chocolate sponge, homemade hazelnut praline feuilletine crunch, silky dark chocolate ganache. Eggless, obviously.",link:"https://www.instagram.com/reel/DgsMXcOBPpw/"},
 {id:"tower",img:"brownie_tower",tag:"Celebration",name:"Eggless Brownie Tower",desc:"Fudgy brownies layered with Nutella, topped with Ferrero Rocher. For the chocolate lover who said no cake.",link:"https://www.instagram.com/reel/Dgm_k0rzQ4s/"},
 {id:"gur",img:"pinni2",tag:"Desi twist",name:"Atta Gur Cake with Punjiri Crumble",desc:"Jaggery-sweetened atta cake under a punjiri crumble — winter flavours in cake form.",link:"https://www.instagram.com/reel/DgXZQM3zlU6/"}]},
{cat:"Cookies & brownies",items:[
 {id:"protein",img:"protein_brownie",tag:"New · with Burnn Warriors",name:"Power Protein Brownies",desc:"Fudgy and indulgent, yet gluten-free and refined-sugar-free, with a completely sugar-free option. Built with @burnnwarriors.",link:"https://www.instagram.com/reel/DhLBw_Pz4_T/"},
 {id:"cookies",img:"cookies",tag:"Gifting",name:"Mini Choco Chip Cookies",desc:"Bite-size, packable, giftable — also available gluten-free and refined-sugar-free.",link:"https://www.instagram.com/reel/Dg-I0q7tnu5/"}]},
{cat:"Savoury & platters",items:[
 {id:"platter",img:"platter",tag:"House parties",name:"Cheese & Dip Platter",desc:"Homemade cranberry pecan cheese, burnt garlic & scallion cheese, Lebanese dip with chilli oil, crackers, breadsticks and nuts.",link:"https://www.instagram.com/reel/DhDVKO4zYAK/"}]}];

var tabs=document.getElementById("tabs"),grid=document.getElementById("menuGrid"),active=0;
function renderMenu(){
 tabs.innerHTML=MENU.map(function(m,i){return '<button data-tab="'+i+'" class="'+(i===active?"on":"")+'">'+m.cat+'</button>';}).join("");
 grid.innerHTML=MENU[active].items.map(function(it){
  return '<article class="card"><a href="'+it.link+'" target="_blank" rel="noopener"><img src="'+IMGS[it.img]+'" alt="'+it.name+'"></a><div class="pad"><span class="tag">'+it.tag+'</span><h3>'+it.name+'</h3><p>'+it.desc+'</p>'+
  '<button class="btn alt add" data-add="'+it.id+'" data-name="'+it.name+'">Add to my dabba ↓</button></div></article>';}).join("");
}
if(tabs){renderMenu();
 tabs.addEventListener("click",function(e){if(e.target.dataset.tab!==undefined){active=+e.target.dataset.tab;renderMenu();}});}

/* dabba builder */
var ITEMS=[];
MENU.forEach(function(m){m.items.forEach(function(it){ITEMS.push(it);});});
var qty={pinni:1};
var dwrap=document.getElementById("dabbaItems");
function renderDabba(){
 if(!dwrap)return;
 dwrap.innerHTML=ITEMS.map(function(it){
  return '<div class="ditem"><div><strong>'+it.name+'</strong><small>'+it.tag+'</small></div>'+
  '<div class="stepper"><button data-dec="'+it.id+'">−</button><b>'+(qty[it.id]||0)+'</b><button data-inc="'+it.id+'">+</button></div></div>';}).join("");
 var chosen=ITEMS.filter(function(it){return qty[it.id]>0;});
 document.getElementById("dabbaSummary").innerHTML=chosen.length
  ? chosen.map(function(it){return '<div class="row"><span>'+it.name+'</span><b>× '+qty[it.id]+'</b></div>';}).join("")
  : '<p class="note">Your dabba is empty — add something sweet.</p>';
 var msg="Hi Ritika, I want to order from Junos:\n"+(chosen.map(function(it){return "• "+it.name+" × "+qty[it.id];}).join("\n")||"• (help me choose)");
 if(document.getElementById("optGF").checked)msg+="\nPlease make it gluten-free where possible.";
 if(document.getElementById("optRSF").checked)msg+="\nRefined-sugar-free where possible, please.";
 if(document.getElementById("optGift").checked)msg+="\nIt's a gift — please add a note.";
 msg+="\nOccasion: "+document.getElementById("dOcc").value;
 var date=document.getElementById("dDate").value; if(date)msg+="\nNeeded by: "+date;
 var name=document.getElementById("dName").value.trim(); if(name)msg+="\n— "+name;
 msg+="\nPlease confirm price and pickup/delivery.";
 document.getElementById("dWhats").href="https://wa.me/"+WA+"?text="+encodeURIComponent(msg);
}
if(dwrap){
 document.addEventListener("click",function(e){
  if(e.target.dataset.inc){qty[e.target.dataset.inc]=(qty[e.target.dataset.inc]||0)+1;renderDabba();}
  if(e.target.dataset.dec){var id=e.target.dataset.dec;qty[id]=Math.max(0,(qty[id]||0)-1);renderDabba();}
  if(e.target.dataset.add){qty[e.target.dataset.add]=(qty[e.target.dataset.add]||0)+1;renderDabba();
   document.getElementById("dabba").scrollIntoView({behavior:"smooth"});}
 });
 ["optGF","optRSF","optGift","dOcc","dDate","dName"].forEach(function(id){
  document.getElementById(id).addEventListener("input",renderDabba);});
 renderDabba();
}

/* gallery — real reel thumbnails, tap to watch */
var mas=document.getElementById("masonry");
if(mas){var shots=[["pinni","Pinni season, officially","https://www.instagram.com/reel/DgxT05ezuJI/"],
["protein_brownie","Power Protein Brownies launch","https://www.instagram.com/reel/DhLBw_Pz4_T/"],
["platter","Building the cheese & dip platter","https://www.instagram.com/reel/DhDVKO4zYAK/"],
["hazelnut_cake","Hazelnut praline feuilletine cake","https://www.instagram.com/reel/DgsMXcOBPpw/"],
["cookies","Packing mini choco chip cookies","https://www.instagram.com/reel/Dg-I0q7tnu5/"],
["christmas","Christmas plum cakes are here","https://www.instagram.com/reel/DgFW0QStQz6/"],
["brownie_tower","The eggless brownie tower","https://www.instagram.com/reel/Dgm_k0rzQ4s/"],
["panjiri","Jowar panjiri, desi ghee & jaggery","https://www.instagram.com/reel/DgUvGvpTzDW/"]];
mas.innerHTML=shots.map(function(s){return '<a href="'+s[2]+'" target="_blank" rel="noopener"><span class="play">▶ Reel</span><img src="'+IMGS[s[0]]+'" alt="'+s[1]+'"><span>'+s[1]+'</span></a>';}).join("");}

/* FAQ */
var faq=document.getElementById("faqList");
if(faq){var QA=[["Is everything really eggless?","Yes — Junos is a Mumbai eggless bakery. Cakes, brownies, cookies and winter bakes are all made without eggs."],
["Do you have gluten-free or sugar-free options?","Yes. The bio lists gluten-free and refined-sugar-free desserts; mini choco chip cookies and Power Protein Brownies come in gluten-free, refined-sugar-free versions, and the protein brownies have a completely sugar-free option."],
["How do I order?","Build your dabba on this page and send it on WhatsApp (86980 53044), or DM @junosbyritika. Ritika confirms price, timing and pickup/delivery in reply."],
["Do you take bulk or corporate orders?","Yes — bulk and corporate orders are listed in the Junos bio, from festive hampers to office and gym orders. Message with headcount and date."],
["What is pinni, and when is it available?","Pinni is a Punjabi winter sweet — Junos makes it with organic atta, desi khand and ghee. It is a winter special, so pre-book while the season lasts."],
["Is Junos FSSAI approved?","Yes, FSSAI approved, as stated in the Junos Instagram bio."]];
faq.innerHTML=QA.map(function(q){return "<details><summary>"+q[0]+"</summary><p>"+q[1]+"</p></details>";}).join("");}
})();
