/* ===== EDIT THESE ===== */
const WHATSAPP = "27647437974"; // country code, no + and no leading 0
const PRODUCTS = [ // image: "images/file.jpg" or "" for a plain block
 {id:1,name:"Angular Sports Sunglasses",cat:"Shades",price:130,image:"images/angular-sports-sunglasses-1.png"},
 {id:2,name:"Classic Black Sunglasses",cat:"Shades",price:80,image:""},
 {id:3,name:"Handheld Turbo Fan",cat:"Stay Cool",price:150,image:"images/turbo-fan-1.png"},
 {id:4,name:"Satin Scrunchie Pack",cat:"Wrap It Up",price:40,image:""},
 {id:5,name:"Satin Head Wrap",cat:"Wrap It Up",price:60,image:""},
 {id:6,name:"Earring Pack",cat:"Bling",price:50,image:""},
 {id:7,name:"Satin Bonnet",cat:"Night Mode",price:70,image:""},
 {id:8,name:"Mini Everyday Self Care Pack",cat:"Pamper Me",price:100,image:""}
];
const MEETUP_SPOTS = [{name:"Johannesburg Art Gallery",fee:0},{name:"Park Station Mall",fee:10},{name:"Carlton Centre",fee:30}];
// fee = estimate in rand. "field" decides what the customer fills in. Remove a line to hide an option.
const DELIVERY = [
 {id:"meet",label:"Meet-up",info:"We agree a busy public spot",fee:0,field:"spot"},
 {id:"point",label:"Pickup point or locker",info:"Pudo, PAXI or Pargo. Fee is an estimate.",fee:60,field:"place"},
 {id:"door",label:"Courier to my door",info:"Faster. Final fee quoted on WhatsApp.",fee:99,field:"addr"}
];
/* ====================== */
const cart={};let filter="All",dsel=DELIVERY[0].id;
const $=id=>document.getElementById(id),R=n=>"R"+n.toLocaleString("en-ZA");
const prod=i=>PRODUCTS.find(p=>p.id==i),ids=()=>Object.keys(cart).filter(i=>cart[i]>0);
const dFee=d=>d.field==="spot"?(MEETUP_SPOTS[$("spot").selectedIndex]||MEETUP_SPOTS[0]).fee:d.fee;
const maxSpotFee=Math.max(...MEETUP_SPOTS.map(s=>s.fee));

function filters(){
 const c=["All",...new Set(PRODUCTS.map(p=>p.cat))];
 $("filters").innerHTML=c.map(x=>`<button aria-pressed="${x===filter}" data-c="${x}">${x}</button>`).join("");
 $("filters").querySelectorAll("button").forEach(b=>b.onclick=()=>{filter=b.dataset.c;filters();grid()});
}
function grid(){
 $("grid").innerHTML=PRODUCTS.filter(p=>filter==="All"||p.cat===filter).map(p=>`
 <article class="card"><div class="pic">${p.image?`<img src="${p.image}" alt="${p.name}" loading="lazy">`:p.name[0]}</div>
 <h3>${p.name}</h3><span class="cat">${p.cat}</span>
 <div class="row"><span class="price">${R(p.price)}</span><button class="add" data-id="${p.id}">Add</button></div></article>`).join("");
 $("grid").querySelectorAll(".add").forEach(b=>b.onclick=()=>{cart[b.dataset.id]=(cart[b.dataset.id]||0)+1;draw();b.textContent="Added";setTimeout(()=>b.textContent="Add",900)});
}
function dopts(){
 $("dtype").innerHTML="<legend>How would you like to get it?</legend>"+DELIVERY.map(d=>`
 <label class="dopt"><input type="radio" name="d" value="${d.id}" ${d.id===dsel?"checked":""}><b>${d.label}</b> <span>${d.field==="spot"?(maxSpotFee?"free to "+R(maxSpotFee):"free"):d.fee?"from "+R(d.fee):"free"}</span><small>${d.info}</small></label>`).join("");
 $("dtype").querySelectorAll("input").forEach(r=>r.onchange=()=>{dsel=r.value;draw()});
}
function draw(){
 let sub=0,n=0;
 $("items").innerHTML=ids().length?ids().map(i=>{const p=prod(i);sub+=p.price*cart[i];n+=cart[i];
  return `<div class="line"><div><strong>${p.name}</strong><br>${R(p.price)}</div><div class="qty"><button data-d="-1" data-id="${i}" aria-label="Remove one">-</button><span>${cart[i]}</span><button data-d="1" data-id="${i}" aria-label="Add one">+</button></div></div>`}).join(""):`<p class="empty">Your cart is empty. Add something you like.</p>`;
 $("items").querySelectorAll(".qty button").forEach(b=>b.onclick=()=>{cart[b.dataset.id]+=+b.dataset.d;draw()});
 const d=DELIVERY.find(x=>x.id===dsel),fee=n?dFee(d):0;
 $("spot").style.display=d.field==="spot"?"":"none";
 $("place").style.display=d.field==="place"?"":"none";
 $("addr").style.display=d.field==="addr"?"":"none";
 $("sub").textContent=R(sub);$("fee").textContent=n?(fee?R(fee)+(d.field==="spot"?"":" (est.)"):"Free"):"R0";
 $("total").textContent=R(sub+fee);$("barTotal").textContent=R(sub);$("count").textContent=n;
 $("dnote").textContent=d.id==="meet"?"We message you to agree a safe, busy meeting spot and time.":"Delivery fee is confirmed on WhatsApp before we ship.";
}
function sheet(o){$("sheet").classList.toggle("open",o);$("sheet").setAttribute("aria-hidden",!o)}
$("open").onclick=()=>sheet(true);$("close").onclick=()=>sheet(false);
$("sheet").onclick=e=>{if(e.target.id==="sheet")sheet(false)};
$("send").onclick=()=>{
 if(!ids().length){alert("Add at least one item first.");return}
 const d=DELIVERY.find(x=>x.id===dsel),f=dFee(d);let sub=0;
 const lines=ids().map(i=>{const p=prod(i);sub+=p.price*cart[i];return `- ${cart[i]} x ${p.name} (${R(p.price*cart[i])})`});
 const where=d.field==="spot"?"Meet-up spot: "+$("spot").value:d.field==="place"?"Pickup point/locker: "+($("place").value||"to be agreed"):"Address: "+($("addr").value||"to be agreed");
 const msg=`Hi Just Accessories, I'd like to order:\n${lines.join("\n")}\nItems: ${R(sub)}\n\nName: ${$("name").value||"-"}\nDelivery: ${d.label} (${f?R(f):"free"})\n${where}\nEstimated total: ${R(sub+f)}`;
 window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,"_blank");
};
$("spot").innerHTML=MEETUP_SPOTS.map(s=>`<option>${s.name} (${s.fee?R(s.fee):"free"})</option>`).join("");
$("spot").onchange=draw;
filters();grid();dopts();draw();

const ht=document.getElementById("hero-title");let k=0;
ht.innerHTML=["Just","accessories."].map(l=>`<span class="ln" aria-hidden="true">${[...l].map(c=>`<span class="ch" style="transition-delay:${(k++)*45}ms">${c}</span>`).join("")}</span>`).join("");
requestAnimationFrame(()=>requestAnimationFrame(()=>ht.classList.add("in")));
ht.querySelectorAll(".ch").forEach(s=>{
 const w=()=>{s.classList.add("pop");s.onanimationend=()=>s.classList.remove("pop")};
 s.addEventListener("pointerenter",w);s.addEventListener("pointerdown",w);
});
