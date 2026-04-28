//object
// This is a collection of related data stored as key-value pairs. Example:
let obj = {
    name : "Solomon",
    age : 22,
    profession : "Developer"
}
console.log(obj.name)
console.log(obj.age)

//object Destructuring is a shortcut for pulling out values from an object and storing them in separate variables.
let employee = {
    name : "Tunde Balogun",
    role : "Frontend Developer",
    salary : 450000,
    city : "Lagos"
}

let newName = employee.name
let newRole = employee.role

const {name, role, salary, city} = employee
console.log(name)
console.log(role)
console.log(salary)
console.log(city)

//how to rename while destructuring
let courses = {
    CSC401 : "Data Science",
    CSC402 : "Algorithm",
    CSC403 : "Operating Systems",
    CSC404 : "Database System"
}
let {CSC401 : CSC400} = courses
console.log(CSC400)

// The spread and rest operators
// they both make us of three dots (...) but they do opposite things depending on where you use them.
// spread opens up an array or object and spreads it's item out.
let profile = {name: "Ada", age: 22};
//copy and add new properties
let updatedProfile = {
    ...profile,
    city: "Abuja"
};
console.log(updatedProfile)

//rest collects the remaining items into a new array or object.
const {nombre, ...rest } = {
    name: "Emeka",
    age: 25,
    city: "Lagos"
};
console.log(name);
console.log(rest)

//Object Iteriration
const user = {
    name : "Solomon",
    password : "12345",
    isMale : true,
    city : "Lagos",
    age : 25
}

//for in
// for (let key in user){
//     console.log("these are the keys : " + key)
//     console.log("these are the values : " + user[key])
// }
console.log(Object.keys(user))
console.log(Object.values(user))
console.log(Object.entries(user))
console.log(user.toLowercase)