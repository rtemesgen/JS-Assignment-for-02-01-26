//Coursework 3: KGL Analytics and Reporting System
//Part A: Higher Order Functions - Data Transformation

let procurementRecord = [
   
    {
        id: Math.floor(Math.random() * 9000) + 1000,
        dealerName: "Mark",
        produceType: "Beans",
        tonnageInKgs: 1500,
        costInUgx: 750000,
        procurementDate: new Date("2025-01-05").toLocaleDateString()
    },
    {
        id: Math.floor(Math.random() * 9000) + 1000,
        dealerName: "Alice",
        produceType: "Maize",
        tonnageInKgs: 2000,
        costInUgx: 1200000,
        procurementDate: new Date("2025-01-06").toLocaleDateString()
    },
    {
        id: Math.floor(Math.random() * 9000) + 1000,
        dealerName: "John",
        produceType: "Rice",
        tonnageInKgs: 1000,
        costInUgx: 500000,
        procurementDate: new Date("2025-01-07").toLocaleDateString()
    },
    {
        id: Math.floor(Math.random() * 9000) + 1000,
        dealerName: "Grace",
        produceType: "Wheat",
        tonnageInKgs: 900,
        costInUgx: 950000,
        procurementDate: new Date("2025-01-08").toLocaleDateString()
    },
    {
        id: Math.floor(Math.random() * 9000) + 1000,
        dealerName: "Peter",
        produceType: "Sorghum",
        tonnageInKgs: 1300,
        costInUgx: 600000,
        procurementDate: new Date("2025-01-09").toLocaleDateString()
    },
    {
        id: Math.floor(Math.random() * 9000) + 1000,
        dealerName: "Mary",
        produceType: "Soybeans",
        tonnageInKgs: 1600,
        costInUgx: 800000,
        procurementDate: new Date("2025-01-10").toLocaleDateString()
    }
];

let newProcurementRecord = procurementRecord.map(record => ({
        ...record, 
        costPerKg: (record.costInUgx / record.tonnageInKgs).toFixed(2)
    })
);
let validTonnage = newProcurementRecord.filter(record => record.tonnageInKgs >= 1000);
console.log(
    "Procurements More Than 1000kg: " , validTonnage,
    "Number of Valid Procurements:", validTonnage.length
)

let totalTonnage = procurementRecord.reduce((sum, record) => sum + record.tonnageInKgs, 0);

let totalCost = procurementRecord.reduce((sum, record) => sum + record.costInUgx, 0);

console.log(`Total  Tonnage Procured: ${totalTonnage} kgs`);
console.log(`Total Cost of Procurement: UGX ${totalCost}`);

//Part B: Sets for Unique Data Management
function getUniqueDealers(records) {
     let dealerSet = new Set(records.map(record => record.dealerName));
    
    return Array.from(dealerSet);

}
let uniqueDealers = getUniqueDealers(procurementRecord);
console.log("Unique Dealers:", uniqueDealers);

const authorizedRoles = new Set(['Manager', 'Director']);
function isAuthorizedForProcurement(userRole) {
    return authorizedRoles.has(userRole);
}
console.log("Manager authorized:", isAuthorizedForProcurement('Manager'));  
console.log("Director authorized:", isAuthorizedForProcurement('Director')); 
console.log("Sales Agent authorized:", isAuthorizedForProcurement('Sales Agent'));

//Part C: Maps for Price Management
let kglPriceList = new Map([
    ['Beans', 5500],
    ['Grain Maize', 4800],
    ['Cow peas', 6000],
    ['G-nuts', 7200],
    ['Soybeans', 5800]
]);

function calculateSaleTotal(produceName, tonnageInKgs) {
   let pricePerKg = kglPriceList.get(produceName);
    if (pricePerKg === undefined) {
        return "Price not found";
    }
     return pricePerKg * tonnageInKgs;

}
console.log("Beans Sale:", calculateSaleTotal('Beans', 1000));       
console.log("Grain Maize Sale:", calculateSaleTotal('Grain Maize', 500)); 
console.log("Cow peas Sale:", calculateSaleTotal('Cow peas', 200));  
console.log("Rice Sale:", calculateSaleTotal('Rice', 300));   
console.log("Cassava Sale:", calculateSaleTotal('Cassava', 100));     

for (let [produce, price] of kglPriceList) {
    console.log(`Produce: ${produce}, Price per Kg: ${price} UgX`);
}
let highestPrice = Array.from(kglPriceList.values())
    .reduce((max, current) => current > max ? current : max, 0);

console.log(`Highest Price in the Map: ${highestPrice} UgX`);
