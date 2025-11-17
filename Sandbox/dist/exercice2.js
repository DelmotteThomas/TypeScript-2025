"use strict";
// Exercice: Tuples 
// Crée une fonction qui accepte un tableau de tuples contenant un nom (string) et un âge (number).
// Stocker le typage du tuple dans un type alias nommé `Personne`.
const tuples = [
    ["Alice", 30],
    ["Bob", 25],
    ["Charlie", 35],
];
function trierParAge(personnes) {
    return [...personnes].sort(([, ageA], [, ageB]) => ageA - ageB);
    // ...personnes pour faire une copie du tableau en  le déstructurant [,ageA] et ne pas modifier l'original
}
const personnesTriees = trierParAge(tuples);
console.log(personnesTriees);
