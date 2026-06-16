// ─── MENU MOBILE ───
const btnMobile = document.getElementById("btn-mobile");

function toggleMenu(event) {
  if (event.type === "touchstart") event.preventDefault();

  const navbar = document.querySelector(".navbar");
  navbar.classList.toggle("active");

  const active = navbar.classList.contains("active");
  document.body.style.overflow = active ? "hidden" : "";
  event.currentTarget.setAttribute("aria-expanded", active);
  event.currentTarget.setAttribute(
    "aria-label",
    active ? "Fechar menu" : "Abrir menu",
  );
}

if (btnMobile) {
  btnMobile.addEventListener("click", toggleMenu);
  btnMobile.addEventListener("touchstart", toggleMenu);
}

// Fechar ao clicar nos links
const menuLinks = document.querySelectorAll(".nav-links a");
menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const navbar = document.querySelector(".navbar");
    navbar.classList.remove("active");
    document.body.style.overflow = "";
    if (btnMobile) {
      btnMobile.setAttribute("aria-expanded", false);
      btnMobile.setAttribute("aria-label", "Abrir menu");
    }
  });
});

// Fechar ao clicar fora
document.addEventListener("click", (event) => {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;
  const clickDentro = navbar.contains(event.target);

  if (!clickDentro && navbar.classList.contains("active")) {
    navbar.classList.remove("active");
    document.body.style.overflow = "";
    if (btnMobile) {
      btnMobile.setAttribute("aria-expanded", false);
      btnMobile.setAttribute("aria-label", "Abrir menu");
    }
  }
});

// ─── PRÉ-SELECIONAR SERVIÇO VIA URL ───
const params = new URLSearchParams(window.location.search);
const servico = params.get("servico");
if (servico) {
  const select = document.getElementById("servico");
  if (select) {
    select.value = servico;
  }
}

// ─── FAQ ───
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  item.querySelector(".faq-pergunta").addEventListener("click", () => {
    const aberto = item.classList.contains("aberto");
    faqItems.forEach((i) => i.classList.remove("aberto"));
    if (!aberto) item.classList.add("aberto");
  });
});

// ─── CONTADOR WHATSAPP ───
const whatsLinks = document.querySelectorAll('a[href*="wa.me"]');

whatsLinks.forEach(link => {
    link.addEventListener('click', () => {
        const contagem = parseInt(localStorage.getItem('whats_cliques') || '0');
        localStorage.setItem('whats_cliques', contagem + 1);
    });
});