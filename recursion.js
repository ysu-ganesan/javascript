// recursive function

// base case
// update statment
// recursive call


//5 => 5*4*3*2*1 = 120
function factorial(n) {
    if (n == 0) { return 1; }  // base case
    return n * factorial(n - 1); //recursive call // update statement is (n-1)
}

console.log(factorial(5));


function add(a){
    if(a == 1) { return 1; }
    return a + add(a-1);
}

console.log(add(5));