let score = "123abc"

console.log(typeof score)  // string

let valueInNumber = Number(score)

console.log(typeof valueInNumber)  // number
console.log(valueInNumber)  //NaN

console.log( typeof Number(null))  // number
console.log(Number(null))  // 0

console.log(typeof Number(undefined)) //number
console.log(Number(undefined)) // NaN

console.log(Number(true)) // 1
console.log(Number(false)) // 0

console.log(String(33)) // 33
console.log(typeof String(33)) //string

let isLoggedIn = 1
let booleanIsLoggedIn = Boolean(isLoggedIn)

console.log(booleanIsLoggedIn) // true

console.log(Boolean(""))  // false
console.log(Boolean("surjeet"))  // true


// *************************Operation************************************

console.log("hello" + " surjeet") // hello Surjeet

console.log("1" + 2)  // 12
console.log(1 + "2")  // 12
console.log("1" + 2 + 2)  // 122 => left to right operation

console.log(1 + 2 + "2")  // 32 


console.log("1" * 2);  // 2 (number)
console.log("1" / 2);  // 0.5 (number)
console.log("1" % 2);  // 1 (number)
console.log("2" ** 3); // 8 (number)

//This automatic type conversion is called Implicit Type Coercion.

/*
1. In JavaScript, the + operator performs either addition or string concatenation.
   When one operand is a string, JavaScript converts the other operand to a string and concatenates them.

2. JavaScript automatically converts types during operations. This is called Type Coercion.

3. Remember: + can concatenate strings, whereas -, *, and / generally convert numeric strings into numbers.

*/

