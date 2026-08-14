// Tableau contenant les prénoms
let eleves = ["Alice", "Bob", "Charlie"];

// Tableau à deux dimensions contenant les notes
let notes = [
    [12, 8, 15],
    [7, 10, 5],
    [14, 16, 9, 11]
];

// Récupération des éléments HTML
let bouton = document.getElementById("bouton");
let resultat = document.getElementById("resultat");

// Événement déclenché au clic sur le bouton
bouton.addEventListener("click", function () {

    // Effacer l'ancien résultat
    resultat.innerHTML = "";

    // Première boucle : parcourir les élèves
    for (let i = 0; i < eleves.length; i++) {

        let ligne = eleves[i] + " : ";
        let nombreNotesValidees = 0;

        // Deuxième boucle : parcourir les notes de l'élève
        for (let j = 0; j < notes[i].length; j++) {

            // Vérifier si la note est supérieure ou égale à 10
            if (notes[i][j] >= 10) {
                ligne = ligne + notes[i][j] + " ";
                nombreNotesValidees++;
            }
        }

        // Ajouter le bonus et afficher la ligne
        ligne = ligne + "— " + nombreNotesValidees + " notes validées";
        resultat.innerHTML = resultat.innerHTML + ligne + "<br>";
    }
});