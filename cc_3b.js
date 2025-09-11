// Coding Challenge 3b

// Model the Inventory
let inventory = [
    {sku: "SKU-0001", name: "HOODIES", price: 42.00, stock: 25},
    {sku: "SKU-0002", name: "SHIRTS", price: 25.00, stock: 50},
    {sku: "SKU-0003", name: "JEANS", price: 52.00, stock: 55}
    {sku: "SKU-0004", name: "SHOES", price: 58.00, stock: 10},
];

//Summary of Products
// SKU-0001: HOODIES | $42.00 | Stock: 25
inventory.forEach(obj => console.log(`${obj.sku}\t|\t${obj.name}`))
// SKU-0002: SHIRTS | $25.00 | Stock: 50
inventory.forEach(obj => console.log(`${obj.sku}\t|\t${obj.name}`))
// SKU-0003: JEANS | $52.00 | Stock: 55
inventory.forEach(obj => console.log(`${obj.sku}\t|\t${obj.name}`))
// SKU-0004: SHOES | $58.00 | Stock: 10
inventory.forEach(obj => console.log(`${obj.sku}\t|\t${obj.name}`))

