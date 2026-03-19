// Global Scope
let name = 'Manish';

function showName (){
    console.log(name);
    
}


showName();

// Local scoped variable

function showDetails(){
     message = 'Hello Everyone!'
    // console.log(message); // => it is accessible only inside this function.
    
}

showDetails()

// console.log(message); // => Not accessible outside of that function.


// Block Scope 

{
    let age = 25;
    // console.log(age);
    
}

// console.log(age);


// Lexical Scope 
function outerFn(){
    let a = 20;
    console.log(b); // => Not accessible 
    
    function innerFn(){
        let b = 30;
        console.log(a); // => accessible
        
    }

    innerFn()
}

outerFn()


