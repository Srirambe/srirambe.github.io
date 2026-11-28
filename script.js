// Product data (dummy). Edit this list to change the catalog.
// To use a real photo, put it in img/ and change `image` (e.g. "img/family-portrait.jpg").
const PRODUCTS = [
  { id: "p1", name: "Engraved Family Portrait",       price: 79.99, cat: "Portraits", image: "img/products/portrait-family.svg", stock: true },
  { id: "p2", name: "Pet Portrait on Wood",           price: 69.99, cat: "Portraits", image: "img/products/portrait-pet.svg", stock: true },
  { id: "p3", name: "Couple Portrait (LED Acrylic)",  price: 89.99, cat: "Portraits", image: "img/products/portrait-couple.svg", stock: false },
  { id: "k1", name: "Name Engraved Key Chain",        price: 14.99, cat: "Personalised Key Chains", image: "img/products/keychain-name.svg", stock: true },
  { id: "k2", name: "Photo Key Chain",                price: 19.99, cat: "Personalised Key Chains", image: "img/products/keychain-photo.svg", stock: true },
  { id: "k3", name: "Couple Initials Key Chain Set",  price: 24.99, cat: "Personalised Key Chains", image: "img/products/keychain-couple.svg", stock: true },
  { id: "b1", name: "Custom Bobblehead (Single)",     price: 59.99, cat: "Personalised Bobbleheads", image: "img/products/bobblehead-single.svg", stock: true },
  { id: "b2", name: "Custom Bobblehead (Couple)",     price: 99.99, cat: "Personalised Bobbleheads", image: "img/products/bobblehead-couple.svg", stock: true },
  { id: "e1", name: "Engraved Wooden Drop Earrings",  price: 29.99, cat: "Earrings", image: "img/products/earrings-drop.svg", stock: true },
  { id: "e2", name: "Acrylic Hoop Earrings",          price: 24.99, cat: "Earrings", image: "img/products/earrings-hoop.svg", stock: true },
  { id: "e3", name: "Geometric Laser Cut Earrings",   price: 27.99, cat: "Earrings", image: "img/products/earrings-geo.svg", stock: true }
];

const $ = (s) => document.querySelector(s);
const money = (n) => `$${n.toFixed(2)} AUD`;
let cart = {};
try { cart = JSON.parse(localStorage.getItem("ozkala-cart") || "{}"); } catch (e) { cart = {}; }
const save = () => { try { localStorage.setItem("ozkala-cart", JSON.stringify(cart)); } catch (e) {} };

let filter = "all";
const cats = ["all", ...new Set(PRODUCTS.map(p => p.cat))];

function renderFilters() {
  $("#filters").innerHTML = cats.map(c =>
    `<button data-c="${c}" aria-pressed="${c === filter}">${c === "all" ? "All" : c}</button>`).join("");
}
function renderGrid() {
  const list = PRODUCTS.filter(p => filter === "all" || p.cat === filter);
  $("#grid").innerHTML = list.map(p => `
    <li class="card">
      <div class="thumb"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
      <h3>${p.name}</h3>
      <p class="price">${money(p.price)} ${p.stock ? "" : '<span class="soldout">· Sold out</span>'}</p>
      <button class="add" data-id="${p.id}" ${p.stock ? "" : "disabled"}>${p.stock ? "Add to cart" : "Sold out"}</button>
    </li>`).join("");
}
function renderCart() {
  const ids = Object.keys(cart).filter(id => cart[id] > 0);
  let total = 0, count = 0;
  $("#cartItems").innerHTML = ids.map(id => {
    const p = PRODUCTS.find(x => x.id === id); total += p.price * cart[id]; count += cart[id];
    return `<li><span>${p.name}<br><small>${money(p.price)}</small></span>
      <span><button data-dec="${id}" aria-label="Decrease quantity">−</button> ${cart[id]} <button data-inc="${id}" aria-label="Increase quantity">+</button></span></li>`;
  }).join("");
  $("#cartEmpty").hidden = ids.length > 0;
  $("#cartCount").textContent = count;
  $("#cartTotal").textContent = money(total);
}
function drawer(open) {
  $("#drawer").classList.toggle("open", open);
  $("#drawer").setAttribute("aria-hidden", String(!open));
  $("#scrim").hidden = !open;
}

document.addEventListener("click", (e) => {
  const t = e.target;
  if (t.dataset.c) { filter = t.dataset.c; renderFilters(); renderGrid(); }
  if (t.classList.contains("add")) { cart[t.dataset.id] = (cart[t.dataset.id] || 0) + 1; save(); renderCart(); drawer(true); }
  if (t.dataset.inc) { cart[t.dataset.inc]++; save(); renderCart(); }
  if (t.dataset.dec) { cart[t.dataset.dec]--; save(); renderCart(); }
  const f = t.closest("[data-filter]");
  if (f) { filter = f.dataset.filter; renderFilters(); renderGrid(); }
  if (t.id === "cartOpen") drawer(true);
  if (t.id === "cartClose" || t.id === "scrim" || t.id === "shopMore") drawer(false);
  if (t.id === "checkout") alert("This is a demo clone. Connect a payment provider (e.g. Stripe Payment Links) to take real orders.");
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") drawer(false); });
$("#newsForm").addEventListener("submit", (e) => {
  e.preventDefault();
  $("#newsMsg").textContent = "Thanks for subscribing. (Demo only: connect a form service to store emails.)";
  e.target.reset();
});

renderFilters(); renderGrid(); renderCart();
