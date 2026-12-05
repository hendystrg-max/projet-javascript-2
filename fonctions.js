function inverserChaine(texte) {
  return texte.split("").reverse().join("");
}

function compterCaracteres(texte) {
  return texte.length;
}

function majusculeMots(phrase) {
  return phrase
    .split(" ")
    .map(function (mot) {
      return mot.charAt(0).toUpperCase() + mot.slice(1);
    })
    .join(" ");
}

function trouverMax(tableau) {
  return Math.max(...tableau);
}

function trouverMin(tableau) {
  return Math.min(...tableau);
}

function sommeTableau(tableau) {
  return tableau.reduce(function (total, nombre) {
    return total + nombre;
  }, 0);
}

function filtrerTableau(tableau, condition) {
  return tableau.filter(condition);
}

function factorielle(n) {
  let resultat = 1;
  for (let i = 2; i <= n; i++) {
    resultat = resultat * i;
  }
  return resultat;
}

function estPremier(n) {
  if (n < 2) {
    return false;
  }
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

function fibonacci(nombreTermes) {
  const suite = [];
  let a = 0;
  let b = 1;
  for (let i = 0; i < nombreTermes; i++) {
    suite.push(a);
    const suivant = a + b;
    a = b;
    b = suivant;
  }
  return suite;
}
