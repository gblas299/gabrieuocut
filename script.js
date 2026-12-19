(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal sections as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Mobile navigation.
  const menuButton = document.querySelector(".mobile-menu-button");
  const mobileNav = document.querySelector(".mobile-nav");
  const closeMenu = () => {
    if (!menuButton || !mobileNav) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
    mobileNav.classList.remove("open");
  };
  if (menuButton && mobileNav) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
      mobileNav.classList.toggle("open", !isOpen);
    });
    mobileNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", (event) => {
      if (!mobileNav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  // Interactive explanation of the three clip-finding modes.
  const modeContent = {
    precise: {
      pill: "MAIS PRECISO",
      title: "Analisando fala e contexto",
      time: "ANÁLISE COMPLETA",
      insightTitle: "Cortes guiados pela transcrição",
      insightText: "O programa ouve o vídeo inteiro para localizar os trechos com mais potencial. É a opção mais precisa e também a mais lenta.",
      bottom: "PRECISÃO PRIMEIRO",
      className: ""
    },
    fast: {
      pill: "MAIS ÁGIL",
      title: "Localizando os momentos de fala",
      time: "ANÁLISE RÁPIDA",
      insightTitle: "Encontre os cortes mais rápido",
      insightText: "Um modelo de voz menor é usado para encontrar os trechos. A legenda final de cada corte é refeita com o modelo padrão.",
      bottom: "VELOCIDADE PRIMEIRO",
      className: "fast-mode"
    },
    audio: {
      pill: "BUSCA PELO ÁUDIO",
      title: "Detectando picos de intensidade",
      time: "SEM TRANSCRIÇÃO",
      insightTitle: "Encontre momentos sem transcrever",
      insightText: "A busca usa a intensidade do áudio, sem transcrever o vídeo. Depois, legenda, capa e título podem ser gerados apenas para os cortes que você escolher.",
      bottom: "SEM TRANSCRIÇÃO INICIAL",
      className: "audio-mode"
    }
  };

  const modeTabs = document.querySelectorAll(".mode-tab");
  const modePill = document.getElementById("mode-pill");
  const modeTitle = document.getElementById("mode-screen-title");
  const modeTime = document.getElementById("mode-time");
  const modeInsightTitle = document.getElementById("mode-insight-title");
  const modeInsightText = document.getElementById("mode-insight-text");
  const modeBottom = document.getElementById("mode-bottom-label");
  const modeWave = document.getElementById("mode-wave");

  modeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selected = tab.dataset.mode;
      const copy = modeContent[selected];
      if (!copy) return;

      modeTabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });

      modePill.textContent = copy.pill;
      modeTitle.textContent = copy.title;
      modeTime.textContent = copy.time;
      modeInsightTitle.textContent = copy.insightTitle;
      modeInsightText.textContent = copy.insightText;
      modeBottom.textContent = copy.bottom;
      modeWave.classList.remove("fast-mode", "audio-mode");
      if (copy.className) modeWave.classList.add(copy.className);
    });
  });

  // Captioned / clean preview toggle.
  const outputButtons = document.querySelectorAll(".output-toggle-button");
  const outputSubtitle = document.getElementById("output-subtitle");
  outputButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const captioned = button.dataset.output === "captioned";
      outputButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      outputSubtitle.classList.toggle("hidden", !captioned);
      outputSubtitle.setAttribute("aria-hidden", String(!captioned));
    });
  });

  // Keep the copyright year current.
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Open one FAQ answer at a time for a tidier reading flow.
  const faqItems = document.querySelectorAll(".faq-list details");
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  // Move a soft spotlight with the mouse over feature and workflow cards.
  const hoverCards = document.querySelectorAll(".feature-card, .step-card");
  hoverCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--spot-x", x + "%");
      card.style.setProperty("--spot-y", y + "%");
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--spot-x", "50%");
      card.style.setProperty("--spot-y", "50%");
    });
  });
})();