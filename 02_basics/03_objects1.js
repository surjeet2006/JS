// 1. singleton object : object that has only one instance throughout an application.


// 2. Creating an object using an object literal

const sym = Symbol("Key1")  // imp* for interview point

const jsUser = {
    name: "Surjeet",
    "last name": "Verma",
    [sym]: "mykey1",
    age: 19,
    location: "Gkp",
    email: "user@gmail.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Tuesday"]
}

// console.log(jsUser.email)
// // console.log(jsUser.last name)  // Not allowed
// console.log(jsUser["last name"])
// console.log(jsUser["location"])
// console.log(jsUser[sym])


// jsUser.email = "raaz@gmail.com"  // overwrite
// Object.freeze(jsUser) // freeze the object --> no change can be done 
// jsUser.email = "surjeet@gmail.com" // no change
//console.log(jsUser)

// adding function to object
jsUser.greet = function(){
    console.log("Hello JS user")
}

jsUser.greetTwo = function(){
    console.log(`Hello JS user ${this.name}`)
}

jsUser.greet()  // Hello JS user
jsUser.greetTwo()  // Hello JS user Surjeet


// Comparing object literals
const obj1 = {
    name: "Surjeet"
};

const obj2 = {
    name: "Surjeet"
};
console.log(obj1 == obj2);  // false
console.log(obj1 === obj2); // false ==> Because both objects have different references in memory.
// In JavaScript, objects and arrays are compared by their reference, not by their content.

// But in a Singleton pattern:
// console.log(obj1 === obj2); // true


// Object.create : is a built-in JavaScript method used to create a new object with a specified prototype object.

const user = {
    name: "Surjeet",
    age: 25,
    greet: function () {
        console.log("Hello " + this.name);
    }
};

const obj = Object.create(user);

console.log(obj.name); // Surjeet
console.log(obj.age);  // 25
obj.greet(); // Hello Surjeet

// user is the prototype of obj.
// obj inherits properties and methods from user.
// Properties are accessible through the prototype chain.


// Adding your own property
obj.course = "B.Tech"
console.log(obj.course) // B.Tech

console.log(obj.hasOwnProperty("name"));  // false ==> Because name belongs to the prototype (user), not directly to obj.
console.log(obj.hasOwnProperty("course"));  // true


// Creating an object with null prototype
const object = Object.create(null);  // Creates an object without a prototype
object.name = "Raaz"
console.log(object.name) // Raaz
console.log(Object.getPrototypeOf(object)); // null