// function declaration 

function add (num1, num2){
    return num1 + num2;
}
const sum = add(5, 10);
console.log(sum)

// function expression

const add2 = function(num1, num2){
    return num1 + num2;
}
const sum2 = add2(5, 10);
console.log(sum2)


// arrow function
const add3 = (num1,num2) =>{
    return num1 + num2;

}
const sum3 = add3(5, 10);
console.log(sum3)