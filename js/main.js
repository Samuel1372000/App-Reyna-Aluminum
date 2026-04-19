// Shared UI behavior: nav toggle, gallery lightbox, contact form, year.
(function () {
  const WHATSAPP_NUMBER = "5210000000000";

  document.addEventListener("DOMContentLoaded", () => {
    // Current year
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();

    // Mobile nav toggle
    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");
    if (toggle && links) {
      toggle.addEventListener("click", () => links.classList.toggle("open"));
      links.addEventListener("click", (e) => {
        if (e.target.tagName === "A") links.classList.remove("open");
      });
    }

    initGallery();
    initContactForm();
  });

  // -------- Gallery --------
  function initGallery() {
    const grid = document.getElementById("galleryGrid");
    const lightbox = document.getElementById("lightbox");
    const body = document.getElementById("lightboxBody");
    const caption = document.getElementById("lightboxCaption");
    const close = document.getElementById("lightboxClose");
    const filters = document.getElementById("galleryFilters");
    if (!grid || !lightbox) return;

    grid.addEventListener("click", (e) => {
      const item = e.target.closest(".gallery-item");
      if (!item) return;
      body.innerHTML = item.querySelector("svg").outerHTML;
      caption.textContent = item.dataset.title || "";
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    });

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    };
    close.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
    });

    if (filters) {
      filters.addEventListener("click", (e) => {
        const chip = e.target.closest(".chip");
        if (!chip) return;
        filters.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        const f = chip.dataset.filter;
        grid.querySelectorAll(".gallery-item").forEach(it => {
          it.style.display = (f === "all" || it.dataset.cat === f) ? "" : "none";
        });
      });
    }
  }

  // -------- Contact form --------
  function initContactForm() {
    const form = document.getElementById("quoteForm");
    if (!form) return;

    const success = document.getElementById("formSuccess");
    const waBtn = document.getElementById("sendWhatsappForm");

    const validate = () => {
      let ok = true;
      form.querySelectorAll("[required]").forEach(field => {
        const wrapper = field.closest(".field");
        const valid = field.checkValidity() && field.value.trim().length > 0;
        if (field.type === "email") {
          const rx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!rx.test(field.value.trim())) { wrapper.classList.add("invalid"); ok = false; return; }
        }
        if (field.type === "tel") {
          const digits = field.value.replace(/\D/g, "");
          if (digits.length < 8) { wrapper.classList.add("invalid"); ok = false; return; }
        }
        if (!valid) { wrapper.classList.add("invalid"); ok = false; }
        else wrapper.classList.remove("invalid");
      });
      return ok;
    };

    form.addEventListener("input", (e) => {
      const wrapper = e.target.closest(".field");
      if (wrapper) wrapper.classList.remove("invalid");
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate()) return;
      // Since this is a static site we only show success; integrate a backend or Formspree if needed.
      success.classList.add("show");
      form.reset();
      setTimeout(() => success.classList.remove("show"), 6000);
    });

    waBtn?.addEventListener("click", () => {
      if (!validate()) return;
      const data = Object.fromEntries(new FormData(form).entries());
      const text = [
        `*Cotización — Reyna Aluminum*`,
        ``,
        `*Nombre:* ${data.name}`,
        `*Teléfono:* ${data.phone}`,
        `*Correo:* ${data.email}`,
        `*Tipo:* ${data.type}`,
        data.city ? `*Ciudad:* ${data.city}` : null,
        ``,
        `*Proyecto:*`,
        data.message
      ].filter(Boolean).join("\n");
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
    });
  }
})();
