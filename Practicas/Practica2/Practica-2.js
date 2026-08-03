
class Vehicle {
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


const v1 = new Vehicle("Truck", 0);
const v2 = new Vehicle("Scooter", 0);
// Vehicle.prototype todavía no tiene honk

Vehicle.prototype.honk = function () {
  console.log(`${this.make} honks!`);
};

v1.honk();
v2.honk();


