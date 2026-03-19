
// function adder(num){

//     function add(a){
//         console.log(num + a);
        
//     }

//     return add;

// }

// let addTo5 = adder(5);
// let addTo10 = adder(5);

// addTo5(3)
// addTo5(4)
// addTo5(5)

// addTo10(5)
// addTo10(10)
// addTo10(15)


function outerFunction(){
    let count = 0;

    function innerFunction(){
        count++;
        console.log(count);
        
    }

    return innerFunction;
}

let counter = outerFunction();

// counter();
// counter();
// counter();
// counter();
// counter();



// Creating Bank Account -

function createBankAccount(balance){
    return {
        deposit: (amount) => {
            balance += amount;
            console.log(`Deposit amount: ${amount}`);
            console.log(`Balance: ${balance}`);
            
        },
        withdraw: (amount) => {
            balance -= amount;
            console.log(`Withdrawal amount: ${amount}`);
            console.log(`balance: ${balance}`);
            
            
            
        }

    }
};

const account = createBankAccount(100);
// console.log(account);

// account.deposit(100);
// account.withdraw(180);


function outer() {
  let x = 100;

  return function inner() {
    return function deepInner() {
      console.log(x);
    };
  };
}

outer()()();





