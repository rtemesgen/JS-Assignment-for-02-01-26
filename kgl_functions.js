/*Coursework 2: KGL Inventory Processing System 
Part A: Function Implementation */

function calculateProcurementCost(tonnageInKg, pricePerKg) {
  if (
    typeof tonnageInKg !== "number" ||
    typeof pricePerKg !== "number" ||
    tonnageInKg <= 0 ||
    pricePerKg <= 0
  ) {
    return "Invalid Input";
  }
  return tonnageInKg * pricePerKg;
}
console.log(calculateProcurementCost(50, 2));

//arrow function to validate buyer name
const validateBuyerName = (buyerName) => {
    if (buyerName.length >= 2 && buyerName !== '' ) {
        return true;  
    } 
    return false;
}
console.log(validateBuyerName("r")); 

//user role authorization function
function checkUserAuthorization(role) {  
    switch (role) {
        case 'Manager':
            return "procurement_and_sales";
        case 'Sales Agent':
            return "sales_only";
        case 'Director':
            return "view_aggregations";
        default:
            return "unauthorized";
    }  
}
console.log(checkUserAuthorization('Manager'))

//Part B: Object Creation and Manipulation
function createSalesRecord(produceName, tonnage, buyerName, amountPaid) {
return {
id: Math.floor(Math.random() * 9000) + 1000,
produceName : produceName,
tonnageInKgs: tonnage,
buyerName: buyerName,
amountPaid: amountPaid,
saleDate: new Date(),
isCreditSale: false
  };
}
let saleRecord = createSalesRecord('Beans', 1500, 'Alice', 750000);
//updating object properties
saleRecord.branch = "Maganjo";
saleRecord.isCreditSale = true;
saleRecord["dueDate"] = new Date(
    saleRecord.saleDate.getTime() + (7 * 24 * 60 * 60 * 1000)
);
saleRecord.saleDate = saleRecord.saleDate.toLocaleDateString();
saleRecord.dueDate = saleRecord.dueDate.toDateString();
console.log(saleRecord);
console.log(Object.keys(saleRecord));

for (let prop in saleRecord) {
    console.log(`Property: ${prop}, Value: ${saleRecord[prop]}`);
}

//Part C: Loop Implementation and Data Processing
let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];
let totalTonnage = 0;
for (let i = 0; i < weeklyTonnage.length; i++) {
    totalTonnage += weeklyTonnage[i];
}
let averageTonnage = totalTonnage / weeklyTonnage.length;
let roundTonnage = averageTonnage.toFixed(2);
console.log("Total weekly tonnage:", totalTonnage);
console.log("Average daily tonnage:", roundTonnage);

let salesRecord = [
    createSalesRecord("Beans", 1500, "Alice", 750000),
    createSalesRecord("Maize", 2000, "John", 1200000),
    createSalesRecord("Rice", 1000, "Mary", 500000),
    createSalesRecord("Wheat", 1800, "Peter", 950000),
    createSalesRecord("Sorghum", 1300, "Grace", 600000)
];

console.log("Sales Records:" , salesRecord);
salesRecord[1].isCreditSale = true;
salesRecord[3].isCreditSale = true;
salesRecord[4].isCreditSale = true;

// Count credit sales using for...of and continue
let creditCount = 0;
for (let record of salesRecord) {
    if (record.isCreditSale !== true) {
        continue; 
    }
    creditCount++;
}

console.log("Total credit sales:", creditCount);


let inventory = [
    {name: 'Beans', tonnage: 500},
    {name: 'Maize', tonnage: 0},
    {name: 'G-nuts', tonnage: 300}
];

for (let item of inventory) {
    if (item.tonnage === 0) {
        console.log(`Manager Alert: ${item.name} is out of stock`);
        break; 
    }
}
