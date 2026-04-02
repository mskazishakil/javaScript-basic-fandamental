const products = [
  { name: "Laptop", price: 999 },
  { name: "Smartphone", price: 499 },
  { name: "Tablet", price: 299 },
];

// const expensiveProducts = products.filter((product) => product.price > 500);

// const affordableProducts = products.filter((product) => product.price <= 500);
const affordableProducts = products.filter((product) => product.name ===  "Smartphone");

// console.log("Expensive Products:", expensiveProducts);

console.log("Affordable Products:", affordableProducts); 
