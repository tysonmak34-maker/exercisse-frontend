function estPair(n) {
    return n % 2 === 0;
}

let nombre = 8;

if (estPair(nombre)) {
    console.log(nombre + " est pair");
} else {
    console.log(nombre + " est impair");
}