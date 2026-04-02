const num = [1, 2, 3, 4, 5];

// for of loop
for (const n of num) {
  console.log(n);
}

// for in loop
const person = {
  name: "John",
  age: 30,
  city: "New York"
};
for (const key in person) {
  console.log(`${key}: ${person[key]}`);
    // console.log(key);

}