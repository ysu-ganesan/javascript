let a = 12, b = 24;

function calcSum(var1, var2 = 3) {
    let c = (var1 + var2 * var2 / var1) * var2;
    return c;
}

// operation(a, b);
console.log(calcSum(2, 4));


a = 9;

let oddOrEven = (num) => {
    if (num % 2 === 0) {
        return "Even";
    }
    return "Odd";

}

// let oddOrEven = oddEven;

console.log(oddOrEven(3));

function operation(op, a, b) {
    return op(a, b);
}

let add = (a, b) => a + b;

function sub(a, b) {
    return a - b;
}

console.log(operation(add, 2, 3));
console.log(operation(sub, 2, 3));

let x5 = (n) => 5*n;
console.log(x5(3));