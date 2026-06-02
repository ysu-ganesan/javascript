const heart = [
"  **   **  ",
"****   ****",
"***********",
" ********* ",
"  *******  ",
"   *****   ",
"    ***    ",
"     *     "
];

let i = 0;

const interval = setInterval(() => {
    if (i < heart.length) {
        console.log("\x1b[31m" + heart[i]); // red color in terminal
        i++;
    } else {
        clearInterval(interval);
    }
}, 500);