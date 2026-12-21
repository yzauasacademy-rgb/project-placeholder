/* ============================================================
   PICADILHA CLOTHING — catálogo
   Troque affiliateUrl "#" pelo link de afiliado do Mercado Livre
   e ajuste nome/preço/foto de cada produto aqui. Só isso.
   fit: "despojadas" | "slims" | null
   ============================================================ */
const PRODUCTS = [
  { id: 1,  name: "Calça Jeans Baggy Destroyed",      price: 159.90, category: "Calças",     fit: "despojadas", badge: "🔥 Mais Vendido",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80", affiliateUrl: "#" },
  { id: 2,  name: "Camiseta Oversized Angel",         price: 89.90,  category: "Camisetas",  fit: null,         badge: "% Promoção",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80", affiliateUrl: "#" },
  { id: 3,  name: "Calça Jeans Rockstar Patch",       price: 199.90, category: "Calças",     fit: "despojadas", badge: null,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80", affiliateUrl: "#" },
  { id: 4,  name: "Tênis Street Branco",              price: 299.90, category: "Tênis",      fit: null,         badge: "% Oferta",
    image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=800&q=80", affiliateUrl: "#" },
  { id: 5,  name: "Camiseta Cross Estampada",         price: 99.90,  category: "Camisetas",  fit: null,         badge: null,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80", affiliateUrl: "#" },
  { id: 6,  name: "Calça Cargo Marmorizada Grafite",  price: 189.90, category: "Calças",     fit: "despojadas", badge: "🔥 Mais Vendido",
    image: "https://images.unsplash.com/photo-1475178626620-a4d074967452?auto=format&fit=crop&w=800&q=80", affiliateUrl: "#" },
  { id: 7,  name: "Calça Skinny Destroyed Marmorizada", price: 179.90, category: "Calças",   fit: "slims",      badge: "% Promoção",
    image: "https://images.unsplash.com/photo-1584865288642-42078afe6942?auto=format&fit=crop&w=800&q=80", affiliateUrl: "#" },
  { id: 8,  name: "Camiseta Canelada Slim Preta",     price: 69.90,  category: "Camisetas",  fit: "slims",      badge: null,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80", affiliateUrl: "#" },
  { id: 9,  name: "Corrente Cubana Prateada",         price: 79.90,  category: "Acessórios", fit: null,         badge: "% Oferta",
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=800&q=80", affiliateUrl: "#" },
  { id: 10, name: "Conjunto Urbano Streetwear",       price: 249.90, category: "Conjuntos",  fit: "despojadas", badge: null,
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80", affiliateUrl: "#" },
];

const CATEGORIES = [
  { name: "Calças",     image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80" },
  { name: "Camisetas",  image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=700&q=80" },
  { name: "Tênis",      image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=700&q=80" },
  { name: "Bonés",      image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=700&q=80" },
  { name: "Acessórios", image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=700&q=80" },
  { name: "Conjuntos",  image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=700&q=80" },
];

/* ===== estado ===== */
const state = { fit: "todas", category: "todas", query: "", favorites: new Set() };

const $ = (s) => document.querySelector(s);
const normalize = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const fallback = (seed) => `https://picsum.photos/seed/picadilha-${seed}/800/1000?grayscale`;

function cardHTML(p) {
  const fav = state.favorites.has(p.id);
  return `<article class="card">
    <div class="card-media">
      <img src="${p.image}" alt="${p.name}" loading="lazy"
           onerror="this.onerror=null;this.src='${fallback(p.id)}'">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      <button class="fav ${fav ? "on" : ""}" data-fav="${p.id}" aria-label="Favoritar ${p.name}">${fav ? "♥" : "♡"}</button>
    </div>
    <div class="card-body">
      <h3>${p.name}</h3>
      <p class="card-meta">${p.category}${p.fit ? " · " + p.fit : ""}</p>
      <p class="price">${brl(p.price)}</p>
      <a class="buy" href="${p.affiliateUrl}" target="_blank" rel="noopener sponsored">Ver no Mercado Livre ↗</a>
    </div>
  </article>`;
}

function renderFeatured() {
  $("#featuredRow").innerHTML = PRODUCTS.slice(0, 5).map(cardHTML).join("");
}

function renderCatalog() {
  const q = normalize(state.query.trim());
  const list = PRODUCTS.filter((p) =>
    (state.fit === "todas" || p.fit === state.fit) &&
    (state.category === "todas" || p.category === state.category) &&
    (!q || normalize(p.name + " " + p.category + " " + (p.fit || "")).includes(q))
  );
  $("#catalogGrid").innerHTML = list.map(cardHTML).join("");
  $("#emptyMsg").hidden = list.length > 0;
}

function renderCategories() {
  $("#catRow").innerHTML = CATEGORIES.map((c) => `
    <button class="cat-card" data-cat="${c.name}" aria-label="Ver ${c.name}">
      <img src="${c.image}" alt="${c.name}" loading="lazy"
           onerror="this.onerror=null;this.src='${fallback(c.name)}'">
      <span>${c.name}</span><i>→</i>
    </button>`).join("");

  const cats = ["todas", ...new Set(PRODUCTS.map((p) => p.category))];
  $("#catChips").innerHTML = cats.map((c) =>
    `<button class="chip ${state.category === c ? "active" : ""}" data-catchip="${c}">${c === "todas" ? "Tudo" : c}</button>`
  ).join("");
}

function setCategory(cat, scroll) {
  state.category = cat;
  renderCategories();
  renderCatalog();
  if (scroll) document.querySelector("#colecoes").scrollIntoView({ behavior: "smooth" });
}

/* ===== eventos ===== */
document.addEventListener("click", (e) => {
  const favBtn = e.target.closest("[data-fav]");
  if (favBtn) {
    const id = Number(favBtn.dataset.fav);
    state.favorites.has(id) ? state.favorites.delete(id) : state.favorites.add(id);
    $("#favCount").textContent = state.favorites.size;
    renderFeatured(); renderCatalog();
    return;
  }
  const catCard = e.target.closest("[data-cat]");
  if (catCard) { setCategory(catCard.dataset.cat, true); return; }

  const catChip = e.target.closest("[data-catchip]");
  if (catChip) { setCategory(catChip.dataset.catchip, false); return; }

  const fitChip = e.target.closest("[data-fit]");
  if (fitChip) {
    state.fit = fitChip.dataset.fit;
    document.querySelectorAll("#fitChips .chip").forEach((c) =>
      c.classList.toggle("active", c.dataset.fit === state.fit));
    renderCatalog();
    return;
  }
  const navCat = e.target.closest("[data-cat-link]");
  if (navCat) setCategory(navCat.dataset.catLink, false);
});

$("#searchInput").addEventListener("input", (e) => { state.query = e.target.value; renderCatalog(); });
$("#searchToggle").addEventListener("click", () => {
  document.querySelector("#colecoes").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => $("#searchInput").focus(), 450);
});
$("#hamburger").addEventListener("click", () => $("#navLinks").classList.toggle("open"));
document.querySelectorAll("#navLinks a").forEach((a) =>
  a.addEventListener("click", () => $("#navLinks").classList.remove("open")));

$("#year").textContent = new Date().getFullYear();
renderCategories();
renderFeatured();
renderCatalog();
