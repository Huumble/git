// //if-else statements
let userAge = 17;
if (userAge >= 18){
    console.log("Welcome to club 9ja")
}else {
    console.log("Sorry, you are not allowed to enter")
}

if (userAge >= 18){
    console.log("Accepted")
    }else {
        console.log("Denied")
    }

    //else-if if statements
    let gender = "Male"
    if (gender === "Female"){
        console.log("Welcome to the female section")
    }else if (gender === "Male"){
        console.log("Welcome to the Male section")
    }else if (gender === "other"){
        console.log("Welcome to other section")
    }else {
        console.log("We have no place for you")
    }

    let username = "solomon"
    let password = "help"

if (username === "solomon" && password === "help"){
    console.log("Login accepted")
}else if (username === "solomon" || password === "help"){
    console.log("username or password is correct")
}else{
    console.log("password failed")
}

//Voters
let voter = 18
if (voter >= 18){
    console.log("Eligible")
}else{
    console.log("Ineligible")
}