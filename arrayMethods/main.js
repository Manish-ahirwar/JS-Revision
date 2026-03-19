let arr = [10, 20, 30, 40, 50];

// console.log(arr.length);

arr.push(60);
// console.log(arr);
arr.pop();
// console.log(arr);

arr.unshift(5);
// console.log(arr);
arr.shift();
// console.log(arr);

// console.log(arr.slice(1,4));
// console.log(arr.indexOf(40));

// map, reduce, and filter methods.
let arr1 = [1, 2, 3, 4, 5, 6];

let newArr = arr1.map((value) => value * 2);
// console.log(arr1);
// console.log(newArr);

let arr2 = ["manish", "nishant", "ajay", "rohit"];

let newArr2 = arr2.map((value) => value.toUpperCase());
// console.log(arr2);
// console.log(newArr2);

const students = [
  { name: "Aman", marks: 45 },
  { name: "Riya", marks: 78 },
  { name: "Karan", marks: 55 },
  { name: "Priya", marks: 90 },
];

let result = students
  .filter((student) => student.marks >= 60)
  .map((student) => student.name);

// console.log(result);

let color = "red";

function outer() {
  let color = "blue";

  function inner() {
    console.log(color);
  }

  inner();
}

// outer();



let value = 1;

function first() {
  let value = 2;
  second();
}

function second() {
  console.log(value);
}

// first();


function greet(name){
    return function (){
        console.log("Hello ", name);
        
    }


}

let sayHello = greet('Manish');
// sayHello()


function makeMultipler(a){
    return function (b){
        return a * b;
    }
}

let double = makeMultipler(2)
// console.log(double(10));


function makeAdders() {
  const adders = [];

  for (let i = 1; i <= 3; i++) {
    adders.push(function(num) {
      return num + i;
    });
  }

  return adders;
}

const adders = makeAdders();
console.log(adders[0](10));
console.log(adders[1](10));
console.log(adders[2](10));


