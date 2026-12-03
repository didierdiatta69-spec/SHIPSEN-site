// SHIPSEN — navigation accessible et formulaires WhatsApp
"use strict";

const NUMERO_WHATSAPP = "221784449783";

function ouvrirWhatsApp(message) {
  const url = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank", "noopener,noreferrer");
}

const boutonMenu = document.querySelector(".menu-toggle");
const navigation = document.getElementById("main-nav");

function fermerMenu() {
  if (!boutonMenu || !navigation) return;
  boutonMenu.setAttribute("aria-expanded", "false");
  boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
  navigation.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

if (boutonMenu && navigation) {
  boutonMenu.addEventListener("click", () => {
    const ouvrir = boutonMenu.getAttribute("aria-expanded") !== "true";
    boutonMenu.setAttribute("aria-expanded", String(ouvrir));
    boutonMenu.setAttribute("aria-label", ouvrir ? "Fermer le menu" : "Ouvrir le menu");
    navigation.classList.toggle("is-open", ouvrir);
    document.body.classList.toggle("menu-open", ouvrir);
  });

  navigation.querySelectorAll("a").forEach((lien) => {
    lien.addEventListener("click", fermerMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && boutonMenu.getAttribute("aria-expanded") === "true") {
      fermerMenu();
      boutonMenu.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) fermerMenu();
  });
}

const formulaireDevis = document.getElementById("devisForm");

if (formulaireDevis) {
  formulaireDevis.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!formulaireDevis.reportValidity()) return;

    const valeur = (id) => document.getElementById(id).value.trim();
    const nom = valeur("nom");
    const telephone = valeur("telephone");
    const email = valeur("email");
    const service = valeur("service");
    const categorie = valeur("categorie");
    const quantite = valeur("quantite");
    const lienProduit = valeur("lienProduit");
    const ville = valeur("ville");
    const details = valeur("details");

    const message = [
      "Bonjour SHIPSEN, je souhaite faire une demande de devis.",
      "",
      "NOM : " + nom,
      "TÉLÉPHONE : " + telephone,
      "E-MAIL : " + (email || "Non renseigné"),
      "SERVICE : " + service,
      "TYPE DE PRODUIT : " + (categorie || "Non précisé"),
      "QUANTITÉ : " + (quantite || "Non précisée"),
      "LIEN DU PRODUIT : " + (lienProduit || "Non fourni"),
      "VILLE DE RÉCEPTION : " + ville,
      "MON BESOIN : " + details,
      "",
      "Merci de m'indiquer les modalités et les coûts avant validation."
    ].join("\n");

    ouvrirWhatsApp(message);
  });
}

const formulaireSuivi = document.getElementById("suiviForm");

if (formulaireSuivi) {
  formulaireSuivi.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!formulaireSuivi.reportValidity()) return;

    const reference = document.getElementById("reference").value.trim();
    const nom = document.getElementById("suiviNom").value.trim();
    const telephone = document.getElementById("suiviTelephone").value.trim();
    const details = document.getElementById("suiviDetails").value.trim();
    if (!reference || !nom || !telephone) return;

    ouvrirWhatsApp([
      "Bonjour SHIPSEN, je souhaite une mise à jour concernant mon dossier.",
      "",
      "RÉFÉRENCE : " + reference,
      "NOM : " + nom,
      "TÉLÉPHONE : " + telephone,
      "PRÉCISION : " + (details || "Aucune")
    ].join("\n"));
  });
}

const annee = document.getElementById("currentYear");
if (annee) annee.textContent = new Date().getFullYear();


