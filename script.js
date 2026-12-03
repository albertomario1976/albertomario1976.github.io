
// ==========================================
// PORTFÓLIO - ALBERTO MARIO
// JavaScript puro - sem bibliotecas externas
// ==========================================

// 1. Menu responsivo para celulares

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {

  menuButton.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("is-open");

    menuButton.setAttribute("aria-expanded", String(isOpen));

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu" : "Abrir menu"
    );

  });

  // Fecha o menu ao clicar em um link

  navigation.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      navigation.classList.remove("is-open");

      menuButton.setAttribute("aria-expanded", "false");

      menuButton.setAttribute("aria-label", "Abrir menu");

    });

  });

  // Fecha o menu ao pressionar ESC

  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

      navigation.classList.remove("is-open");

      menuButton.setAttribute("aria-expanded", "false");

      menuButton.setAttribute("aria-label", "Abrir menu");

    }

  });

}

// 2. Atualiza automaticamente o ano do rodapé

const yearElement = document.querySelector("#current-year");

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}
