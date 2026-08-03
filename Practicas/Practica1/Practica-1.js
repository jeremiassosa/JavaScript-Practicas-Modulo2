// function Vehicle(make, speed){
//     let vehicle = {};
//     vehicle.make = make;
//     vehicle.speed = speed;
//     vehicle.accelerate = accelerate;
//     vehicle.accelerate = function (amount){
//         this.speed += amount;
//     };
//     return vehicle;
// }

class vehicle {
    constructor(make, amount){
        this.make = make;
        this.speed = amount;
    }
    accelerate(amount){
        this.speed += amount;
        return this.speed;
    }
    break(amount){
        this.speed -= amount;
        return this.speed;
    }
}
const baruamovil = new vehicle('BaruaMovil', 30);
const giomovil = new vehicle('Truck', 30);
console.log(baruamovil);
baruamovil.accelerate(230);
console.log(baruamovil);
baruamovil.break(230);
console.log(baruamovil);
console.log(giomovil.speed === baruamovil.speed)





