// //slice and substring
// let str = "coding is fun"

// //extract the word "coding" from the string above
// let subStr = str.substring(0, 6)
// console.log(subStr)

// //extract the word "fun" from the string above
// let fun = str.slice(-3)
// console.log(fun)

// //extract the word "is" from the string above
// let is = str.slice(7, 9)
// console.log(is)

// //split
// const colors = "red,green,blue"
// const comma = colors.split(",")
// console.log(comma[1])
// //to join
// const join = comma.join("-")
// console.log(join)

// const url = "/api/v1/users";
// const slash = url.split("/")
// console.log(slash[2])

// //extract esther using the split method
// const matricNumber = "TECHCRUSH-ESTHER-2026"
// const splitMatric = matricNumber.split("-")
// console.log(splitMatric[1])

// const email = "test@school.edu"
// const username = email.split("@")
// console.log(username[0])

//Q1: using the map method, create a new array where each number is doubled.
const numbers = [1, 2, 3, 4, 5];

//Q2: return scores greater than or equal to 300
const scores = [250, 300, 350, 200, 400, 180, 160];

//Q3: get the sum of all the items in the array.
const sum = [2000, 3000, 400, 100, 600];

//Q4: add "green" to the end of the array and remove "red" from the array.
const colors = ["blue", "yellow", "red"];

//Q1 answer
let doubled = numbers.map(number => number * 2 );
console.log(doubled)

//Q2 answer
let passScores = scores.filter(scores => scores >= 300);
console.log(passScores)

//Q3 answer
let add = sum.reduce((acc, mainPrice) => acc + mainPrice, 0)
console.log(add)

//Q4 answer
let lit = colors.push ("green")
let shift = colors.pop ()

console.log(lit)
console.log(shift)