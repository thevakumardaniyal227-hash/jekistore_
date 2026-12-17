const products = [
 {id:1,name:"Fresh Red Apples",category:"Fruits",price:850,image:"https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=700&q=80",tag:"Fresh pick"},
 {id:2,name:"Sweet Bananas",category:"Fruits",price:320,image:"https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=80",tag:"Popular"},
 {id:3,name:"Juicy Oranges",category:"Fruits",price:650,image:"https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=700&q=80",tag:"Seasonal"},
 {id:4,name:"Green Broccoli",category:"Vegetables",price:480,image:"https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=700&q=80",tag:"Fresh pick"},
 {id:5,name:"Fresh Tomatoes",category:"Vegetables",price:390,image:"https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=700&q=80",tag:"Popular"},
 {id:6,name:"Garden Carrots",category:"Vegetables",price:280,image:"https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=700&q=80",tag:"Fresh pick"},
 {id:7,name:"Fresh Milk 1L",category:"Dairy",price:520,image:"https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=700&q=80",tag:"Daily essential"},
 {id:8,name:"Farm Fresh Eggs",category:"Dairy",price:780,image:"https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=700&q=80",tag:"Popular"},
 {id:9,name:"Creamy Butter",category:"Dairy",price:950,image:"https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=700&q=80",tag:"Quality pick"},
 {id:10,name:"Premium Rice 1kg",category:"Pantry",price:420,image:"https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=80",tag:"Pantry"},
 {id:11,name:"Rolled Oats 500g",category:"Pantry",price:690,image:"https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=700&q=80",tag:"Good choice"},
 {id:12,name:"Golden Pasta 500g",category:"Pantry",price:550,image:"https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=700&q=80",tag:"Pantry"}
];
const $ = (selector) => document.querySelector(selector);
const productGrid = $("#productGrid");
let activeFilter = "All";
let cart = loadCart();
let toastTimer;

function loadCart(){try{return JSON.parse(localStorage.getItem("jekiCart")||"[]")}catch(error){return []}}
function saveCart(){localStorage.setItem("jekiCart",JSON.stringify(cart))}
function money(value){return "Rs. "+Number(value).toLocaleString("en-LK",{minimumFractionDigits:2,maximumFractionDigits:2})}
function renderProducts(){
 const term=$("#searchInput").value.trim().toLowerCase();
 const shown=products.filter(p=>(activeFilter==="All"||p.category===activeFilter)&&(`${p.name} ${p.category}`).toLowerCase().includes(term));
 productGrid.innerHTML=shown.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div><div class="product-info"><div class="product-category">${p.category}</div><h3>${p.name}</h3><div class="product-bottom"><div class="product-price">${money(p.price)} <small>/ item</small></div><button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to cart">+</button></div></div></article>`).join("");
 $("#emptyState").hidden=shown.length!==0;
}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();renderCart();showToast("Added to your basket");}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();renderCart()}
function removeItem(id){cart=cart.filter(x=>x.id!==id);saveCart();renderCart()}
function renderCart(){
 const count=cart.reduce((sum,x)=>sum+x.qty,0),total=cart.reduce((sum,x)=>sum+x.qty*products.find(p=>p.id===x.id).price,0);
 $("#cartCount").textContent=count;$("#cartSubtotal").textContent=money(total);
 $("#cartItems").innerHTML=cart.length?cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><small>${money(p.price)}</small><div class="quantity-control"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove ${p.name}">×</button></div>`}).join(""):`<div class="cart-empty">Your basket is waiting for some goodness. 🥬<br><br>Add a few favourites to get started.</div>`;
 $("#checkoutBtn").disabled=!cart.length;$("#checkoutBtn").style.opacity=cart.length?"1":".5";
}
function openCart(){ $("#cartDrawer").classList.add("open");$("#drawerBackdrop").classList.add("show");$("#cartDrawer").setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeCart(){ $("#cartDrawer").classList.remove("open");$("#drawerBackdrop").classList.remove("show");$("#cartDrawer").setAttribute("aria-hidden","true");document.body.style.overflow=""}
function showToast(message){const toast=$("#toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200)}
function setFilter(filter){activeFilter=filter;document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("selected",b.dataset.filter===filter));renderProducts()}
productGrid.addEventListener("click",e=>{const button=e.target.closest("[data-add]");if(button)addToCart(Number(button.dataset.add))});
$("#filters").addEventListener("click",e=>{const button=e.target.closest("[data-filter]");if(button)setFilter(button.dataset.filter)});
document.querySelectorAll(".category-card").forEach(button=>button.addEventListener("click",()=>{setFilter(button.dataset.category);document.querySelector("#products").scrollIntoView({behavior:"smooth"})}));
$("#searchInput").addEventListener("input",renderProducts);
$("#showAll").addEventListener("click",e=>{e.preventDefault();$("#searchInput").value="";setFilter("All")});
$("#openCart").addEventListener("click",openCart);$("#closeCart").addEventListener("click",closeCart);$("#drawerBackdrop").addEventListener("click",closeCart);
$("#cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q)changeQty(Number(q.dataset.qty),Number(q.dataset.delta));if(r)removeItem(Number(r.dataset.remove))});
$("#checkoutBtn").addEventListener("click",()=>{if(!cart.length)return;closeCart();$("#checkoutModal").classList.add("show");document.body.style.overflow="hidden";$("#pickupDate").min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10)});
function closeCheckout(){$("#checkoutModal").classList.remove("show");document.body.style.overflow=""}
$("#closeCheckout").addEventListener("click",closeCheckout);
$("#checkoutModal").addEventListener("click",e=>{if(e.target===$("#checkoutModal"))closeCheckout()});
$("#checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();if(!cart.length)return;
 const data=new FormData(e.currentTarget),name=String(data.get("customerName")).trim(),phone=String(data.get("phone")).trim(),date=String(data.get("pickupDate")),time=String(data.get("pickupTime"));
 if(!name||!phone||!date||!time){showToast("Please complete all required fields");return}
 const total=cart.reduce((sum,x)=>sum+x.qty*products.find(p=>p.id===x.id).price,0);
 const order={orderNo:"JK"+Date.now().toString().slice(-7),name,phone,date,time,total,items:cart.map(x=>({...x}))};
 try{const orders=JSON.parse(localStorage.getItem("jekiOrders")||"[]");orders.push(order);localStorage.setItem("jekiOrders",JSON.stringify(orders))}catch(err){console.warn("Order could not be saved in this browser",err)}
 $("#checkoutForm").hidden=true;$("#orderSuccess").hidden=false;
 $("#successMessage").textContent=`Thank you, ${name}. Your pickup request ${order.orderNo} has been saved on this device. Please collect your items on ${date} during ${time}. Total: ${money(total)}. Payment is due at JEKI STORE when you collect.`;
 cart=[];saveCart();renderCart();
});
$("#finishOrder").addEventListener("click",()=>{closeCheckout();$("#checkoutForm").reset();$("#checkoutForm").hidden=false;$("#orderSuccess").hidden=true;$("#searchInput").value="";setFilter("All")});
$("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("dark");const dark=document.body.classList.contains("dark");localStorage.setItem("jekiTheme",dark?"dark":"light");$("#themeToggle").textContent=dark?"☀":"☾"});
if(localStorage.getItem("jekiTheme")==="dark"){document.body.classList.add("dark");$("#themeToggle").textContent="☀"}
$("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav"),open=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open));$("#menuToggle").textContent=open?"×":"☰"});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>{$("#mainNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false");$("#menuToggle").textContent="☰"}));
$("#year").textContent=new Date().getFullYear();
renderProducts();renderCart();
