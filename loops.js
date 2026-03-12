//while, do-while, for
// - initialization, validation, updation
//printing 1 to 10 using while loop
let num = 11;

while (num <= 10) {
    console.log(num);
    num++;
}
console.log("While loop ended");

console.log("---------------------------------");

do {
    console.log(num);
    num++;
} while (num <= 10);
console.log("Do-while loop ended");

console.log("---------------------------------");

for (let num = 1; num <= 10; num++){
    console.log(num);
}
console.log("For loop ended");