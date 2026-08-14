const produits = [
    ["Sac à dos", 45, true],
    ["Casquette", 20, true],
    ["Gourde", 15, true],
    ["Chaussures", 80, false],
    ["Veste", 65, true]
];


// Récupération des éléments HTML

const bouton = document.getElementById("filtrer");

const zoneProduits =
    document.getElementById("produits");

const compteur =
    document.getElementById("nombreProduits");


// Fonction d'affichage

function afficherProduits(prixMaximum) {

    let affichage = "";

    let nombre = 0;


    // Parcours du tableau

    for (let i = 0; i < produits.length; i++) {

        const nom = produits[i][0];

        const prix = produits[i][1];

        const disponible = produits[i][2];


        // Vérification du prix

        if (prix <= prixMaximum) {

            let statut = "";

            let classe = "";


            // Vérification de la disponibilité

            if (disponible === true) {

                statut = "Disponible";

                classe = "disponible";

            } else {

                statut = "Indisponible";

                classe = "indisponible";
            }


            // Création de la carte produit

            affichage += "<article class='produit'>";

            affichage +=
                "<h3>" + nom + "</h3>";

            affichage +=
                "<p>Prix : " + prix + " €</p>";

            affichage +=
                "<p class='" + classe + "'>"
                + statut +
                "</p>";

            affichage += "</article>";


            // Augmentation du compteur

            nombre++;
        }
    }


    // Affichage dans la page

    zoneProduits.innerHTML = affichage;

    compteur.textContent =
        nombre + " produit(s) affiché(s)";
}


// Clic sur le bouton

bouton.addEventListener("click", function () {

    const prixMaximum = Number(
        document.getElementById("prixMaximum").value
    );

    afficherProduits(prixMaximum);

});


// Affichage au démarrage

afficherProduits(50);