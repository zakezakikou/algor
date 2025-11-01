let phrase = prompt("Entrez une phrase terminée par un point :");

let longueur = 0;
let nbMots = 1;
let nbVoyelles = 0;

for (let i = 0; i < phrase.length; i++) {
  let c = phrase[i];
  longueur++;

  if ("aeiouyAEIOUY".includes(c)) {
    nbVoyelles++;
  }

  if (c === " ") {
    nbMots++;
  }

  // Arrêter quand on atteint le point final
  if (c === ".") break;
}

console.log("Longueur :", longueur);
console.log("Nombre de mots :", nbMots);
console.log("Nombre de voyelles :", nbVoyelles);
