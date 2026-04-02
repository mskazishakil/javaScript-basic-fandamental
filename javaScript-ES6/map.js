const products = [
  { name: "Laptop", price: 999 },
  { name: "Smartphone", price: 499 },
  { name: "Tablet", price: 299 },
];

const productNames = products.map((product) => product.name);

console.log(productNames); // Output: ["Laptop", "Smartphone", "Tablet"]