// Carrousels SHIPSEN : flèches, balayage tactile, pagination et compteur accessibles.
document.querySelectorAll("[data-carousel]").forEach((carousel, carouselIndex) => {
  const track = carousel.querySelector("[data-track]");
  const prev = carousel.querySelector(".carousel-prev");
  const next = carousel.querySelector(".carousel-next");
  if (!track) return;

  const cards = Array.from(track.children);
  if (!cards.length) return;

  const controls = document.createElement("div");
  controls.className = "carousel-controls";
  controls.setAttribute("aria-label", "Navigation du carrousel");

  const pagination = document.createElement("div");
  pagination.className = "carousel-pagination";
  pagination.setAttribute("role", "group");
  pagination.setAttribute("aria-label", "Choisir une carte");

  const counter = document.createElement("span");
  counter.className = "carousel-counter";
  counter.setAttribute("aria-live", "polite");
  counter.setAttribute("aria-atomic", "true");

  const dots = cards.map((card, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", "Afficher l’élément " + (index + 1) + " sur " + cards.length);
    dot.addEventListener("click", () => {
      const firstLeft = cards[0].offsetLeft;
      track.scrollTo({ left: card.offsetLeft - firstLeft, behavior: "smooth" });
    });
    pagination.appendChild(dot);
    return dot;
  });

  controls.append(pagination, counter);
  carousel.insertAdjacentElement("afterend", controls);

  const distance = () => Math.max(240, Math.round(track.clientWidth * 0.82));
  if (prev) prev.addEventListener("click", () => track.scrollBy({ left: -distance(), behavior: "smooth" }));
  if (next) next.addEventListener("click", () => track.scrollBy({ left: distance(), behavior: "smooth" }));

  let activeIndex = 0;
  let ticking = false;

  const update = () => {
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    if (prev) prev.disabled = track.scrollLeft <= 3;
    if (next) next.disabled = track.scrollLeft >= max - 3;

    const firstLeft = cards[0].offsetLeft;
    let nearest = 0;
    let smallestDistance = Infinity;
    cards.forEach((card, index) => {
      const delta = Math.abs((card.offsetLeft - firstLeft) - track.scrollLeft);
      if (delta < smallestDistance) {
        smallestDistance = delta;
        nearest = index;
      }
    });

    if (nearest !== activeIndex || !counter.textContent) {
      activeIndex = nearest;
      counter.textContent = String(activeIndex + 1).padStart(2, "0") + " / " + String(cards.length).padStart(2, "0");
      dots.forEach((dot, index) => {
        if (index === activeIndex) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    }
    ticking = false;
  };

  track.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener("resize", update);
  update();

  // Défilement automatique uniquement pour le carrousel des services.
  if (carousel.closest("#services") && cards.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let autoTimer = null;
    let resumeTimer = null;
    let isVisible = true;

    const stopAuto = () => {
      if (autoTimer) window.clearInterval(autoTimer);
      autoTimer = null;
    };

    const startAuto = () => {
      stopAuto();
      if (!isVisible || document.hidden) return;
      autoTimer = window.setInterval(() => {
        const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
        if (atEnd) {
          track.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          const nextIndex = (activeIndex + 1) % cards.length;
          const firstLeft = cards[0].offsetLeft;
          track.scrollTo({
            left: cards[nextIndex].offsetLeft - firstLeft,
            behavior: "smooth"
          });
        }
      }, 4000);
    };

    const pauseForUser = () => {
      stopAuto();
      if (resumeTimer) window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(startAuto, 7000);
    };

    carousel.addEventListener("mouseenter", stopAuto);
    carousel.addEventListener("mouseleave", startAuto);
    carousel.addEventListener("focusin", stopAuto);
    carousel.addEventListener("focusout", startAuto);
    track.addEventListener("touchstart", pauseForUser, { passive: true });
    track.addEventListener("pointerdown", pauseForUser);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopAuto();
      else startAuto();
    });

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible) startAuto();
        else stopAuto();
      }, { threshold: 0.25 });
      observer.observe(carousel);
    } else {
      startAuto();
    }
  }
});


// Navigation : indique clairement la page consultée.
(() => {
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a[href]").forEach((link) => {
    const target = link.getAttribute("href").split("#")[0].replace("./", "");
    if (target === current) link.setAttribute("aria-current", "page");
  });
})();
