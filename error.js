//Error handling
try {
//code that might fail goes here
let result = 10 / 0;
undefinedFuncti(); //this will cause an error!
console.log("This line will not run");
}catch(error){
    // This runs only if something goes wrong.
    console.log("An error ocurred; " + error.name , error.message);
}

console.log("The program continues here.")

try {
let age = 25
console.log(age.length())
}catch(error){
    console.log("An error occured." + error.message)
}
// The finally block: this ALWAYS runs whether or not an error occurred. It is used to clean up tasks like closing a connection or showing a "loading done" message.
//Example
function loadUserData(userId) {
    console.log("starting to load data...");
    try {
        if (userId <= 0){
            throw new Error("user ID must be greater than 0");
        }
        console.log("Data loaded for user; " + userId);
    } catch(error) {
        console.log("Failed; " + error.message);
    } finally {
        console.log("Loading complete. Closing connection.");
    
    }
}
loadUserData(5);
loadUserData(-1);
// as h