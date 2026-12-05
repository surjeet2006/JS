const score = 400
console.log(score)  // 400 

const balance = new Number(100)
console.log(balance)  //[Number: 100]

console.log(balance.toFixed(2))  // 100.00

const n = 123.8966
console.log(n.toPrecision(4))  // 123.9

// 1.First 4 significant digits: 123.9
// 2.Next digit is 9, so round up.
// 3.Result: 123.9

console.log(n.toFixed(2))  // 123.90

// JavaScript looks at the digit immediately after the last digit you want to keep.
// If that digit is 5 or greater → rounds up.
// If that digit is less than 5 → keeps the previous digit unchanged.

const num = 10000000
console.log(num.toLocaleString('en-IN')) // 1,00,00,000

//Number.MAX_SAFE_INTEGER  ==> 9007199254740991  ==> largest integer that JavaScript can represent and compare accurately without losing integer precision.
console.log(Number.MAX_SAFE_INTEGER + 1); // 9007199254740992
console.log(Number.MAX_SAFE_INTEGER + 2);  // 9007199254740992

//Notice that adding 1 and adding 2 produce the same result in this example.
//Why? JavaScript cannot reliably distinguish all integers beyond the safe integer limit.


// Number.MAX_VALUE  ==> 1.7976931348623157×10^308
// Number.MIN_VALUE  ==> 5×10^(-324)

// Important: Number.MIN_VALUE is NOT the most negative number. It is the smallest positive number.

// For the most negative finite number, use:
console.log(-Number.MAX_VALUE); 



//########################## Math ##################################

console.log(Math)  // run on console to know more about its method

console.log(Math.abs(-4))  // 4
console.log(Math.round(7.4))  // 7 and 7.8 --> 8

console.log(Math.floor(4.8)) // 4
console.log(Math.ceil(4.2))  // 5

console.log(Math.pow(4,2))  // 16
console.log(Math.sqrt(144))  // 12
console.log(Math.min(5,9,3,19))  // 3
console.log(Math.max(5,9,3,19))  // 19

console.log(Math.random()) // random value b/w (0 & 1), zero is included 
console.log(Math.floor(Math.random()*(120-100))+100)  // random value --> 100 t0 120(exclude)

/*
Math.floor(Math.random() * (max - min + 1)) + min; (inclusive of max)

Math.floor(Math.random() * (max - min)) + min;  (exclusive of max)


How it works:
    Math.random() returns a number in the range 0 (inclusive) to 1 (exclusive).
    Multiplying by (max - min) scales the range.
    Adding min shifts it to start at the desired minimum.
    Math.floor() converts it to an integer.
*/