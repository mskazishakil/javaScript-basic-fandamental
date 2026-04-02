const products = [
  { name: "Laptop", price: 999 },
  { name: "Smartphone", price: 499 },
  { name: "Tablet", price: 299 },
];

products.forEach((product) => {
  console.log(`Product: ${product.name}, Price: $${product.price}`);
});