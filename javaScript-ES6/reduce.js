// Using reduce to total the numbers
// const numbers = [1, 2, 3, 4, 5];

// const total = numbers.reduce((accumulator, currentValue) => {
//   return accumulator + currentValue;
// }, 0);
// console.log("total:", total);


const numbers = [10, 20, 30, 40, 50];

const total = numbers.reduce((accumulator,currentValue)=> accumulator + currentValue, 0);

console.log("total:", total);