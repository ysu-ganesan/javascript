let year = 1900;

// divisible by 4
// divisible by 100 ? divisible by 400

if (year % 4 == 0) {
    if (year % 100 == 0) {
        if (year % 400 == 0) {
            console.log("Leap year");
        }
        else {
            console.log("not a leap year");
        }
    }
    else {
        console.log("leap year");
    }
}
else {
    console.log("not a leap year");
}