function greet(name){
    console.log(`Hello ${name}`);
    
}

function sayHello(callback){
    callback("Manish")
}
// sayHello(greet)




// function add(a, b){
//     return a+b;
// }

// function calculate(a, b, add){
//     console.log(`Result is ${add(a,b)}`);
    
// }

// calculate(5,6,add)


let heading1 = document.querySelector('.h1')
let heading2 = document.querySelector('.h2')
let heading3 = document.querySelector('.h3')
let changedBtn = document.querySelector('.btn')


changedBtn.addEventListener('click', () => {
    setTimeout(() => {
        heading1.style.color = 'red'

        setTimeout(() => {
            heading2.style.color = 'green'

            setTimeout(() => {
                heading3.style.color = 'blue'
            }, 2000)

        }, 2000)

    }, 2000)

})
