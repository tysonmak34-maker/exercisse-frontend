const produits = ["T-shirt", "Casquette", "Sac", "Chaussures"];
const prix = [20, 15, 35, 80];

const boutonCatalogue = document.getElementById("afficherCatalogue");
const boutonPetitsPrix = document.getElementById("petitsPrix");

const catalogue = document.getElementById("catalogue");
const messagePanier = document.getElementById("messagePanier");
const compteur = document.getElementById("compteur");

let nombrePanier = 0;


// Fonction pour afficher les produits
function afficherProduits(petitPrixSeulement) {

    catalogue.innerHTML = "";

    for (let i = 0; i < produits.length; i++) {

        if (petitPrixSeulement === true && prix[i] > 25) {
            continue;
        }

        let categorie = "";
        let classeCategorie = "";

        if (prix[i] <= 25) {
            categorie = "Petit prix";
            classeCategorie = "petit-prix";
        } else {
            categorie = "Produit premium";
            classeCategorie = "premium";
        }

        catalogue.innerHTML += `
            <div class="carte">
                <h2>${produits[i]}</h2>

                <p class="prix">${prix[i]} €</p>

                <p class="${classeCategorie}">
                    ${categorie}
                </p>

                <button class="acheter" data-produit="${produits[i]}">
                    Acheter
                </button>
            </div>
        `;
    }

    ajouterEvenementsAcheter();
}


// Fonction pour les boutons Acheter
function ajouterEvenementsAcheter() {

    const boutonsAcheter = document.querySelectorAll(".acheter");

    for (let i = 0; i < boutonsAcheter.length; i++) {

        boutonsAcheter[i].addEventListener("click", function () {

            nombrePanier++;

            messagePanier.textContent =
                this.dataset.produit + " ajouté au panier";

            compteur.textContent =
                "Panier : " + nombrePanier + " produit(s)";

            this.textContent = "Ajouté ✓";
        });
    }
}


// Afficher tout le catalogue
boutonCatalogue.addEventListener("click", function () {

    afficherProduits(false);

    boutonCatalogue.textContent = "Catalogue affiché";
});


// Afficher seulement les petits prix
boutonPetitsPrix.addEventListener("click", function () {

    afficherProduits(true);

});