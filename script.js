// SHIPSEN — navigation et formulaires WhatsApp
const NUMERO_WHATSAPP = "221784449783";

function ouvrirWhatsApp(message) {
  const url = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank", "noopener,noreferrer");
}

// Menu mobile accessible
const boutonMenu = document.querySelector(".menu-toggle");
const navigation = document.getElementById("main-nav");

if (boutonMenu && navigation) {
  boutonMenu.addEventListener("click", () => {
    const ouvert = boutonMenu.getAttribute("aria-expanded") === "true";
    boutonMenu.setAttribute("aria-expanded", String(!ouvert));
    boutonMenu.setAttribute("aria-label", ouvert ? "Ouvrir le menu" : "Fermer le menu");
    navigation.classList.toggle("is-open", !ouvert);
    document.body.classList.toggle("menu-open", !ouvert);
  });

  navigation.querySelectorAll("a").forEach((lien) => {
    lien.addEventListener("click", () => {
      boutonMenu.setAttribute("aria-expanded", "false");
      boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
      navigation.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
      boutonMenu.setAttribute("aria-expanded", "false");
      boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
      navigation.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    }
  });
}

// Demande de devis
const formulaireDevis = document.getElementById("devisForm");

if (formulaireDevis) {
  formulaireDevis.addEventListener("submit", (event) => {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const telephone = document.getElementById("telephone").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const lienProduit = document.getElementById("lienProduit").value.trim();
    const details = document.getElementById("details").value.trim();

    const message = [
      "NOUVELLE DEMANDE DE DEVIS — SHIPSEN",
      "",
      "Nom : " + nom,
      "Téléphone : " + telephone,
      "E-mail : " + (email || "Non renseigné"),
      "Service : " + service,
      "Lien du produit : " + (lienProduit || "Non fourni"),
      "Détails : " + details
    ].join("\n");

    ouvrirWhatsApp(message);
  });
}

// Demande de mise à jour du suivi
const formulaireSuivi = document.getElementById("suiviForm");

if (formulaireSuivi) {
  formulaireSuivi.addEventListener("submit", (event) => {
    event.preventDefault();

    const champReference = document.getElementById("reference");
    const reference = champReference.value.trim();

    if (!reference) {
      champReference.focus();
      return;
    }

    ouvrirWhatsApp(
      "Bonjour SHIPSEN, je souhaite une mise à jour concernant mon colis.\n" +
      "Référence de mon dossier : " + reference
    );
  });
}

// Année dynamique dans le pied de page
const annee = document.getElementById("currentYear");
if (annee) annee.textContent = new Date().getFullYear();


// Fermeture du menu mobile avec la touche Échap
if (boutonMenu && navigation) {
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && boutonMenu.getAttribute("aria-expanded") === "true") {
      boutonMenu.setAttribute("aria-expanded", "false");
      boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
      navigation.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      boutonMenu.focus();
    }
  });
}
