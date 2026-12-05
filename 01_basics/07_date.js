// #Date

let date = new Date()  // current date and time

// console.log(date.toString())  // Thu Aug 06 2026 06:47:48 GMT+0000 (Coordinated Universal Time)
// console.log(date.toDateString())  //Thu Aug 06 2026
// console.log(date.toISOString())   // 2026-08-06T06:50:40.684Z
// console.log(date.toLocaleString())  // 8/6/2026, 6:50:40 AM
// console.log(date.toLocaleDateString())  // 8/6/2026
// console.log(date.toJSON())  // 2026-08-06T06:54:03.673Z

console.log(typeof date)  // object

let myDate = new Date("2023-01-30")
//let myDate = new Date("01/30/2023")
//let myDate = new Date("Jan 30 2023")
//let myDate = new Date(2023, 0, 30)
//let myDate = new Date(2023, 0, 30, 5, 3) //date & time
//console.log(myDate.toDateString())  // Mon Jan 30 2023

// new Date(year, month, day, hours, minutes, seconds, milliseconds);  // date --> 0 based index

// Week day 
const weekday = date.toLocaleDateString("en-IN", {
    weekday: "long"
});
console.log("Today is :",weekday);  // Today is : Saturday


// #Time
let timeStamp = Date.now()
console.log(timeStamp)  // time in milisecond from 1 jan 1970 (unix epoch)
console.log(myDate.getTime())  // 1675036800000

console.log(date.toTimeString())  // 16:09:07 GMT+0530 (India Standard Time)
console.log(date.toLocaleTimeString)  // 4:10:43 pm


// Difference between two dates 

const today = new Date("2026-12-05");
const eventDate = new Date("2026-12-15");

const difference = eventDate - today;

const days = difference / (1000 * 60 * 60 * 24); 

console.log(days); // 10


// 1000 * 60 * 60 * 24  --> represents milliseconds in one day.


/*
UTC stands for Coordinated Universal Time.
    It is the international time standard used as a common reference for calculating time around the world.
    Think of UTC as the zero point of time zones.


2026-12-05T09:30:00.000Z

Part               Meaning
2026-12-05         Date
T                  Separates date and time
09:30:00           Time
.000               Milliseconds
Z                  UTC Time zone

India's time zone is : IST = UTC + 5 hours 30 minutes
*/