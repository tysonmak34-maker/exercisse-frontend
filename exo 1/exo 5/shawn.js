// Sélection de l'image et du bouton
const image = document.querySelector("img");
const bouton = document.querySelector("button");

// Changer l'image au clic
bouton.addEventListener("click", function () {
    image.setAttribute("src", "images.jpg");
});