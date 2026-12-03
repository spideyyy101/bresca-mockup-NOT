/* BRESCA PROTOTYPE SETTINGS — update these before showing a live ordering demo */
const BRESCA_WHATSAPP = ''; // Add Govind's WhatsApp number in international format, digits only (example: 919876543210)
const BRESCA_INSTAGRAM_URL = ''; // Add the official Instagram profile URL
const currency = '₹';
/* SAMPLE PRODUCTS AND PRICES: replace with Govind's confirmed catalogue and prices */
const products = [
 {id:1,name:'Classic Tiramisu',category:'cup',price:450,description:'Coffee-kissed layers, soft cream and a delicate cocoa finish.',tag:'A BRESCA FAVOURITE'},
 {id:2,name:'Chocolate Celebration',category:'cake',price:1250,description:'A rich chocolate cake for the moments worth celebrating.',tag:'CHOCOLATE'},
 {id:3,name:'Berry Cheesecake',category:'cake',price:950,description:'Creamy, bright and finished with a little berry magic.',tag:'FRUITY'},
 {id:4,name:'Chocolate Dessert Jar',category:'cup',price:380,description:'Layers of chocolate, cream and all things indulgent.',tag:'SPOONFULS'},
 {id:5,name:'The Birthday Edit',category:'gift',price:1600,description:'A celebration cake made to make the moment feel special.',tag:'MADE FOR MOMENTS'},
 {id:6,name:'Sweet Little Box',category:'gift',price:700,description:'A thoughtful assortment for gifting or keeping all to yourself.',tag:'GIFTING'}
];
let cart = [];
try { const saved = JSON.parse(localStorage.getItem('bresca-cart') || '[]'); cart = Array.isArray(saved) ? saved.filter(i => products.some(p => p.id === i.id) && Number.isFinite(i.qty) && i.qty > 0) : []; } catch (_) { cart = []; }
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const productsEl=$('#products'),cartDrawer=$('#cart-drawer'),overlay=$('#cart-overlay'),modal=$('#modal'),toast=$('#toast');
function formatPrice(n){return currency+n.toLocaleString('en-IN')}
function renderProducts(filter='all'){
 const list=filter==='all'?products:products.filter(p=>p.category===filter);
 productsEl.innerHTML=list.map(p=>`<article class="product-card"><div class="product-index"><span>${String(p.id).padStart(2,'0')}</span><span class="product-category">${p.tag}</span></div><div class="product-info"><div class="product-copy"><h3>${p.name}</h3><p>${p.description}</p></div><span class="price">${formatPrice(p.price)}</span></div><button class="add-btn" data-add="${p.id}">ADD TO BAG <span>＋</span></button></article>`).join('');
 $$('[data-add]').forEach(btn=>btn.addEventListener('click',()=>addToCart(+btn.dataset.add)));
}
function save(){try{localStorage.setItem('bresca-cart',JSON.stringify(cart))}catch(_){} renderCart()}
function addToCart(id){const item=cart.find(i=>i.id===id);if(item)item.qty++;else cart.push({id,qty:1});save();showToast('A little sweetness added to your bag ♡')}
function changeQty(id,delta){const item=cart.find(i=>i.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(i=>i.id!==id);save()}
function renderCart(){cart=cart.filter(i=>products.some(p=>p.id===i.id)&&Number.isFinite(i.qty)&&i.qty>0);const count=cart.reduce((s,i)=>s+i.qty,0);$('#cart-count').textContent=count;$('#cart-empty').style.display=cart.length?'none':'block';$('.cart-bottom').style.display=cart.length?'block':'none';$('#cart-items').innerHTML=cart.map(i=>{const p=products.find(x=>x.id===i.id);return `<div class="cart-item"><div class="cart-item-mark">B.</div><div><h4>${p.name}</h4><p>${formatPrice(p.price)} each</p><div class="quantity"><button data-qty="${p.id}" data-delta="-1">−</button><span>${i.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><strong>${formatPrice(p.price*i.qty)}</strong></div>`}).join('');$('#subtotal').textContent=formatPrice(cart.reduce((s,i)=>s+products.find(p=>p.id===i.id).price*i.qty,0));$$('[data-qty]').forEach(b=>b.addEventListener('click',()=>changeQty(+b.dataset.qty,+b.dataset.delta)))}
function openCart(){cartDrawer.classList.add('open');overlay.classList.add('open');document.body.style.overflow='hidden'}function closeCart(){cartDrawer.classList.remove('open');overlay.classList.remove('open');document.body.style.overflow=''}
function showToast(msg){toast.textContent=msg;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2300)}
$('.cart-trigger').addEventListener('click',openCart);
// Mobile navigation panel
const menuToggle=$('.menu-toggle');const mobilePanel=document.createElement('div');mobilePanel.className='mobile-menu-panel';mobilePanel.innerHTML='<a href=\"#menu\">The menu</a><a href=\"#story\">Bresca</a><a href=\"#testimonials\">Love notes</a><a href=\"#contact\">Contact</a>';document.body.appendChild(mobilePanel);menuToggle.setAttribute('aria-expanded','false');menuToggle.addEventListener('click',()=>{const open=mobilePanel.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.textContent=open?'×':'☰'});mobilePanel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobilePanel.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰'}));$('.cart-close').addEventListener('click',closeCart);overlay.addEventListener('click',closeCart);$('#continue-shopping').addEventListener('click',()=>{closeCart();$('#menu').scrollIntoView({behavior:'smooth'})});$('#checkout-open').addEventListener('click',()=>{if(!cart.length){showToast('Add something sweet to your bag first');return}closeCart();modal.classList.add('open');document.body.style.overflow='hidden'});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();modal.classList.remove('open');mobilePanel.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰';document.body.style.overflow=''}});$('.modal-close').addEventListener('click',()=>{modal.classList.remove('open');document.body.style.overflow=''});modal.addEventListener('click',e=>{if(e.target===modal){modal.classList.remove('open');document.body.style.overflow=''}});
$$('.filter').forEach(b=>b.addEventListener('click',()=>{$$('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderProducts(b.dataset.filter)}));
$('#checkout-form').addEventListener('submit',e=>{
 e.preventDefault();
 if(!cart.length){showToast('Add something sweet to your bag first');return}
 if(!BRESCA_WHATSAPP){showToast('Add Govind’s WhatsApp number in script.js before taking orders');return}
 const form=new FormData(e.target);
 const name=String(form.get('name')||'').trim();
  const date=form.get('date')||'To be discussed';
 const method=form.get('method');
 const notes=String(form.get('notes')||'').trim()||'None';
 const lines=cart.map(i=>{const p=products.find(x=>x.id===i.id);return `• ${p.name}  × ${i.qty}  —  ${formatPrice(p.price*i.qty)}`}).join('\n');
 const total=formatPrice(cart.reduce((sum,i)=>sum+products.find(p=>p.id===i.id).price*i.qty,0));
 const msg=`Hello Govind! I would like to place an order with Bresca.\n\nORDER DETAILS\n${lines}\n\nEstimated subtotal: ${total}\n\nCUSTOMER DETAILS\nName: ${name}\nContact: Please reply to me on this WhatsApp chat.\nRequested date: ${date}\nPreference: ${method}\nAdditional notes: ${notes}\n\nPlease confirm item availability, final amount and payment/delivery details. Thank you!`;
 const whatsappUrl=`https://wa.me/${BRESCA_WHATSAPP}?text=${encodeURIComponent(msg)}`;
 // Keep the cart intact until Govind confirms the order; WhatsApp is the hand-off point.
 window.location.href=whatsappUrl;
});
if(BRESCA_INSTAGRAM_URL)$('#instagram-link').href=BRESCA_INSTAGRAM_URL;else $('#instagram-link').addEventListener('click',e=>{e.preventDefault();showToast('Add Bresca Instagram link in script.js')});if(BRESCA_WHATSAPP)$('#whatsapp-link').href=`https://wa.me/${BRESCA_WHATSAPP}`;else $('#whatsapp-link').addEventListener('click',e=>{e.preventDefault();showToast('Add Govind WhatsApp number in script.js')});
const dateInput=$('#order-date');dateInput.min=new Date().toISOString().split('T')[0];renderProducts();renderCart();
// Prototype 02 motion layer: reveal-on-scroll + horizontal product rail controls.
const revealObserver = ('IntersectionObserver' in window) ? new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){ entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } }), {threshold:.12}) : null;
function observeReveals(){ document.querySelectorAll('.reveal:not(.visible)').forEach(el=>revealObserver ? revealObserver.observe(el) : el.classList.add('visible')); }
observeReveals();
const productRail=$('#products');$('.carousel-btn.next').addEventListener('click',()=>productRail.scrollBy({left:productRail.clientWidth*.78,behavior:'smooth'}));$('.carousel-btn.prev').addEventListener('click',()=>productRail.scrollBy({left:-productRail.clientWidth*.78,behavior:'smooth'}));
const oldRenderProducts=renderProducts;
// Observe dynamically rendered product cards and give them staggered entrance.
const productObserver=new MutationObserver(()=>{productRail.querySelectorAll('.product-card').forEach((card,i)=>{card.style.animationDelay=(i*80)+'ms';});});productObserver.observe(productRail,{childList:true});

// Subtle scroll-linked parallax on the real dessert photograph.
const heroPhoto=document.querySelector('.hero-food-photo');
if(heroPhoto && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 let photoTick=false;
 const updateHeroPhoto=()=>{const hero=document.querySelector('.bresca-hero');if(!hero){photoTick=false;return}const rect=hero.getBoundingClientRect();const progress=Math.max(-.2,Math.min(1.2,(innerHeight-rect.top)/(innerHeight+rect.height)));heroPhoto.style.transform=`scale(${1.08+progress*.08}) translateY(${(progress-.5)*-34}px)`;photoTick=false};
 window.addEventListener('scroll',()=>{if(!photoTick){requestAnimationFrame(updateHeroPhoto);photoTick=true}},{passive:true});updateHeroPhoto();
}
