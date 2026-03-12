//factorial

let n = 5;
let ans = 1;

for (let i = 1; i <= 5; i++) {
    ans = ans * i;
}
console.log(ans);

console.log("---------------------------------");

ans = 1;
let i = 1;

while (i <= n) {
    ans *= i;
    i++;
}
console.log(ans);
console.log("---------------------------------");
//sum of n numbers

n = 4;
ans = 0;

for (let i = 1; i <= n; i++) {
    ans += i;
}
console.log(ans);

console.log("---------------------------------");

n = 6;
i = 1;
ans = 0;

while (i <= n) {
    ans += i;
    i++;
}
console.log(ans);

console.log("---------------------------------");


n = 4;
ans = 0;

for (let i = 1; i <= n; i++) {
    if (i == 2){
        continue; //try using break here and see the difference
    }
    ans += i;
}
console.log(ans);

console.log("---------------------------------");

