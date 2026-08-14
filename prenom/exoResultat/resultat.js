// Déclaration des tableaux

const eleves = ["Alice", "Bob", "Charlie", "David", "Wini"];
const notes = [15, 8, 12, 6, 18];

// Déclaration des constantes

const bouton = document.getElementById("afficher");
const liste = document.getElementById("liste");
const resume = document.getElementById("resume");

// Événement

bouton.addEventListener("click", afficherResultats);

// Fonction

function afficherResultats() {

    let admis = 0;
    let refuses = 0;

    liste.innerHTML = "";

    for(let i = 0; i < eleves.length; i++){

        let bloc = document.createElement("div");

        bloc.classList.add("ligne");

        if(notes[i] >= 10){

            bloc.classList.add("admis");
            bloc.innerHTML = eleves[i] + " : " + notes[i] + "/20 → Admis";
            admis++;

        }else{

            bloc.classList.add("refuse");
            bloc.innerHTML = eleves[i] + " : " + notes[i] + "/20 → Refusé";
            refuses++;

        }

        liste.appendChild(bloc);

    }

    resume.innerHTML = "Nombre d'admis : " + admis +
    "<br>Nombre de refusés : " + refuses;

}