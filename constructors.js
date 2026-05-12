// // let a ={
// //     name : 'ysu',
// // };

// function User(b){
//     //this = {};
//     this.name = 'code io';
//     //return this;
// }
// // let a = new User('ganesh');
// let a = new User;
// // let c = new User('anush');

// // console.log(a, c);

// console.log(a);


function User(){
    this.name = 'vaishu';
    this.age = function(){
        return 23;
    }
}

let ysu = new User();

console.log(ysu.age());

function Add(){
    this.a = 5;
    this.b = 10;
    this.add = function(c){
        return this.a+this.b+c;
    }
}

let sum = new Add();
console.log(sum.add(4));