// var : no reasons to use var ..............

var name = "John";

name = "Doe"; 
// console.log(name)

// let : allow it to reassign.............

let age = 30;

age =age + 31; 
// console.log(age)


// const :do not allow it to reassign.................

const number = [1,2,3,4,5];
// number[0] = 10; 
number.push(6);

console.log(number)