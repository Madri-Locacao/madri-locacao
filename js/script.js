/* ============================================================
   MADRI LOCAÇÃO — script principal
   ============================================================ */

// ------------------------------------------------------------
// CONFIGURAÇÃO DO WHATSAPP
// Troque o número abaixo pelo WhatsApp real da Madri Locação.
// Formato: 55 (Brasil) + 14 (DDD de Ourinhos) + número.
// Exemplo: "5514999998888" (sem espaços, parênteses ou traços).
// ------------------------------------------------------------
const WHATSAPP_NUMBER = "5514999999999";

// Mensagem que já aparece escrita na conversa.
const WHATSAPP_MESSAGE =
  "Olá! Gostaria de um orçamento de mesas e cadeiras para um evento em Ourinhos.";

// Perfil do Instagram usado na faixa "Conheça nosso trabalho".
// Troque pelo perfil real da Madri Locação.
const INSTAGRAM_URL = "https://www.instagram.com/madri_locacao";

document.querySelectorAll(".js-instagram").forEach(function (link) {
  link.href = INSTAGRAM_URL;
});

// Aplica o número e a mensagem em todos os botões do site.
document.querySelectorAll(".js-whatsapp").forEach(function (link) {
  const url =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(WHATSAPP_MESSAGE);

  link.href = url;
  link.target = "_blank";
  link.rel = "noopener";
});

// ------------------------------------------------------------
// CABEÇALHO: muda levemente quando a página é rolada.
// ------------------------------------------------------------
const header = document.querySelector(".site-header");

function updateHeader() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
