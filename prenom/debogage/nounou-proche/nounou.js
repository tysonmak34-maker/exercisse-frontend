// ===============================
// DONNEES
// ===============================

const assistantes = [

    {
        id: 1,
        nom: "Sophie Martin",
        ville: "Macouria",
        distance: 1.2,
        note: 4.8,
        avis: 24,
        places: 1,
        age: "0 à 3 ans",
        horaires: "7h30 - 18h30",
        tarif: "4,50 € / heure",
        description:
            "Assistante maternelle agréée depuis 8 ans. Accueil dans une maison avec jardin."
    },

    {
        id: 2,
        nom: "Marie Dupont",
        ville: "Macouria",
        distance: 1.8,
        note: 4.6,
        avis: 18,
        places: 0,
        age: "0 à 6 ans",
        horaires: "6h30 - 17h30",
        tarif: "4,00 € / heure",
        description:
            "Accueil chaleureux et activités éducatives pour les enfants."
    },

    {
        id: 3,
        nom: "Fatou Kone",
        ville: "Cayenne",
        distance: 2.1,
        note: 4.9,
        avis: 31,
        places: 1,
        age: "0 à 3 ans",
        horaires: "7h00 - 18h00",
        tarif: "4,80 € / heure",
        description:
            "Activités d'éveil, jeux, lecture et sorties."
    },

    {
        id: 4,
        nom: "Caroline Petit",
        ville: "Remire-Montjoly",
        distance: 4.5,
        note: 4.7,
        avis: 12,
        places: 2,
        age: "0 à 6 ans",
        horaires: "7h00 - 19h00",
        tarif: "5,00 € / heure",
        description:
            "Accueil des enfants dans un environnement calme et sécurisé."
    },

    {
        id: 5,
        nom: "Anaïs Louis",
        ville: "Matoury",
        distance: 6.2,
        note: 4.5,
        avis: 9,
        places: 1,
        age: "1 à 6 ans",
        horaires: "8h00 - 18h00",
        tarif: "4,20 € / heure",
        description:
            "Je propose des jeux éducatifs et des activités créatives."
    }

];


// ===============================
// VARIABLES
// ===============================

const listeAssistantes =
    document.getElementById(
        "listeAssistantes"
    );

const nombreResultats =
    document.getElementById(
        "nombreResultats"
    );

const recherche =
    document.getElementById(
        "recherche"
    );

const distance =
    document.getElementById(
        "distance"
    );

const disponibilite =
    document.getElementById(
        "disponibilite"
    );

const btnRechercher =
    document.getElementById(
        "btnRechercher"
    );

const message =
    document.getElementById(
        "message"
    );

const modal =
    document.getElementById(
        "modal"
    );

const profilModal =
    document.getElementById(
        "profilModal"
    );

const fermerModal =
    document.getElementById(
        "fermerModal"
    );


// Liste des favoris

let favoris = [];


// ===============================
// AFFICHAGE DES ASSISTANTES
// ===============================

function afficherAssistantes(liste) {

    listeAssistantes.innerHTML = "";

    nombreResultats.textContent =
        liste.length +
        " assistante(s) maternelle(s) trouvée(s)";

    if (liste.length === 0) {

        listeAssistantes.innerHTML =
            "<p>Aucun résultat trouvé.</p>";

        return;
    }


    for (
        let i = 0;
        i < liste.length;
        i++
    ) {

        const assistante = liste[i];

        const carte =
            document.createElement(
                "div"
            );

        carte.classList.add("carte");


        let statut = "";

        if (assistante.places > 0) {

            statut =
                `
                <span class="disponible">
                    ${assistante.places}
                    place(s) disponible(s)
                </span>
                `;

        } else {

            statut =
                `
                <span class="indisponible">
                    Complet
                </span>
                `;
        }


        carte.innerHTML = `

            <div class="avatar">
                👩‍🍼
            </div>

            <h3>
                ${assistante.nom}
            </h3>

            <p class="verifie">
                ✅ Profil vérifié
            </p>

            <p>
                📍 ${assistante.ville}
            </p>

            <p>
                📏 ${assistante.distance} km
            </p>

            <p class="note">
                ⭐ ${assistante.note}
                (${assistante.avis} avis)
            </p>

            <p>
                ${statut}
            </p>

            <div class="actions">

                <button
                    class="btn-profil"
                    onclick="voirProfil(${assistante.id})"
                >
                    Voir profil
                </button>

                <button
                    class="btn-favori"
                    onclick="ajouterFavori(${assistante.id})"
                >
                    ❤️
                </button>

            </div>
        `;


        listeAssistantes.appendChild(
            carte
        );
    }
}


