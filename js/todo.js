// TP3 · Partie B : la liste de tâches
const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");
if (!username || username.trim() === "") {
    window.location.href = "login.html";
} else {
    initialiserListe(username);
}
function initialiserListe(username) {
    const bienvenue = document.querySelector("#bienvenue");
    const formulaire = document.querySelector("#form-tache");
    const champTache = document.querySelector("#nouvelle-tache");
    const boutonAjouter = formulaire.querySelector("button");
    const message = document.querySelector("#message");
    const chargement = document.querySelector("#chargement");
    const liste = document.querySelector("#liste");
    const compteur = document.querySelector("#compteur");
    const filtres = document.querySelectorAll(".filtre");
    const deconnexion = document.querySelector("#deconnexion");
    let taches = [];
    let filtreActuel = "toutes";
    let minuteurMessage;
    bienvenue.textContent = `Bienvenue, ${username} !`;
    boutonAjouter.disabled = true;
    async function chargerTaches() {
        try {
            const reponse = await fetch("data/taches.json");
            if (!reponse.ok) {
                throw new Error("Le fichier des tâches est inaccessible.");
            }
            taches = await reponse.json();
        } catch (erreur) {
            message.classList.add("erreur");
            message.textContent = "Impossible de charger les tâches.";
        } finally {
            chargement.hidden = true;
            boutonAjouter.disabled = false;
            boutonSupprimer.disabled = false;
        }
        afficherTaches();
    }
    function afficherTaches() {
        liste.textContent = "";
        const tachesAffichees = taches.filter(tache => {
            if (filtreActuel === "afaire") return !tache.terminee;
            if (filtreActuel === "terminees") return tache.terminee;
            return true;
        });
        tachesAffichees.forEach(tache => {
            const element = document.createElement("li");
            const caseACocher = document.createElement("input");
            const texte = document.createElement("span");
            caseACocher.type = "checkbox";
            caseACocher.checked = tache.terminee;
            caseACocher.setAttribute("aria-label", tache.texte);
            caseACocher.dataset.index = taches.indexOf(tache);
            texte.textContent = tache.texte;
            element.classList.toggle("terminee", tache.terminee);
            element.append(caseACocher, texte);
            liste.append(element);
        });
        const nbTerminees = taches.reduce((total, tache) => {
            return total + (tache.terminee ? 1 : 0);
        }, 0);
        compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
    }
    formulaire.addEventListener("submit", e => {
        e.preventDefault();
        if (boutonAjouter.disabled) return;
        const texte = champTache.value.trim();
        if (texte === "") return;
        const doublon = taches.find(tache => tache.texte.toUpperCase() === texte.toUpperCase());
        clearTimeout(minuteurMessage);
        if (doublon) {
            message.classList.add("erreur");
            message.textContent = "Cette tâche existe déjà.";
            return;
        }
        taches.push({ texte: texte, terminee: false });
        champTache.value = "";
        afficherTaches();
        message.classList.remove("erreur");
        message.textContent = "Tâche ajoutée ✔";
        minuteurMessage = setTimeout(() => {
            message.textContent = "";
        }, 2000);
    });
    liste.addEventListener("change", e => {
        if (e.target.type !== "checkbox") return;
        const index = Number(e.target.dataset.index);
        taches[index].terminee = e.target.checked;
        afficherTaches();
    });
    filtres.forEach(boutonFiltre => {
        boutonFiltre.addEventListener("click", () => {
            filtreActuel = boutonFiltre.dataset.filtre;
            filtres.forEach(bouton => bouton.classList.remove("actif"));
            boutonFiltre.classList.add("actif");
            afficherTaches();
        });
    });
    const boutonSupprimer = document.createElement("button");
    boutonSupprimer.type = "button";
    boutonSupprimer.disabled = true;
    boutonSupprimer.textContent = "Supprimer les tâches terminées";
    compteur.after(boutonSupprimer);
    boutonSupprimer.addEventListener("click", () => {
        taches = taches.filter(tache => !tache.terminee);
        afficherTaches();
    });
    deconnexion.addEventListener("click", e => {
        e.preventDefault();
        bienvenue.textContent = `À bientôt, ${username} !`;
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1000);
    });
    chargerTaches();
}
