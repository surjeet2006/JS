"use strict"; // treat all JS code as newer version 

// alert(3+3)  // Error-> we are using nodejs, not browser 


let name = "surjeet"
let age = 18
let isLoggedIn = false
let state;
/*
Datatypes:
    1. primitive type
        number
        bigint
        string => ""
        boolean => true/false
        null => standalone value
        undefined 
        symbol => unique

    2. Non-primitive type
        object
*/

console.log(typeof "Surjeet")
console.log(typeof age)
console.log(typeof undefined)  // undefined
console.log(typeof null)  // object

console.log(typeof Number)  // function ==> Number is a built-in JavaScript constructor.
console.log(typeof number)  // undefined 

/*
Here, number (with lowercase n) is an ordinary variable name.
If you haven't declared or assigned it, JavaScript considers it an undeclared identifier.

typeof handles undeclared identifiers specially and returns "undefined" instead of throwing a ReferenceError.
*/

// typeof {}  ==> "object"
// typeof []  ==> "object"
// typeof function(){} ==> "function"


/*
Interview point: null is a primitive value, but typeof null returns "object" due to a legacy bug in JavaScript.
The bug has been kept for backward compatibility, because changing it would break existing code.

typeof null === "object"  ==> true


undefined is a primitive type in JavaScript.
It represents a variable that has been declared but not assigned a value, or the absence of a value.
*/