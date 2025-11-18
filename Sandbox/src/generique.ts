

// ma fonction udentité aura un type T générique 
function identity<T>(arg: T): T {
    return arg;
}


identity<string>("Hello Generics");
identity<number>(42);
identity<boolean>(true);

function wrapInArray<T>(value: T): T[] {
    return [value];
}

console.log(wrapInArray(10));           // [10]
console.log(wrapInArray("Hello"));      // ["Hello"]
console.log(wrapInArray({ x: 1 }));     // [{ x: 1 }]
console.log(wrapInArray(true));         // [true]


// Doit supporter tous les types

function map<T, U>(arr: T[], fn: (item: T) => U): U[] {
    const result: U[] = [];
    for (const item of arr) {
        result.push(fn(item));
    }
    return result;
}

function mapp<T, R>(tab:T[], func: (value:T)=> R): R[] {

    let result:R[] = [];

    for (const element of tab) {
        let result0fFunc = func(element);
        result.push(result0fFunc);
    }
    return result;
}

const tableauDeNombre = map (["1", "2", "3"], (value) => parseInt(value)); {
    console.log(tableauDeNombre);
}


const resultStringDefault = mapp(["a", "b", "c"], (value) => {
    return value.toUpperCase();
})



const resultString = map(["a", "b", "c"], (value) => {
    return value.toUpperCase();
})
// ["A","B", "C"]

const resultNum = map([1, 2, 3], (value) => {
    return value * 2;
})
// [2, 4, 6]

