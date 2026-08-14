// Tableau des prénoms
let prenoms = ["Alice", "Bob", "Charlie", "David", "Emma"];

// Récupération du bouton et du paragraphe
let bouton = document.getElementById("btnComparer");
let resultat = document.getElementById("resultat");

// Au clic sur le bouton
bouton.addEventListener("click", function () {

    resultat.innerHTML = "";

    // Première boucle
    for (let i = 0; i < prenoms.length; i++) {

        // Deuxième boucle
        for (let j = 0; j < prenoms.length; j++) {

            // Comparaison
            if (prenoms[i] !== prenoms[j]) {
                affiche.innerHTML += [i] + " la valeur " + prenoms[j] + "<br>";

                resultat.innerHTML += prenoms[i] + " - " + prenoms[j] + "<br>";

            }

        }

    }

});