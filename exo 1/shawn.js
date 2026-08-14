// Sélection du paragraphe
let paragraphe = document.getElementById("texte");

// Sélection du bouton
let bouton = document.getElementById("bouton");

// Ajouter un événement au clic
bouton.addEventListener("click", function () {
    paragraphe.textContent = "Le texte a été changé !";
});