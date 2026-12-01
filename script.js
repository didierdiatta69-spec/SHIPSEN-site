
const NUMERO_WHATSAPP = "221784449783";

// FORMULAIRE DE DEVIS
const formulaire = document.getElementById("devisForm");

if (formulaire) {
  formulaire.addEventListener("submit", function(event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const telephone = document.getElementById("telephone").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const lien = document.getElementById("lienProduit").value.trim();
    const details = document.getElementById("details").value.trim();

    const message =
      "NOUVELLE DEMANDE DE DEVIS - SHIPSEN\n\n" +
      "Nom : " + nom + "\n" +
      "Téléphone : " + telephone + "\n" +
      "Email : " + (email || "Non renseigné") + "\n" +
      "Service : " + service + "\n" +
      "Lien produit : " + (lien || "Non fourni") + "\n" +
      "Détails : " + details;

    const url = "https://wa.me/" + NUMERO_WHATSAPP +
      "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
  });
}

// FORMULAIRE DE SUIVI
const suiviForm = document.getElementById("suiviForm");

if (suiviForm) {
  suiviForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const reference = document.getElementById("reference").value.trim();

    const message =
      "Bonjour SHIPSEN, je souhaite connaître le statut de mon colis. Ma référence est : " +
      reference;

    const url = "https://wa.me/" + NUMERO_WHATSAPP +
      "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
  });
}

// ESPACE CLIENT - SUIVI
const clientTrackingForm = document.getElementById("clientTrackingForm");

if (clientTrackingForm) {
  clientTrackingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const reference = document.getElementById("clientReference")
      .value.trim().toUpperCase();

    const result = document.getElementById("clientTrackingResult");

    result.hidden = false;
    result.textContent = "";

    const titre = document.createElement("strong");
    titre.textContent = "Référence : " + reference;

    const paragraphe = document.createElement("p");
    paragraphe.textContent =
      "Votre demande de suivi doit être vérifiée par notre équipe.";

    const information = document.createElement("p");
    information.textContent =
      "Contactez SHIPSEN pour obtenir les informations actualisées de votre colis.";

    const lien = document.createElement("a");
    lien.href = "https://wa.me/" + NUMERO_WHATSAPP +
      "?text=" + encodeURIComponent(
        "Bonjour SHIPSEN, je souhaite suivre mon colis. Référence : " + reference
      );
    lien.target = "_blank";
    lien.rel = "noopener";
    lien.textContent = "Demander mon suivi sur WhatsApp";

    result.append(titre, paragraphe, information, lien);
  });
}
