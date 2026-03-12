let a = 12;
let car = {
    name: "nixon",
    "brand": "honda",
    driveTrain: a + 'petrol,diesel,ev',
    price: 15,
    onRoadPrice(price) {
        return this.price + 2;
    }
};

console.log(car.onRoadPrice(11));
console.log(car.driveTrain);
console.log(car["brand"]);

car['modelYear'] = 2020;

console.log(car);
// delete car.price;

car['price'] = 20;
console.log(car);


let user = {
    name: "ysu",
    age: 25,
    height: 5.8
};

console.log(user.name);
user.name = 'ysu ganesh';

console.log(user.name);
// delete user['name'];


// console.log(user.name);

console.log('dob' in user);

for (key in user) {
    console.log(key + " : " + user[key]);
}



a = {
    name: "ysu",
    age: 25,
};
let b = a;

console.log(a, b);

b.age = 75;
console.log(a, b);

const a1 = {
    name: "ysu"
};

a1.name = "ysuganesh";

console.log(a1);


//garbage collection

a = null;
console.log(a);
