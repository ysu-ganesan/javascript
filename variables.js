// variable declaration

let bookName;

// bookName = "Harry Potter";

// console.log(bookName);

// let bookAuthor = "J.K. Rowling" , bookPublisher = "Company";

// bookName = "Curse so dark and lonely";

// console.log(bookName);


let student, name;

name = "vaishu";

student = name;

console.log(name);



//let - block scoped , cannot be re-declared in the same scope- can reassign values
//var - funtion scoped , can be re-declared, hoisted
//const - block scoped, cannot re assign, must initialize immediately(not a rule - hard-coded values - must be caps)

const UNAME = "ysu";
const PWD  = "$1%5&6";

const DATE_OF_BIRTH = '4-10-2000';
const age = calAge(DATE_OF_BIRTH);

console.log(age)