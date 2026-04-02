const products = [
  { name: "Smartphone", price: 499 },
  { name: "Laptop", price: 999 },
  { name: "Tablet", price: 299 },
];
const expensiveProducts = products.find((product) => product.price > 5000);

console.log("Expensive Products:", expensiveProducts);