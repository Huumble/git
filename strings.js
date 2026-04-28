//Length of a string
let stringText = "This is a class on string methods"
console.log(stringText.length)

//touppercase() and tolowercase()
let capitalLetter = (stringText.toUpperCase())
let smallLetter = (stringText.toLowerCase())
console.log(smallLetter)
console.log(capitalLetter)

//trim() trimstart() and trimed()
let str  = "   Hello, World!   "
let trimmedStr = str.trim()
let frontTrimmedStr = str.trimStart()
let endTrimmedStr = str.trimEnd()
console.log(trimmedStr)
console.log(frontTrimmedStr)
console.log(endTrimmedStr)

let signupName = "  Esther"
let signinName = "Esther"

if((signupName.trim()) === signinName){
    console.log("Welcome back, Esther!")
}else {
    console.log("Invalid login info")
}
//Note: signupName; this is called a camel casing
// while, signup_name is called a snake casing

//indexof() and includes()
// These are called search methods.
// Indexof() tells you the location of a charaacter you are searching for in a string..
// For example:
let userEmail = "solomon.essien@gmail.com"
let emailIndex = userEmail.indexOf("@")
console.log(emailIndex)

//While includes() tels you if th character you are searching for is included in the string.
// its result shows as a boolean..(true or false)... For example
let email = userEmail.includes("west")
console.log(email)

//startsWith() and endsWith()
// This tells you if a string starts and ends with a specific piece of text.
// Also returns as a boolean... e.g
let userName = "techcrush Solomon 7"
let start = userName.startsWith ("techcrush")
console.log(start)

let end = userName.endsWith("8")
console.log(end)

// Slice and Substring
let testString = "My name is Solomon"
let slicedString = testString.slice(11)
let substringString = testString.substring(0, 8)
console.log(slicedString)
console.log(substringString)

//replace AND replaceAll
//replace swaps text inside the string. replace only changes the first match it finds while replaceAll changes every match it finds.
let text = "Solomon is a techie. Solomon loves coding and Solomon loves music";
let replacedText = text.replace("Solomon", "He")
let replaceAllText = text.replaceAll("Solomon", "He")
console.log(replacedText)
console.log(replaceAllText)

const phoneNumber = "09068350323"
console.log(phoneNumber.replace("68350", "*****"))

//split
// This breaks a string into an array of smaller strings by cutting it wherever it finds the seperator you give it.
const sentence = "LANGUAGES: JavaScript, Python, Java, C++"
let splitSentence = sentence.split(",")
console.log(splitSentence)