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
    const lienProduit = valeur("lienProduit");
    const details = valeur("details");

    const message = [
      "Bonjour SHIPSEN, je souhaite faire une demande de devis.",
      "",
      "NOM : " + nom,
      "TÉLÉPHONE : " + telephone,
      "E-MAIL : " + (email || "Non renseigné"),
      "SERVICE : " + service,
      "LIEN DU PRODUIT : " + (lienProduit || "Non fourni"),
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
    if (!reference) return;

    ouvrirWhatsApp(
      "Bonjour SHIPSEN, je souhaite une mise à jour concernant mon dossier.\n" +
      "Référence : " + reference
    );
  });
}

const annee = document.getElementById("currentYear");
if (annee) annee.textContent = new Date().getFullYear();


// Carrousels SHIPSEN : navigation par flèches, balayage tactile natif.
document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector("[data-track]");
  const prev = carousel.querySelector(".carousel-prev");
  const next = carousel.querySelector(".carousel-next");
  if (!track) return;

  const distance = () => Math.max(240, Math.round(track.clientWidth * 0.82));
  if (prev) prev.addEventListener("click", () => track.scrollBy({ left: -distance(), behavior: "smooth" }));
  if (next) next.addEventListener("click", () => track.scrollBy({ left: distance(), behavior: "smooth" }));

  const updateArrows = () => {
    const max = track.scrollWidth - track.clientWidth;
    if (prev) prev.disabled = track.scrollLeft <= 3;
    if (next) next.disabled = track.scrollLeft >= max - 3;
  };
  track.addEventListener("scroll", updateArrows, { passive: true });
  window.addEventListener("resize", updateArrows);
  updateArrows();
});
