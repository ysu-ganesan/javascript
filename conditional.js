let person;
let age = 18;


if (age >= 18){
    person = 'adult';
}
else if (age > 12){
    person = 'teenager'
}
else{
    person = 'child';
}

console.log(person);

person = (age >= 18)? 'can vote' : 'cannot vote';

console.log(person);