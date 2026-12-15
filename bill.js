// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
// work out each share here
const share = (bill - leftover) / friends;
const isEven = friends % 2 === 0;
const canPay = wallet >= share && bill > 0;
// Number("ten") returns NaN because "ten" is a word, not a numeric string.
console.log(Number("ten"));
console.log(bill);
console.log(friends);
console.log(isEven);
console.log(share);
console.log(leftover);
console.log(canPay);
