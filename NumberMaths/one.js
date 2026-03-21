// console.log(Math);
// console.log(Math.PI);
// console.log(Math.E);


// let number = 4.49;
// console.log(Math.round(number));

// let randomNum = Math.floor(Math.random() * 10) +1
// console.log(randomNum);

// Generating number between 15 to 25 where 25 is excluded.
// let randomNum2 = Math.floor(Math.random() * (25 - 15) + 15)
// console.log(randomNum2);

// function getRandomNumber(max, min){
//     let a = Math.floor(Math.random() * (max - min + 1) + min);
//     return a;
// }

// console.log(getRandomNumber(25, 15));

// let randomNum = Math.floor(Math.random() * (100 - 50 + 1) + 50);
// console.log(randomNum);

// let Num = Math.floor(Math.random() * 5);
// console.log(Num);

// let Num = Math.ceil(Math.random() * 5)
// console.log(Num);




// Qs 1 -  OTP generator.

// let otp = Math.floor(Math.random() * (999999 - 100000 + 1) + 100000)
// console.log(otp);

//Qs 2 -  

// let diceGame = Math.floor(Math.random() * 6) + 1;
// console.log(diceGame);

//Qs 3 - random color generator.

// let r = Math.floor(Math.random() * 256);
// let g = Math.floor(Math.random() * 256);
// let b = Math.floor(Math.random() * 256);

// let color = `rgb(${r}, ${g}, ${b})`;

// console.log(color);


// Qs 4 - Discount generator 
let price = 799;

let discountPercentage = Math.floor(Math.random() * 41) + 10;
let discount = (price * discountPercentage) / 100;
let finalPrice = price - discount

// console.log(finalPrice);


// Qs - random password (4 digit)

let password = "";
for(let i = 0; i < 4; i++){
    password += Math.floor(Math.random() * 10);
}

console.log(password);




 












