const ecran = document.getElementById("ecran");
const touches = document.querySelector(".touches");

let courant = "0";          // ce qui est affiché
let precedent = null;       // premier nombre de l'opération
let operateur = null;       // + - * / en attente
let nouvelleSaisie = false; // true = le prochain chiffre remplace l'écran

function calculer(a, b, op) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  if (op === "/") return b === 0 ? null : a / b;
}

function formater(nombre) {
  // arrondi pour éviter 0.1 + 0.2 = 0.30000000000000004
  return String(Math.round(nombre * 1e10) / 1e10);
}

function afficher() {
  ecran.textContent = courant;
}

function toutEffacer() {
  courant = "0";
  precedent = null;
  operateur = null;
  nouvelleSaisie = false;
}

function saisirChiffre(chiffre) {
  if (nouvelleSaisie || courant === "0" || courant === "Erreur") {
    courant = chiffre;
    nouvelleSaisie = false;
  } else {
    courant += chiffre;
  }
}

function saisirPoint() {
  if (nouvelleSaisie || courant === "Erreur") {
    courant = "0.";
    nouvelleSaisie = false;
  } else if (!courant.includes(".")) {
    courant += ".";
  }
}

function choisirOperateur(op) {
  if (courant === "Erreur") return;
  // enchaînement : 2 + 3 + ... calcule d'abord 2 + 3
  if (operateur !== null && !nouvelleSaisie) {
    const resultat = calculer(precedent, parseFloat(courant), operateur);
    if (resultat === null) {
      toutEffacer();
      courant = "Erreur";
      return;
    }
    courant = formater(resultat);
  }
  precedent = parseFloat(courant);
  operateur = op;
  nouvelleSaisie = true;
}

function egal() {
  if (operateur === null || courant === "Erreur") return;
  const resultat = calculer(precedent, parseFloat(courant), operateur);
  if (resultat === null) {
    toutEffacer();
    courant = "Erreur";
    return;
  }
  courant = formater(resultat);
  precedent = null;
  operateur = null;
  nouvelleSaisie = true;
}

touches.addEventListener("click", function (evenement) {
  const bouton = evenement.target.closest("button");
  if (!bouton) return;

  const valeur = bouton.dataset.valeur;

  if (/^[0-9]$/.test(valeur)) {
    saisirChiffre(valeur);
  } else if (valeur === ".") {
    saisirPoint();
  } else if (valeur === "C") {
    toutEffacer();
  } else if (valeur === "=") {
    egal();
  } else {
    choisirOperateur(valeur);
  }

  afficher();
});