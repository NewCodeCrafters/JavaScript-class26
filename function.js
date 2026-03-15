// Home Assignment: Build a tip calculator with multiple functions (calculate tip, split bill, format currency)

//function to calculate tip

function calculateTip(billAmount, tipPercentage) {
  const tip = (billAmount / 100) * tipPercentage;
  return tip;
}
// function to split the bill among a number of people
function splitBill(billAmount, numberOfPeople) {
  const bill = billAmount / numberOfPeople;
  return bill;
}
// function to format the currency
function formatCurrency(billAmount, currency) {
  const formattedCurrency = currency + billAmount.toFixed(2);
  return formattedCurrency;
}

let billAmount = 100;
let tipPercentage = 15;
let numberOfPeople = 4;
let currency = "$";

const tip = calculateTip(billAmount, tipPercentage);
const totalBill = billAmount + tip;
const splitAmount = splitBill(totalBill, numberOfPeople);
const formattedTotalBill = formatCurrency(totalBill, currency);

console.log("Tip: " + formatCurrency(tip, currency));
console.log("Split Amount: " + formatCurrency(splitAmount, currency));
console.log("Total Bill: " + formattedTotalBill);
