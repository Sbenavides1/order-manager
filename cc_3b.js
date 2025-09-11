// Coding Challenge 3b

// Model the Inventory
let inventory = [
    {sku: "SKU-0001", name: "HOODIES", price: 42.00, stock: 25},
    {sku: "SKU-0002", name: "SHIRTS", price: 25.00, stock: 50},
    {sku: "SKU-0003", name: "JEANS", price: 52.00, stock: 55},
    {sku: "SKU-0004", name: "SHOES", price: 58.00, stock: 10},
];

// Summary of Products
// SKU-0001: HOODIES | $42.00 | Stock: 25
inventory.forEach(obj => console.log(`${obj.sku}\t|\t${obj.name}`))

// Manage Inventory Changes
// Adding new product
inventory.push({sku: "SKU-0005", name: "HATS", price: 20.00, stock: 30});
console.log(inventory);

// Updating stock of an existing product

