let bouton = document.getElementById("calculer");

bouton.addEventListener("click", function () {

    let nombre1 = Number(document.getElementById("nombre1").value);
    let nombre2 = Number(document.getElementById("nombre2").value);
    let operation = document.getElementById("operation").value;

    let resultat;

    if (operation === "+") {
        resultat = nombre1 + nombre2;
    } else if (operation === "-") {
        resultat = nombre1 - nombre2;
    } else if (operation === "*") {
        resultat = nombre1 * nombre2;
    } else if (operation === "/") {
        if (nombre2 === 0) {
            resultat = "Impossible de diviser par 0";
        } else {
            resultat = nombre1 / nombre2;
        }
    }

    document.getElementById("resultat").textContent = resultat;

});