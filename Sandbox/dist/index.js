"use strict";
console.log("Bonjour");
let a = 5;
let noms = ["blahblazh"];
// enum Roles {
//     Admin = "admin",
//     Guest = "guest"
// }
const p = async () => { };
// typage explicite
let nom = "Bonjour";
let age = 14;
let isConnected = true;
let giganombre = 90000000000000000000000000000n;
let variableUndefined = undefined;
let variableNulle = null;
// typage implicite
let maDate = new Date();
// Union de types
let variable = 42;
variable = variable || 42;
let unNbre = 1;
let deuxNbre = "string";
// attention, les types doivent être compatibles pour être assignés.
// unNbre = deuxNbre || 42;
let valeur;
// attention: pas possible car string et number n'ont pas toISOString() !
// valeur.toISOString();
//if (typeof valeur === "string") {
//    console.log(valeur.repeat(5));
//}
//if (valeur instanceof Date) {
//    console.log(valeur.toISOString());
//}
let monTableau = [];
// attention 
let monTableau2 = [];
let tableauMixte = [];
let matrice = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
// syntaxe n2 :
// let matrice: Array<Array<number | string>> = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];
// let maFonction: Function = (a: number) => {
//     console.log("Coucou", a);
// };
// let maFonction = (a: number) => {
//     console.log("Coucou", a);
// };
// (<paramètre>:<type>) => <typeDeRetour>
let maFonction = (nombre) => {
    // console.log("Coucou", nombre);
};
maFonction(42);
let monAutreFonction87 = () => {
};
// this: "contexte" de la fonction
// ensuite les paramètres
function monAutreFonction() {
}
// print: paramètre optionnel DONC non obligatoire
function addition(a, b, print) {
    if (print) {
        console.log(a + b);
    }
    return a + b;
}
addition(5, 5);
addition(6, 6, true);
// attention, l'optionnalité est différente à l'utilisation q'un paramètre undefined. le paramètre undefined devra être mentionné.
function addition2(a, b, print) {
}
addition2(5, 5, undefined);
console.log("a", "b", "c", 42);
// ... => tous les paramètres de la fonction
function additionInfinie(...parametres) {
    let a = 0;
    for (const param of parametres) {
        a = a + param;
    }
    return a;
}
// possible ! Les paramètres "fixes" doivent être mis avant les paramètres de taille non connue
function soustractionPasFinie(message, ...params) {
}
// pas possible !
// function soustractionPasFinie2(...params: number[], message: string) {
// }
const result = additionInfinie(5, 85, 85, 45698);
console.log(result);
const tuple = ["Bonjour", 42, true];
// tuple[0] = 42; // erreur de type car le tuple est ordonné comme string, number, boolean
tuple[0] = "Coucou";
// A la différence d'un tableau classique, un tuple a une taille fixe
const tableau = ["Bonjour", 42];
// 1er element doit être une string 
// 2e element doit être un number
// 3e element doit être un boolean
tuple.push(42); // possible, car push ajoute un élément à la fin du tableau
// tuple.push(true); // erreur, car true n'est pas du type attendu (string | number)
const coord2D = [5, 10];
const coord3D = [5, 10, 15];
// unknow
let inconnu = "Bonjour";
inconnu = 42;
inconnu = true;
function log(trucALogger) {
    if (typeof trucALogger === "string") {
        console.log("c'est une string de longueur");
    }
    if (typeof trucALogger === "number") {
        console.log("c'est un nombre");
    }
}
