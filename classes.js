//object

// let user = {
//     name : 'ysu',
//     age : 23,
//     display : function(){}
// };

class User {
    // name = 'ysu';
    // age = 25;
    #name;
    #age;
    constructor(name , age){
        this.#name = name;
        this.age = age;
    }
    display(){
        console.log('name:', this.#name);
        return true;
    }

    get name(){
        return this.#name + " ganesh";
    }

    set name(name){
        this.#name = name;
    }

    get age(){
        return this.#age;
    }

    set age(age){
        this.#age = age;
    }
}


let ysu = new User('ysu', 25);
// ysu.display();


console.log(ysu.name);

console.log(ysu.age);