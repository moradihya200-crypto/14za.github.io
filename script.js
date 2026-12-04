// IMPORTANT: Replace this with your WhatsApp number in international format.
 // Morocco example: 2126XXXXXXXX (no +, spaces or leading 0).
const WHATSAPP_NUMBER = "212600000000";
const CURRENCY = "MAD";
const products = [
  {id:1,name:"14ZA Oversized Tee",color:"Black",price:199,style:"",tag:"BEST SELLER"},
  {id:2,name:"14ZA Oversized Tee",color:"White",price:199,style:"light",tag:"NEW"},
  {id:3,name:"14ZA Oversized Tee",color:"Purple",price:219,style:"purple",tag:"LIMITED"}
];
let cart = [];

const money = n => `${n} ${CURRENCY}`;
const productsEl = document.getElementById("products");
productsEl.innerHTML = products.map(p => `
  <article class="product-card">
    <div class="product-image ${p.style}">
      <span class="product-tag">${p.tag}</span><span class="shirt-mark">14ZA</span>
    </div>
    <div class="product-info"><div><h3>${p.name}</h3><p>${p.color} · Oversized fit</p></div><span class="price">${money(p.price)}</span></div>
    <button class="add" data-add="${p.id}">ADD TO BAG +</button>
  </article>`).join("");

function whatsappLink(message){
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
document.getElementById("contactWhatsapp").href = whatsappLink("Hi 14ZA! I have a question about your store.");
document.getElementById("year").textContent = new Date().getFullYear();

function renderCart(){
  const count = cart.reduce((s,p)=>s+p.qty,0);
  const total = cart.reduce((s,p)=>s+p.price*p.qty,0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);
  const el = document.getElementById("cartItems");
  el.innerHTML = cart.length ? cart.map(p=>`
    <div class="cart-row"><div><strong>${p.name}</strong><br><span class="muted">${p.color} · ${money(p.price)} × ${p.qty}</span></div>
    <div><strong>${money(p.price*p.qty)}</strong><br><button data-remove="${p.id}">REMOVE</button></div></div>`).join("") : '<p class="muted">Your bag is empty.</p>';
}
productsEl.addEventListener("click",e=>{
  const id = Number(e.target.dataset.add); if(!id)return;
  const product = products.find(p=>p.id===id);
  const existing = cart.find(p=>p.id===id);
  if(existing) existing.qty++; else cart.push({...product,qty:1});
  renderCart();
});
document.getElementById("cartItems").addEventListener("click",e=>{
  const id = Number(e.target.dataset.remove); if(!id)return;
  cart = cart.filter(p=>p.id!==id); renderCart();
});
const panel=document.getElementById("cartPanel"), overlay=document.getElementById("overlay");
function openCart(){panel.classList.add("open");overlay.classList.add("show");panel.setAttribute("aria-hidden","false")}
function closeCart(){panel.classList.remove("open");overlay.classList.remove("show");panel.setAttribute("aria-hidden","true")}
document.getElementById("cartToggle").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("checkout").addEventListener("click",()=>{
  if(!cart.length){alert("Your bag is empty.");return;}
  const lines=cart.map(p=>`${p.name} (${p.color}) x${p.qty} — ${money(p.price*p.qty)}`).join("\n");
  const total=cart.reduce((s,p)=>s+p.price*p.qty,0);
  window.open(whatsappLink(`Hello 14ZA! I would like to order:\n${lines}\nTotal: ${money(total)}\nPlease confirm availability and delivery.`),"_blank","noopener");
});
renderCart();
