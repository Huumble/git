// //array
// let item1 = "milk"
// let item2 = "milo"
// let item3 = "rice"

// let provisions = ["milk", "milo", "rice"]
// console.log(provisions [2])

// let fruits = ["apple", "banana", "orange", "grape", "mango"]
// let names = ["esther", "john", "doe", "jane", "smith"]

// names.forEach(function(name){
//     console.log("TECH_CRUSH_2026_COHORT_6 " + name) //this is called a name function
// })

// fruits.forEach(function(fruit){
//     console.log("I eat " + fruit)
// })

let materials = ["cars", "bikes", "planes", "jets"]
materials.forEach(function(material){
    console.log("I love " + material)
})

//The map Method: the named function
let scores = [90 , 80 , 70 , 60 , 50]
let newScores = scores.map(score => {
     return score + 5 
}) 
 console.log(newScores)

 // The map method: the arrow function
 let cores = [90 , 80 , 70 , 60 , 50]
let newCores = cores.map(cores => cores + 7)
console.log(newCores)
let students = ["esther", "john", "doe", "jane", "smith"]
let nameTag = students.map(function(tag){
    return "TECH_CRUSH_2026_COHORTS_6 " + tag
})
console.log(nameTag)

//filter method
let jambScore = [200, 250, 300, 150, 180, 280, 290, 100]
let passed = jambScore.filter((score)=>{
    return score >= 200  
})
console.log(passed)

let ages = [18, 25, 30, 15, 20, 35, 40]
let adults = ages.filter((age)=>{
    return age >= 20
})
console.log(adults)

//find method
const studentsName = ["John", "Jake", "Paul", "John", "Ada", "Smith", "Bola", "John"]
const found = studentsName.find(function(name){
    return name === "John"
})
console.log(found)

// reduce method
// This boils an entire array down into a single value. It is totals, sums and calculations.
// for example. The name function method
let cartPrices = [1500, 800, 2200,450, 1000];
let total = cartPrices.reduce(function(acc, currentPrice) {
    return acc + currentPrice;
}, 0);
console.log(total)
// The arrow function method
let grandTotal = cartPrices.reduce((acc, price) => acc + price, 0);
console.log(grandTotal);

//The push, pop, shift and unshift
//push is used to add items to the end of an array.
let colors = ["pink", "red", "black"]
colors.push("yellow")
console.log(colors)

//pop removes the last element from an array.
let lastCol = colors.pop()
console.log(lastCol)

//shift removes the first element from an array.
let firstCol = colors.shift()
console.log(firstCol)

//unshift adds elements to the start of an array.
let newLength = colors.unshift("purple")
console.log(newLength)