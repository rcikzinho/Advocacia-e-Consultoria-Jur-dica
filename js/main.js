/* =========================================================
   TAÍS AMARAL GOMES — Dados e comportamento compartilhado
========================================================= */

const PROFESSIONAL = {
  name: "Taís Amaral Gomes",
  role: "Advocacia e Consultoria Jurídica",
  category: "Advogada — Advocacia Civil",
  phoneDisplay: "(33) 99931-4544",
  phoneWhats: "5533999314544",
  whatsDefaultMessage: "Olá, Dra. Taís. Encontrei seu site e gostaria de saber mais sobre o atendimento jurídico.",
  addressLine1: "Av. Frederico de Paula Cunha, 348 - A",
  addressLine2: "Ozório Machado, Santa Rita do Sapucaí - MG",
  addressLine3: "37540-000",
  city: "Santa Rita do Sapucaí - MG",
  ratingScore: "5,0",
  ratingCount: "4 avaliações no Google",
  mapsQuery: "Av. Frederico de Paula Cunha, 348 - Ozório Machado, Santa Rita do Sapucaí - MG, 37540-000",
};

function whatsappLink(customMessage) {
  const msg = encodeURIComponent(customMessage || PROFESSIONAL.whatsDefaultMessage);
  return `https://wa.me/${PROFESSIONAL.phoneWhats}?text=${msg}`;
}

function fillIcons(scope) {
  const root = scope || document;
  root.querySelectorAll("[data-icon]").forEach((el) => {
    const key = el.getAttribute("data-icon");
    if (ICONS[key]) el.innerHTML = ICONS[key];
  });
}

function fillWhatsLinks(scope) {
  const root = scope || document;
  root.querySelectorAll("[data-whats-link]").forEach((el) => {
    const customMsg = el.getAttribute("data-whats-message");
    el.href = whatsappLink(customMsg || undefined);
  });
}

/* ---------- Header ---------- */
function renderHeader() {
  const mount = document.getElementById("site-header");
  if (!mount) return;
  const links = [
    { href: "#inicio", label: "Início" },
    { href: "#sobre", label: "Sobre" },
    { href: "#atuacao", label: "Atuação" },
    { href: "#atendimento", label: "Atendimento" },
    { href: "#contato", label: "Contato" },
  ];
  const navHtml = links.map((l) => `<a href="${l.href}">${l.label}</a>`).join("");

  mount.innerHTML = `
    <header class="site-header" id="siteHeader">
      <div class="container header-inner">
        <a href="#inicio" class="brand">
          <img src="img/logo-seal.png" alt="Taís Amaral Gomes — Advocacia" class="brand-seal">
          <span class="brand-text">
            <span class="brand-name">Taís Amaral Gomes</span>
            <span class="brand-sub">Advocacia e Consultoria Jurídica</span>
          </span>
        </a>
        <nav class="nav-desktop">${navHtml}</nav>
        <div class="header-cta">
          <a class="btn btn-gold btn-sm btn-desktop-only" href="#contato">Agendar atendimento</a>
          <button class="menu-toggle" id="menuToggle" aria-label="Abrir menu" aria-expanded="false"><span></span></button>
        </div>
      </div>
    </header>
    <div class="nav-scrim" id="navScrim"></div>
    <nav class="nav-mobile" id="navMobile">
      ${navHtml}
      <a class="btn btn-gold btn-block" href="#contato">Agendar atendimento</a>
    </nav>
  `;

  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("menuToggle");
  const navMobile = document.getElementById("navMobile");
  const scrim = document.getElementById("navScrim");

  function closeMenu() {
    toggle.classList.remove("is-open");
    navMobile.classList.remove("is-open");
    scrim.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  function toggleMenu() {
    const open = navMobile.classList.toggle("is-open");
    toggle.classList.toggle("is-open", open);
    scrim.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle.addEventListener("click", toggleMenu);
  scrim.addEventListener("click", closeMenu);
  navMobile.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));

  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 30); }
  window.addEventListener("scroll", onScroll);
  onScroll();
}

/* ---------- Footer ---------- */
function renderFooter() {
  const mount = document.getElementById("site-footer");
  if (!mount) return;
  const year = new Date().getFullYear();
  mount.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <img src="img/logo-seal.png" alt="Taís Amaral Gomes — Advocacia" class="footer-seal">
            <span class="brand-name">Taís Amaral Gomes</span>
            <span class="brand-sub">Advocacia e Consultoria Jurídica</span>
            <p>Atendimento jurídico personalizado, com responsabilidade e atenção a cada caso, em Santa Rita do Sapucaí - MG.</p>
          </div>
          <div class="footer-links">
            <h4>Navegação</h4>
            <ul>
              <li><a href="#inicio">Início</a></li>
              <li><a href="#sobre">Sobre</a></li>
              <li><a href="#atuacao">Atuação</a></li>
              <li><a href="#atendimento">Atendimento</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </div>
          <div class="footer-contact">
            <h4>Contato</h4>
            <ul>
              <li>${PROFESSIONAL.phoneDisplay}</li>
              <li>${PROFESSIONAL.addressLine1}<br>${PROFESSIONAL.addressLine2}<br>${PROFESSIONAL.addressLine3}</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${year} Taís Amaral Gomes — Advocacia e Consultoria Jurídica. Todos os direitos reservados.</span>
          <span>OAB: a informar</span>
        </div>
      </div>
    </footer>
  `;
}

function renderWhatsFloat() {
  const mount = document.getElementById("whats-float");
  if (!mount) return;
  mount.innerHTML = `<a class="whats-float" href="${whatsappLink()}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">${ICONS.whats}</a>`;
}

function bindDemoForm(formId, successId) {
  const form = document.getElementById(formId);
  const success = document.getElementById(successId);
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (success) {
      success.classList.add("is-visible");
      success.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    form.reset();
  });
}

function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || !els.length) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => observer.observe(el));
}
