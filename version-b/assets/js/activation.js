// Préparation de l'activation. Ne jamais créer un compte avant la validation serveur de l'invitation.
const form = document.getElementById("activation-form");
const status = document.getElementById("activation-status");
const submit = document.getElementById("activation-submit");
const email = document.getElementById("activation-email");
const password = document.getElementById("activation-password");
const confirmPassword = document.getElementById("activation-confirm");
const invite = document.getElementById("activation-invite");
const codeFromLink = new URLSearchParams(location.search).get("invitation");
if (codeFromLink && /^[0-9a-f]{64}$/i.test(codeFromLink)) invite.value = codeFromLink;
submit.disabled = true;
form.addEventListener("input", () => {
  const valid = email.validity.valid && password.value.length >= 12 && password.value === confirmPassword.value && /^[0-9a-f]{64}$/i.test(invite.value.trim());
  status.textContent = valid
    ? "Informations prêtes. L'activation sera disponible après la mise en service des invitations sécurisées."
    : "Saisis ton adresse, un mot de passe de 12 caractères minimum, sa confirmation et ton code d'invitation.";
});
form.addEventListener("submit", event => {
  event.preventDefault();
  status.textContent = "Activation temporairement indisponible : le contrôle serveur des invitations doit être mis en service.";
});
