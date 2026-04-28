// //FUNCTIONS
// //This is a block of codes that perform a specific action.
// //syntax for function (i.e how to write a function code)
// function functionName(){
//     //code to be executed
// }

// // without parameters
// function greet(){
//     console.log("Welcome back, Esther!")
// }
// greet ()

// // With parameters
// function farewell(name){
//     console.log("See you later" + name)
// }
// farewell (" Esther! ")

// let x = 5
// let y = 10
// console.log(x + y)

function addition(a, b){
    return a + b
}
console.log(addition(2, 3))
console.log(addition(15, 5))

function isAdult(age){
    return age >= 18
}
console.log(isAdult(20))
console.log(isAdult(16))

function voter(age){
    return age >= 20
}
console.log(voter(21))
console.log(voter(17))
console.log(voter(32))