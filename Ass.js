//ASSIGNMENT: Imagine you ae building a website ehere students register for a coding bootcamp. You need to store each student's details in JavaScript. Here is how you would use variables, data types and operators:
// const studentName = "Amara Johnson"; //String; will not change
// const courseTitle = "Javascript basics"; // String; will not change
// let weeksCompleted = 0; // Number: will increase
// let totalScore = 0; //Number: will increase
// let isEnrolled = true; //Boolean: yes she enrolled
// const courseFee = 50000; //Number in Naira

// console.log(studentName)
// console.log(courseTitle)
// console.log(weeksCompleted)
// console.log(totalScore)
// console.log(isEnrolled)
// console.log(courseFee)

// //After 1 week:
// weeksCompleted = weeksCompleted + 1;
// totalScore = totalScore + 85; 
// console.log(weeksCompleted)
// console.log(totalScore)

//ASSIGNMENT
// Given this string:
//const msg = "  Hello, WORLD!  ";
// Do the following (write code) :
// 1. Remove extra spaces.
// 2. Check if it starts with "Hello"
// 3. Check if it starts with "WORLD"
// 4. Convert to lowercase.
// 5. Find position of "WORLD"
// 6. Replace "WORLD!" with "Nigeria"
// 7. Replace all "L" with "1"
// 8. Get characters from position 3 to 8

//SOLUTION
const msg = "  Hello, WORLD!  "
//No.1 
let trimMsg = msg.trim()
console.log(trimMsg)
//No 2
let startmsg = msg.startsWith("Hello")
console.log(startmsg)
//No 3
let endmsg = msg.endsWith("WORLD!")
console.log(endmsg)
// No 4
let lowermsg = msg.toLowerCase()
console.log(lowermsg)
//No 5 
let indexmsg = msg.indexOf("WORLD!")
console.log(indexmsg)
//No 6
let replacemsg = msg.replace("WORLD!", "Nigeria")
console.log(replacemsg)
//No 7
let replaceAllMsg = msg.replaceAll("l", "1")
console.log(replaceAllMsg)
//No 8
let slicemsg = msg.slice(3, 8)
console.log(slicemsg)