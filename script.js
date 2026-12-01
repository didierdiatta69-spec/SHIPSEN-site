const formulaire = document.getElementById("devisForm");

formulaire.addEventListener("submit", function(event) {
  event.preventDefault();

  const nom = document.getElementById("nom").value;
  const telephone = document.getElementById("telephone").value;
  const email = document.getElementById("email").value;
  const service = document.getElementById("service").value;
  const lien = document.getElementById("lienProduit").value;
  const details = document.getElementById("details").value;

  const message =
    "NOUVELLE DEMANDE DE DEVIS - SHIPSEN\n\n" +
    "Nom : " + nom + "\n" +
    "Téléphone : " + telephone + "\n" +
    "Email : " + email + "\n" +
    "Service : " + service + "\n" +
    "Lien produit : " + (lien || "Non fourni") + "\n" +
    "Détails : " + details;

  const url =
    "https://wa.me/221779812067?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank");
});

formulaire.addEventListener("submit", function(event) {
  event.preventDefault();

  const nom = document.getElementById("nom").value;
  const telephone = document.getElementById("telephone").value;
  const email = document.getElementById("email").value;
  const service = document.getElementById("service").value;
  const details = document.getElementById("details").value;

  const message =
    "Bonjour SHIPSEN ! Je souhaite demander un devis.%0A%0A" +
    "Nom : " + encodeURIComponent(nom) + "%0A" +
    "Téléphone : " + encodeURIComponent(telephone) + "%0A" +
    "Email : " + encodeURIComponent(email || "Non renseigné") + "%0A" +
    "Service : " + encodeURIComponent(service) + "%0A" +
    "Détails : " + encodeURIComponent(details);

  const lien = "https://wa.me/221779812067?text=" + message;

  window.open(lien, "_blank");
});

const suiviForm = document.getElementById("suiviForm");

suiviForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const reference = document.getElementById("reference").value.trim();

  const message = "Bonjour SHIPSEN, je souhaite connaître le statut de mon colis. Ma référence est : " + reference;

  const lien = "https://wa.me/221779812067?text=" +
    encodeURIComponent(message);

  window.open(lien, "_blank");
});

const clientTrackingForm = document.getElementById("clientTrackingForm");

if (clientTrackingForm) {
  clientTrackingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const reference = document
      .getElementById("clientReference")
      .value.trim()
      .toUpperCase();

    const result = document.getElementById("clientTrackingResult");

    result.hidden = false;
    result.innerHTML = `
      <strong>Référence : ${reference}</strong>
      <p>Votre demande de suivi doit être vérifiée par notre équipe.</p>
      <p>Contactez SHIPSEN pour obtenir les informations actualisées de votre colis.</p>
      <a href="https://wa.me/221779812067?text=${encodeURIComponent("Bonjour SHIPSEN, je souhaite suivre mon colis. Référence : " + reference)}"
         target="_blank" rel="noopener">
        Demander mon suivi sur WhatsApp
      </a>
    `;
  });
}
