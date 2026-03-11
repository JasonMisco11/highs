let basePrice = 50;
let weight = 10;
let weightRate = 2.5;

let totalWeightCost = weight * weightRate;
let subTotal = basePrice + totalWeightCost;

console.log(subTotal);

let isExpress = true;
let hasDiscount = false;
let expressSurcharge = 20;

let finalTotal = subTotal;
finalTotal += expressSurcharge;

if(hasDiscount){
    finalTotal -= 15;
}
else{
    finalTotal += 5;
}

if(weight >= 20) {
    console.log("Heavy Package - Requires Team Lift");
}
else if(weight >= 10 && weight < 20){
    console.log("Medium package");
}
else{
    console.log("Light Package");
}