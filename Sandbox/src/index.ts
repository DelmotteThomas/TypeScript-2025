console.log("Bonjour");

let a: number = 5;
let noms: string[] = ["blahblazh"];

// enum Roles {
//     Admin = "admin",
//     Guest = "guest"
// }

const p = async () => {} 

// typage explicite
let nom : string = "Bonjour";
let age : number = 14;
let isConnected : boolean = true;
let giganombre: bigint = 90000000000000000000000000000n;
let variableUndefined: undefined = undefined;
let variableNulle: null = null;

// typage implicite
let maDate = new Date();

// Union de types
let variable: string | number | undefined = 42;
variable = variable || 42;

let unNbre: number = 1;
let deuxNbre: number | string = "string";

// attention, les types doivent être compatibles pour être assignés.
// unNbre = deuxNbre || 42;

let valeur: string | number | Date;

// attention: pas possible car string et number n'ont pas toISOString() !
// valeur.toISOString();

//if (typeof valeur === "string") {
//    console.log(valeur.repeat(5));
//}

//if (valeur instanceof Date) {
//    console.log(valeur.toISOString());
//}

let monTableau: string[] = [];
// attention 
let monTableau2 = [];

let tableauMixte: (string | number)[] = [];

let matrice: number[][] = [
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
let maFonction: (nombre: number) => void = (nombre) => {
    // console.log("Coucou", nombre);
}

maFonction(42);

let monAutreFonction87 = () => {
    
}

// this: "contexte" de la fonction
// ensuite les paramètres
function monAutreFonction(this: HTMLButtonElement) {
    
}

// print: paramètre optionnel DONC non obligatoire
// function addition(a: number, b: number, print?: boolean) {
//     if (print) {
//         console.log(a + b);
//     }
//     return a + b;
// }

// addition(5, 5);
// addition(6, 6, true);

// attention, l'optionnalité est différente à l'utilisation q'un paramètre undefined. le paramètre undefined devra être mentionné.
function addition2(a: number, b: number, print: boolean | undefined) {

}

addition2(5, 5, undefined);

console.log("a", "b", "c", 42);

// ... => tous les paramètres de la fonction
function additionInfinie(...parametres: number[]) {
    let a = 0;
    for (const param of parametres) {
        a = a + param;
    }
    return a;
}

// possible ! Les paramètres "fixes" doivent être mis avant les paramètres de taille non connue
function soustractionPasFinie(message: string, ...params: number[]) {

}

// pas possible !
// function soustractionPasFinie2(...params: number[], message: string) {
    
// }

const result = additionInfinie(5, 85, 85,45698);
console.log(result);



const tuple: [string, number, boolean] = ["Bonjour", 42, true];

// tuple[0] = 42; // erreur de type car le tuple est ordonné comme string, number, boolean
tuple[0] = "Coucou";
// A la différence d'un tableau classique, un tuple a une taille fixe
const tableau:(string | number)[] = ["Bonjour", 42];


// 1er element doit être une string 
// 2e element doit être un number
// 3e element doit être un boolean

tuple.push(42); // possible, car push ajoute un élément à la fin du tableau
// tuple.push(true); // erreur, car true n'est pas du type attendu (string | number)

const coord2D: [number, number] = [5, 10];
const coord3D: [number, number, number] = [5, 10, 15];

// unknow


let inconnu: unknown = "Bonjour";
inconnu = 42;
inconnu = true;

function log(trucALogger: unknown) {
    if(typeof trucALogger === "string") {
        console.log("c'est une string de longueur");
    }
    if(typeof trucALogger === "number") {
        console.log("c'est un nombre");
    }
}

// Casting 


let variableCast:number| string | undefined;

console.log((variableCast as number).toFixed());

variableCast!.toString();

// ! quand on est certain que la variabe existe et a un type défini


function logAnyThing(param:unknown) {
    (param as string).toUpperCase();
}

const main = async () => {
   const fetchResult = await fetch("https://google.com");
   const js = await fetchResult.json() as string;
}


// Casting avec "as const"
// permet de forcer le type littéral d'une variable

let Amaury = "Amaury" as const;

type Role = "Admin" | "Utilisateur";

// si on ne caste pas, role est de type string et donc incompatible avec le type "Role"
let role = "Admin" as const;
let role1: Role = "Utilisateur";

role1 = role;

// role1 = "Moderateur"; // erreur de type car "Moderateur" n'est pas dans le type Role
// grace au as const, on peut assigner role à role1, on passe le type du role à une valeur précise et plus string