// Quote cart for Reyna Aluminum: localStorage-backed, renders drawer & grid.
(function () {
  const WHATSAPP_NUMBER = "5210000000000";
  const STORAGE_KEY = "reyna_quote_cart_v1";
  const MXN = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });

  const state = {
    filter: "all",
    query: "",
    cart: loadCart()
  };

  function loadCart() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
  }
  function saveCart() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  }
  function cartCount() {
    return Object.values(state.cart).reduce((s, n) => s + n, 0);
  }
  function cartTotal() {
    return Object.entries(state.cart).reduce((sum, [id, qty]) => {
      const p = window.PRODUCTS.find(x => x.id === id);
      return p ? sum + p.price * qty : sum;
    }, 0);
  }

  function renderGrid() {
    const grid = document.getElementById("productGrid");
    if (!grid) return;
    const q = state.query.trim().toLowerCase();
    const list = window.PRODUCTS.filter(p => {
      const matchCat = state.filter === "all" || p.category === state.filter;
      const matchQ = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    if (list.length === 0) {
      grid.innerHTML = '<div class="empty-state">No encontramos productos con esos filtros. Intenta con otra palabra.</div>';
      return;
    }

    grid.innerHTML = list.map(p => `
      <article class="product-card" id="card-${p.id}">
        <div class="product-thumb">
          ${window.PRODUCT_ICONS[p.icon] || ""}
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        </div>
        <div class="product-body">
          <h3>${p.name}</h3>
          <p class="desc">${p.description}</p>
          <div class="product-meta">
            <div class="product-price">${MXN.format(p.price)} <small>/ ${p.unit}</small></div>
            <button class="btn btn-primary btn-sm" data-add="${p.id}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Agregar
            </button>
          </div>
        </div>
      </article>
    `).join("");
  }

  function renderCart() {
    const body = document.getElementById("cartBody");
    const totalEl = document.getElementById("cartTotal");
    const countEl = document.getElementById("cartCount");
    if (!body) return;

    const entries = Object.entries(state.cart);
    if (entries.length === 0) {
      body.innerHTML = '<p style="text-align:center;color:var(--color-muted);margin-top:2rem;">Aún no has agregado productos.</p>';
    } else {
      body.innerHTML = entries.map(([id, qty]) => {
        const p = window.PRODUCTS.find(x => x.id === id);
        if (!p) return "";
        return `
          <div class="cart-item">
            <div class="thumb">${window.PRODUCT_ICONS[p.icon] || ""}</div>
            <div class="info">
              <strong>${p.name}</strong>
              <small>${MXN.format(p.price)} / ${p.unit}</small>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:.4rem;">
              <div class="qty">
                <button data-qty="-" data-id="${id}" aria-label="Restar">−</button>
                <span>${qty}</span>
                <button data-qty="+" data-id="${id}" aria-label="Sumar">+</button>
              </div>
              <button data-remove="${id}" style="background:none;border:none;color:var(--color-muted);font-size:.8rem;cursor:pointer;">Quitar</button>
            </div>
          </div>
        `;
      }).join("");
    }

    totalEl.textContent = MXN.format(cartTotal());
    countEl.textContent = cartCount();
    countEl.style.display = cartCount() === 0 ? "none" : "inline-block";
  }

  function openDrawer(open) {
    document.getElementById("cartDrawer").classList.toggle("open", open);
    document.getElementById("drawerBackdrop").classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  function buildWhatsAppMessage() {
    const lines = ["*Solicitud de cotización — Reyna Aluminum*", ""];
    Object.entries(state.cart).forEach(([id, qty]) => {
      const p = window.PRODUCTS.find(x => x.id === id);
      if (!p) return;
      lines.push(`• ${qty} × ${p.name} (${MXN.format(p.price)}/${p.unit})`);
    });
    lines.push("", `*Total estimado:* ${MXN.format(cartTotal())}`);
    lines.push("", "Por favor contáctenme para confirmar medidas y acabados.");
    return encodeURIComponent(lines.join("\n"));
  }

  // ----- Event bindings -----
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add]");
    const qtyBtn = e.target.closest("[data-qty]");
    const rmBtn  = e.target.closest("[data-remove]");
    const chip   = e.target.closest("#filters .chip");

    if (addBtn) {
      const id = addBtn.dataset.add;
      state.cart[id] = (state.cart[id] || 0) + 1;
      saveCart(); renderCart(); flashFab();
    }
    if (qtyBtn) {
      const id = qtyBtn.dataset.id;
      const delta = qtyBtn.dataset.qty === "+" ? 1 : -1;
      state.cart[id] = (state.cart[id] || 0) + delta;
      if (state.cart[id] <= 0) delete state.cart[id];
      saveCart(); renderCart();
    }
    if (rmBtn) {
      delete state.cart[rmBtn.dataset.remove];
      saveCart(); renderCart();
    }
    if (chip) {
      document.querySelectorAll("#filters .chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      state.filter = chip.dataset.filter;
      renderGrid();
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.id === "searchInput") {
      state.query = e.target.value;
      renderGrid();
    }
  });

  function flashFab() {
    const fab = document.getElementById("cartFab");
    if (!fab) return;
    fab.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.08)" }, { transform: "scale(1)" }],
      { duration: 250 }
    );
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderGrid();
    renderCart();

    document.getElementById("cartFab")?.addEventListener("click", () => openDrawer(true));
    document.getElementById("drawerClose")?.addEventListener("click", () => openDrawer(false));
    document.getElementById("drawerBackdrop")?.addEventListener("click", () => openDrawer(false));
    document.getElementById("cartClear")?.addEventListener("click", () => {
      if (cartCount() === 0) return;
      if (confirm("¿Vaciar tu lista de cotización?")) {
        state.cart = {};
        saveCart(); renderCart();
      }
    });
    document.getElementById("sendWhatsapp")?.addEventListener("click", (e) => {
      e.preventDefault();
      if (cartCount() === 0) { alert("Agrega productos antes de enviar."); return; }
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsAppMessage()}`, "_blank");
    });

    // Scroll to category if hash present
    if (location.hash) {
      const cat = location.hash.replace("#", "");
      const chip = document.querySelector(`#filters .chip[data-filter="${cat}"]`);
      if (chip) chip.click();
    }
  });
})();
