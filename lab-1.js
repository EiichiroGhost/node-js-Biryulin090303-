const fruits = [
    ["apple", 2.5],
    ["banana", 1.8],
    ["orange", 3.0]
];
function totalCost(items) {
    let sum = 0;
    for (const[, price] of items) {
        sum +=price;
    }
    return sum;
}
console.log(totalCost(fruits));
