/*Coursework 1: KGL Data Validation System
Part A: Variable Declaration and Type Checking*/

// we are using const because company name will not change 
const companyName = "Karibu Groceries LTD";

//we are using let because this variables below might change in future
let minimunTonnage = 1000;
let isOperational = true;
let managerName = "";
let closedBranches = null;
console.log(
     typeof companyName,
     typeof minimunTonnage,
     typeof isOperational,
     typeof managerName, 
     typeof closedBranches);

//Part B: String Manipulation and Validation
let dealerNameInput = "  james BOND ";
cleanDealerName = dealerNameInput
.trim()
.toLowerCase()
.replace(/\b\w/g, c => c.toUpperCase());
console.log(`Cleaned Dealer Name: "${cleanDealerName}"`);

//validation check
if (cleanDealerName.length >=2 && cleanDealerName != "") {
    console.log("Valid Dealer Name")
}else {
    console.log("Invalid Dealer Name")

}
//Part C: Conditional Logic and Business Rules
let userRole= 'Sales Agent';
let procurementTonnage =1500;
let produceType = 'Beans'
let costInUgx = '50000'

let cost = Number(costInUgx)

if (userRole === 'Sales Agent') {
    console.log('Error: Sales Agents cannot record produce entries.')
}
else if (procurementTonnage <= 1000) {
    console.log('Error: Tonnage must be more than 1000kg')  
}
else if(cost<= 10000){
    console.log('Error: Cost must be at least 5 digits.')
}else {
    console.log('All checks passed')
}
if (cost >= 10000 && procurementTonnage >= 1000){
    console.log('Procurement record valid')
}else{
    console.log('Procurement record invalid')
}

//Part D: Arrays and Produce Management
let kglProduce = ['Beans', 'Grain Maize', 'Cow peas', 'G-nuts', 'Soybeans']
kglProduce.push( 'Green Peas')
let soldItem = kglProduce.shift();
let hasGnuts = kglProduce.includes('G-nuts');

console.log('Sold Item:', soldItem, '\n',
     'Updated Produce List:', kglProduce, '\n',
     'Has G-nuts:', hasGnuts, '\n',
     'Total Produce Count:', kglProduce.length);

branch2Produce = ['Maize', 'Beans']
let allProduce = kglProduce.concat(branch2Produce);
console.log('All Produce from both branches:', allProduce);