// ===============================
// RECHERCHE
// ===============================

function filtrerAssistantes() {

    const texte =
        recherche.value
        .toLowerCase()
        .trim();

    const distanceMaximum =
        Number(distance.value);

    const choixDisponibilite =
        disponibilite.value;


    const resultat =
        assistantes.filter(
            function(assistante) {

                const correspondRecherche =
                    assistante.nom
                    .toLowerCase()
                    .includes(texte)

                    ||

                    assistante.ville
                    .toLowerCase()
                    .includes(texte);


                const correspondDistance =
                    assistante.distance
                    <=
                    distanceMaximum;


                let correspondDisponibilite =
                    true;


                if (
                    choixDisponibilite
                    ===
                    "disponible"
                ) {

                    correspondDisponibilite =
                        assistante.places > 0;
                }


                return (
                    correspondRecherche
                    &&
                    correspondDistance
                    &&
                    correspondDisponibilite
                );

            }
        );


    afficherAssistantes(resultat);
}


// ===============================
// PROFIL
// ===============================

function voirProfil(id) {

    const assistante =
        assistantes.find(
            function(element) {

                return element.id === id;

            }
        );


    profilModal.innerHTML = `

        <div class="profil-info">

            <div class="avatar">
                👩‍🍼
            </div>

            <h2>
                ${assistante.nom}
            </h2>

            <p class="verifie">
                ✅ Assistante maternelle vérifiée
            </p>

            <p>
                📍 Ville :
                ${assistante.ville}
            </p>

            <p>
                📏 Distance :
                ${assistante.distance} km
            </p>

            <p>
                ⭐ Note :
                ${assistante.note}/5
            </p>

            <p>
                👶 Enfants :
                ${assistante.age}
            </p>

            <p>
                🪑 Places disponibles :
                ${assistante.places}
            </p>

            <p>
                🕐 Horaires :
                ${assistante.horaires}
            </p>

            <p>
                💶 Tarif :
                ${assistante.tarif}
            </p>

            <p>
                ${assistante.description}
            </p>

            <button
                class="btn-contact"
                onclick="contacter('${assistante.nom}')"
            >
                Envoyer un message
            </button>

        </div>
    `;


    modal.style.display = "flex";
}


// ===============================
// FAVORIS
// ===============================

function ajouterFavori(id) {

    const existe =
        favoris.includes(id);


    if (existe === false) {

        favoris.push(id);

        message.textContent =
            "❤️ Assistante ajoutée aux favoris.";

    } else {

        message.textContent =
            "Cette assistante est déjà dans vos favoris.";
    }


    setTimeout(
        function() {

            message.textContent = "";

        },
        3000
    );
}


// ===============================
// AFFICHER FAVORIS
// ===============================

function afficherFavoris() {

    const listeFavoris =
        assistantes.filter(
            function(assistante) {

                return favoris.includes(
                    assistante.id
                );

            }
        );


    afficherAssistantes(
        listeFavoris
    );
}


// ===============================
// CONTACT
// ===============================

function contacter(nom) {

    modal.style.display = "none";

    message.textContent =
        "💬 Demande de contact envoyée à "
        +
        nom
        +
        ".";


    setTimeout(
        function() {

            message.textContent = "";

        },
        4000
    );
}


// ===============================
// EVENEMENTS
// ===============================

btnRechercher.addEventListener(
    "click",
    filtrerAssistantes
);


recherche.addEventListener(
    "keyup",
    filtrerAssistantes
);


fermerModal.addEventListener(
    "click",
    function() {

        modal.style.display =
            "none";

    }
);


document
.getElementById("btnFavoris")
.addEventListener(
    "click",
    afficherFavoris
);


document
.getElementById("btnAccueil")
.addEventListener(
    "click",
    function() {

        recherche.value = "";

        distance.value = "100";

        disponibilite.value =
            "toutes";

        afficherAssistantes(
            assistantes
        );
    }
);


// ===============================
// DEMARRAGE
// ===============================

afficherAssistantes(
    assistantes
);