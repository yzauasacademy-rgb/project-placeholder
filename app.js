/* ============================================================
   PICADILHA CLOTHING — catálogo
   Links de afiliado reais do Mercado Livre (47 produtos, gerados 21/12/2026).
   Preços da grade de busca nessa data; conferir periodicamente.
   fit: "despojadas" | "slims" | null
   ============================================================ */
const PRODUCTS = [
  { id: 7, name: "Calça Jeans Cargo Your Face Marmorizada", price: 269.90, category: "Calças", fit: "despojadas", badge: "🔥 Mais Vendido", image: "https://images.unsplash.com/photo-1584865288642-42078afe6942?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/2dfHqAR" },
  { id: 13, name: "Calça Cinza Skinny Marmorizada Destroyed Premium", price: 199.90, category: "Calças", fit: "slims", badge: "% Promoção", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/19e139v" },
  { id: 4, name: "Calça Baggy Cargo Preta Marmorizada Sow Skate", price: 151.58, category: "Calças", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1i4XLm7" },
  { id: 43, name: "Corrente Ice Cuban Cravejada com Pulseira", price: 125.52, category: "Acessórios", fit: null, badge: "% Oferta", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/28AhqTW" },
  { id: 29, name: "Camiseta Oversized Dmuniz Monarchy", price: 95.99, category: "Camisetas", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1Feox6C" },
  { id: 1, name: "Calça Cargo Marmorizada Estonada Sow Culture", price: 154.83, category: "Calças", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1AuagqF" },
  { id: 2, name: "Calça Cargo Larga Baggy Marmorizada Cinza Sow", price: 154.83, category: "Calças", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1475178626620-a4d074967452?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/2Vhyfo3" },
  { id: 3, name: "Calça Baggy Cargo Marmorizada Urso Sk8", price: 151.67, category: "Calças", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1584865288642-42078afe6942?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1fhLGQq" },
  { id: 5, name: "Calça Cargo Duplo Baggy Multi Bolso Cinza", price: 199.99, category: "Calças", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/149QxJN" },
  { id: 6, name: "Calça Baggy Cargo Marmorizada Anjo Skate", price: 151.67, category: "Calças", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1475178626620-a4d074967452?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1ELtBzD" },
  { id: 8, name: "Calça Cargo Jeans Cinza Marmorizada Sky Black", price: 139.90, category: "Calças", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/19kMmwu" },
  { id: 9, name: "Calça Cargo Jeans Magic Jump Marmorizada Escura", price: 119.98, category: "Calças", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1Vquju1" },
  { id: 10, name: "Calça Skinny Destroyed Jeans Marmorizado Jogador", price: 149.90, category: "Calças", fit: "slims", badge: null, image: "https://images.unsplash.com/photo-1475178626620-a4d074967452?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/32vopSY" },
  { id: 11, name: "Calça Jeans Skinny Destroyed Cinza Marmorizada", price: 199.90, category: "Calças", fit: "slims", badge: null, image: "https://images.unsplash.com/photo-1584865288642-42078afe6942?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/23ewNkh" },
  { id: 12, name: "Calça Jeans Skinny Cinza Destroyed Corte Joelho", price: 197.88, category: "Calças", fit: "slims", badge: null, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1McjwwY" },
  { id: 14, name: "Calça Jeans Cinza Marmorizada Degradê Skinny Codi", price: 192.14, category: "Calças", fit: "slims", badge: null, image: "https://images.unsplash.com/photo-1475178626620-a4d074967452?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/2YyjUKw" },
  { id: 15, name: "Calça Jeans Destroyed Marmorizada Biker Codi", price: 211.37, category: "Calças", fit: "slims", badge: null, image: "https://images.unsplash.com/photo-1584865288642-42078afe6942?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1p8Aovm" },
  { id: 16, name: "Calça Skinny Destroyed Cinza Marmorizada City Denim", price: 189.90, category: "Calças", fit: "slims", badge: null, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/2H7iwoQ" },
  { id: 17, name: "Calça Jeans Marmorizada Skinny Lycra Premium", price: 141.55, category: "Calças", fit: "slims", badge: null, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/2UjKPcn" },
  { id: 19, name: "Camiseta Americana Canelada Ribana Justa Premium", price: 27.83, category: "Camisetas", fit: "slims", badge: null, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1a66TMz" },
  { id: 20, name: "Camiseta Americana Canelada Ribana Justa Burgues", price: 39.97, category: "Camisetas", fit: "slims", badge: null, image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/17GzGNr" },
  { id: 21, name: "Kit 2 Camisetas Americana Canelada Slim Fit", price: 43.90, category: "Camisetas", fit: "slims", badge: null, image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/2cBi4nw" },
  { id: 22, name: "Camisa Canelada Meia Gola Alta Slim", price: 39.90, category: "Camisetas", fit: "slims", badge: null, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/2NTrWnb" },
  { id: 24, name: "Kit 4 Camisetas Canelada Americana Ribana", price: 75.00, category: "Camisetas", fit: "slims", badge: null, image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1Yc4rR3" },
  { id: 25, name: "Camiseta Básica Canelada Tricot Modal", price: 69.90, category: "Camisetas", fit: "slims", badge: null, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1stzhd9" },
  { id: 26, name: "Camiseta Canelada Texturizada Masculina", price: 62.00, category: "Camisetas", fit: "slims", badge: null, image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/32mqNhP" },
  { id: 27, name: "Kit 2 Camisetas Oversized Estampadas", price: 57.33, category: "Camisetas", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/2W76xLe" },
  { id: 28, name: "Camiseta Oversized Gola Alta Estampada Voker", price: 48.70, category: "Camisetas", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1d32UGw" },
  { id: 30, name: "Camiseta Oversized Fogo Mangas Streetwear", price: 56.30, category: "Camisetas", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1CEsDz1" },
  { id: 31, name: "Camiseta Oversized Estampada Costas Dmuniz", price: 65.94, category: "Camisetas", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/11gBAvm" },
  { id: 32, name: "Camiseta Oversized USA Gola Alta Streetwear", price: 37.90, category: "Camisetas", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/2hYijWM" },
  { id: 33, name: "Conjunto Urbano Streetwear Bermuda e Camiseta", price: 97.90, category: "Conjuntos", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/21s2xLL" },
  { id: 34, name: "Conjunto Camiseta Streetwear Short Tactel", price: 59.98, category: "Conjuntos", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1CnWJET" },
  { id: 35, name: "Conjunto Oversized Bermuda Chicago 23", price: 129.97, category: "Conjuntos", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1YX1QG1" },
  { id: 36, name: "Conjunto Streetwear Crown Bear", price: 69.99, category: "Conjuntos", fit: "despojadas", badge: null, image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/2RKs3mG" },
  { id: 37, name: "Tênis Nesk Chunky Skate Streetwear", price: 289.90, category: "Tênis", fit: null, badge: null, image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1UMWJYd" },
  { id: 38, name: "Tênis Fila Buzzard Bold Chunky", price: 349.99, category: "Tênis", fit: null, badge: null, image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1QDYMit" },
  { id: 39, name: "Tênis Fila X2K Branco Chunky Retrô", price: 341.19, category: "Tênis", fit: null, badge: null, image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1svazQa" },
  { id: 40, name: "Tênis Ecko Memphis Skate Urbano", price: 284.90, category: "Tênis", fit: null, badge: null, image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/24132Wz" },
  { id: 41, name: "Tênis Sneaker Casual Streetwear Wazze", price: 164.90, category: "Tênis", fit: null, badge: null, image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/2dqP2Hr" },
  { id: 42, name: "Tênis Qix Trek Urban Skate", price: 249.99, category: "Tênis", fit: null, badge: null, image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/318tc6r" },
  { id: 44, name: "Corrente Cravejada Cuban com Pulseira", price: 73.69, category: "Acessórios", fit: null, badge: null, image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1pDZXwE" },
  { id: 45, name: "Cinto Cravejado Strass Leopardo", price: 168.00, category: "Acessórios", fit: null, badge: null, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/2eiZAeb" },
  { id: 46, name: "Cinto Country Couro Tachas Strass", price: 149.90, category: "Acessórios", fit: null, badge: null, image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/15WshZ3" },
  { id: 48, name: "Boné Aba Reta Snapback Caveira Floral", price: 54.89, category: "Bonés", fit: null, badge: null, image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1sExdDv" },
  { id: 49, name: "Óculos Retangular UV Espelhado Streetwear", price: 64.90, category: "Acessórios", fit: null, badge: null, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1uBRVMm" },
  { id: 50, name: "Óculos de Sol Chronic Polarizado", price: 174.71, category: "Acessórios", fit: null, badge: null, image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=800&q=80", affiliateUrl: "https://meli.la/1XEMyMX" },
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
