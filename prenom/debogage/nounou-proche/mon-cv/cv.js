// -------------------------
// COMPÉTENCES
// -------------------------

const competences = [
    "HTML",
    "CSS",
    "JavaScript",
    "Responsive Design",
    "Git / GitHub",
    "VS Code"
];

const listeCompetences =
    document.getElementById("listeCompetences");


// Boucle permettant d'afficher
// toutes les compétences

for (let i = 0; i < competences.length; i++) {

    const div =
        document.createElement("div");

    div.className = "competence";

    div.textContent =
        competences[i];

    listeCompetences.appendChild(div);
}



// -------------------------
// EXPÉRIENCES
// -------------------------

const experiences = [

    {
        poste: "Stage professionnel",
        entreprise: "Mairie de Macouria",
        periode: "2026",
        description:
            "Découverte de l'environnement professionnel, des outils numériques et de l'organisation d'une collectivité."
    },

    {
        poste: "Projets Développement Web",
        entreprise: "Formation",
        periode: "2026",
        description:
            "Création de plusieurs projets utilisant HTML, CSS et JavaScript."
    },

    {
        poste: "Création d'interfaces web",
        entreprise: "Projets personnels",
        periode: "2026",
        description:
            "Création de sites responsives et d'interfaces interactives."
    }

];


const listeExperiences =
    document.getElementById("listeExperiences");


// Affichage des expériences

for (let i = 0; i < experiences.length; i++) {

    const article =
        document.createElement("article");

    article.className =
        "experience";

    article.innerHTML = `
        <h3>${experiences[i].poste}</h3>

        <p class="date">
            ${experiences[i].entreprise}
            - ${experiences[i].periode}
        </p>

        <p>
            ${experiences[i].description}
        </p>
    `;

    listeExperiences.appendChild(article);
}



// -------------------------
// ANNÉE AUTOMATIQUE
// -------------------------

const annee =
    document.getElementById("annee");

annee.textContent =
    new Date().getFullYear();



// -------------------------
// BOUTON RETOUR EN HAUT
// -------------------------

const boutonHaut =
    document.getElementById("hautPage");


// Lorsque l'utilisateur descend
// dans la page

window.addEventListener(
    "scroll",
    function () {

        if (window.scrollY > 300) {

            boutonHaut.style.display =
                "block";

        } else {

            boutonHaut.style.display =
                "none";

        }

    }
);


// Clic sur le bouton

boutonHaut.addEventListener(
    "click",
    function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);