// TP3  Partie A:la page de connexion
const formulaire = document.querySelector("#formulaire");
const champUsername = document.querySelector("#username");
const champPassword = document.querySelector("#password");
const erreurPassword = document.querySelector("#erreur-password");
const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");
const MOT_DE_PASSE = "javascript2026";
const MESSAGE_LONGUEUR = "Le mot de passe doit contenir au moins 8 caractères.";
const longueurValide = password => password.length >= 8;
champPassword.addEventListener("input", () => {
    erreurPassword.textContent = longueurValide(champPassword.value)
        ? ""
        : MESSAGE_LONGUEUR;
});
function verifierSaisie(username, password) {
    if (username.trim() === "" || password.trim() === "") {
        throw new Error("Veuillez remplir les deux champs.");
    }
    if (!longueurValide(password)) {
        throw new Error(MESSAGE_LONGUEUR);
    }
}
const attendre = ms => new Promise(resolve => setTimeout(resolve, ms));
function verifierConnexion(username, password) {
    return attendre(1500).then(() => {
        if (password === MOT_DE_PASSE) {
            return username;
        }
        throw new Error("Nom d'utilisateur ou mot de passe incorrect.");
    });
}
formulaire.addEventListener("submit", async e => {
    e.preventDefault();
    if (bouton.disabled) return;
    const username = champUsername.value.trim();
    const password = champPassword.value;
    try {
        verifierSaisie(username, password);
        bouton.disabled = true;
        bouton.textContent = "Connexion…";
        message.classList.remove("erreur");
        message.textContent = "Connexion…";
        const utilisateur = await verifierConnexion(username, password);
        window.location.href = `todo.html?username=${encodeURIComponent(utilisateur)}`;
    } catch (erreur) {
        message.classList.add("erreur");
        message.textContent = erreur.message;
    } finally {
        bouton.disabled = false;
        bouton.textContent = "Se connecter";
    }
});
