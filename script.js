// SHIPSEN - Fonctions des formulaires
const NUMERO_WHATSAPP = "221784449783";

function ouvrirWhatsApp(message) {
  const url =
    "https://wa.me/" +
    NUMERO_WHATSAPP +
    "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank", "noopener,noreferrer");
}

// FORMULAIRE DE DEMANDE DE DEVIS
const formulaireDevis = document.getElementById("devisForm");

if (formulaireDevis) {
  formulaireDevis.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const telephone = document.getElementById("telephone").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const lienProduit = document.getElementById("lienProduit").value.trim();
    const details = document.getElementById("details").value.trim();

    const message =
      "NOUVELLE DEMANDE DE DEVIS - SHIPSEN\n\n" +
      "Nom : " + nom + "\n" +
      "Téléphone : " + telephone + "\n" +
      "E-mail : " + (email || "Non renseigné") + "\n" +
      "Service : " + service + "\n" +
      "Lien du produit : " + (lienProduit || "Non fourni") + "\n" +
      "Détails : " + details;

    ouvrirWhatsApp(message);
  });
}

// FORMULAIRE DE DEMANDE DE SUIVI
const formulaireSuivi = document.getElementById("suiviForm");

if (formulaireSuivi) {
  formulaireSuivi.addEventListener("submit", function (event) {
    event.preventDefault();

    const champReference = document.getElementById("reference");
    const reference = champReference.value.trim();

    if (!reference) {
      champReference.focus();
      return;
    }

    const message =
      "Bonjour SHIPSEN, je souhaite connaître le statut de mon colis.\n" +
      "Ma référence est : " + reference;

    ouvrirWhatsApp(message);
  });
}
