// let string1 = 'Manish';
// console.log(string1.split(''));

let greet = 'Hello';

let reverseHello = []
greet.split('').reverse().map((e) => reverseHello.push(e))
// console.log(reverseHello);


function greeting(name, age){
    console.log(`My name is ${name} and I am ${age} years old`);
    
}

// greeting('Manish', 25)


function productDetails(product, price){
    console.log(`The price of ${product} is ${price}`);
    
}

// productDetails('shoes', 899)


function sayMyName(firstName, lastName){
    if(!lastName){
        console.log(`${firstName}`);
        
    } else{
        console.log(`${firstName} ${lastName}`);
        
    }
    
}

// sayMyName('Manish')
sayMyName('Manish', 'Ahirwar')


