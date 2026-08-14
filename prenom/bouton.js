// Déclaration des constantes et variables

const produits = [
    "Pain",
    "Lait",
    "Pommes",
    "Riz",
    "Chocolat",
    "Eau"
];

const boutonAfficher = document.getElementById("afficher");
const boutonCourts = document.getElementById("courts");
const resultat = document.getElementById("resultat");


// Afficher toute la liste

boutonAfficher.addEventListener("click", function(){

    resultat.innerHTML = "";

    for(let i = 0; i < produits.length; i++){

        resultat.innerHTML += produits[i] + "<br>";

    }

});


// Afficher uniquement les produits de 4 caractères ou moins

boutonCourts.addEventListener("click", function(){

    resultat.innerHTML = "";

    for(let i = 0; i < produits.length; i++){

        if(produits[i].length <= 4){

            resultat.innerHTML += produits[i] + "<br>";

        }

    }

});