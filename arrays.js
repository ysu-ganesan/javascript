//array

// let veggies = new Array();
let veggies = [];
veggies = ['carrot', 45 , {name : 'ysu' , age : 25}, function add(a,b){ return a+b} , 'beans'];

// console.log(veggies[2].age);
console.log(veggies[3](1,3));

// veggies.push("onion");

veggies.unshift("onion");
console.log(veggies);
veggies.pop();
console.log(veggies);


// Array
let veges = ['carrot', 'beetroot', 'pumkin'];

for (vege of veges) {
    console.log(vege);
}

console.log(veges.length);

for (let i=0; i<veges.length ; i++){
    console.log(veges[i]);
}