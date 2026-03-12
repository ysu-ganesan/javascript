// logical ops in js
// - OR , - AND , - NOT , - NULL coalescing
//OR - ||
// 1-1 -1 
// 1-0-1
// 0-1-1
// 0-0-0
// AND - &&
// 1-1-1
// 1-0-0
// 0-1-0
// 0-0-0
// NOT - !
// 0-1
// 1-0
//- NULL coalescing - ??

console.log(0 || 1);
console.log(1 && 0);
console.log(!0);

console.log("--------------------------");

let age = 18;
let Gender = 'M';

if (age >= 21 || (age >= 18 && Gender === 'F')){
    console.log('eligible');
}
else{
    console.log('not eligible');
}

console.log("--------------------------");

let age2 = 19; //try = null
let current_age = age2 ?? 18;   
console.log(current_age);