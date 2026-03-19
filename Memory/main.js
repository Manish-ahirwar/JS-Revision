
// Stack Memory 
let a = 5;
let b = a;

// console.log(b);

b = 20;

// console.log(a);


// Heap Memory

let obj1 = {
    name: 'Manish',
    age: 25,
    course: "MERN STACK",
    city: 'Ghaziabad'
}

let obj2 = obj1

console.log(obj2);

obj2.name = 'Rohit sharma'

console.log(obj2);
console.log(obj1);



