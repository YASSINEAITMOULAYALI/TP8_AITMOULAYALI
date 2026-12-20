
const API_URL = "http://127.0.0.1:8000/api/livres";

const form = document.getElementById("livreForm");
const table = document.getElementById("livresTable");
const message = document.getElementById("message");

// Afficher un message
function afficherMessage(texte, type = "success") {
    message.innerHTML = `
        <div class="alert alert-${type}">
            ${texte}
        </div>
    `;
}

// Communiquer avec Laravel
async function apiRequest(url, options = {}) {

    const response = await fetch(url, {
        ...options,
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    const data = response.status === 204
        ? null
        : await response.json();

    if (!response.ok) {
        const errors = data.errors
            ? Object.values(data.errors).flat().join("<br>")
            : data.message || "Une erreur est survenue.";

        throw new Error(errors);
    }

    return data;
}

// 1. Consulter tous les livres
async function chargerLivres() {

    try {
        const result = await apiRequest(API_URL);

        const livres = result.data;

        table.innerHTML = "";

        livres.forEach(livre => {

            table.innerHTML += `
                <tr>
                    <td>${livre.id}</td>
                    <td>${livre.titre}</td>
                    <td>${livre.auteur}</td>
                    <td>${livre.prix} DH</td>
                    <td>${livre.quantite}</td>

                    <td>
                        <button class="btn btn-warning btn-sm"
                            onclick="modifierLivre(${livre.id})">
                            Modifier
                        </button>

                        <button class="btn btn-danger btn-sm"
                            onclick="supprimerLivre(${livre.id})">
                            Supprimer
                        </button>
                    </td>
                </tr>
            `;
        });

    } catch (error) {
        afficherMessage(error.message, "danger");
    }
}

// 2. Ajouter ou modifier un livre
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const id = document.getElementById("livreId").value;

    const livre = {
        titre: document.getElementById("titre").value,
        auteur: document.getElementById("auteur").value,
        prix: Number(document.getElementById("prix").value),
        quantite: Number(document.getElementById("quantite").value)
    };

    try {

        if (id) {

            // Modification complète : PUT
            await apiRequest(`${API_URL}/${id}`, {
                method: "PUT",
                body: JSON.stringify(livre)
            });

            afficherMessage("Livre modifié avec succès.");

        } else {

            // Création : POST
            await apiRequest(API_URL, {
                method: "POST",
                body: JSON.stringify(livre)
            });

            afficherMessage("Livre ajouté avec succès.");
        }

        resetForm();
        chargerLivres();

    } catch (error) {
        afficherMessage(error.message, "danger");
    }

});

// 3. Préparer la modification
async function modifierLivre(id) {

    try {

        const result = await apiRequest(`${API_URL}/${id}`);

        const livre = result.data;

        document.getElementById("livreId").value = livre.id;
        document.getElementById("titre").value = livre.titre;
        document.getElementById("auteur").value = livre.auteur;
        document.getElementById("prix").value = livre.prix;
        document.getElementById("quantite").value = livre.quantite;

        window.scrollTo(0, 0);

    } catch (error) {
        afficherMessage(error.message, "danger");
    }
}

// 4. Supprimer un livre
async function supprimerLivre(id) {

    if (!confirm("Voulez-vous vraiment supprimer ce livre ?")) {
        return;
    }

    try {

        await apiRequest(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        afficherMessage("Livre supprimé avec succès.");

        chargerLivres();

    } catch (error) {
        afficherMessage(error.message, "danger");
    }
}

// 5. Réinitialiser le formulaire
function resetForm() {

    form.reset();

    document.getElementById("livreId").value = "";
}

// Charger les livres au démarrage
chargerLivres();
