function add(a,b){
    let sum = a+b;
    return sum
};

let result = add(5,5)
console.log(result);


// Arrow Function;
// --> Arrow function returns value without writing return key word. 
 
let arrowFunction = (e,r) => e + r
    


let finalValue = arrowFunction(4,5)
console.log(finalValue)

// Convert this into arrow function

function greet(name){
    return "Hello" + name;
};

// arrow function

// let greet = (name) => 'Hello' + name


// Qs - write arrow function that returns square of a number.

let squareFn = (num) => num*num;

console.log(squareFn(5));


