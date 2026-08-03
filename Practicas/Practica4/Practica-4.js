class Animal {
  constructor(name, energy) {
    this.name = name;
    this.energy = energy;
  }
  eat(amount) {
    this.energy += amount;
    return console.log(`${this.name} ${this.energy}`);
  }
  sleep(length) {
    this.energy += length;
    return console.log(`${this.name} ${this.energy}`);
  }
  play(length) {
    this.energy -= length;
    return console.log(`${this.name} ${this.energy}`);
  }
}



class Dog extends Animal {
  constructor(name, energy) {
    super(name, energy);
  }
  play(length) {
    super.play(length);
    return console.log(`${this.name} ${this.energy}`);
  }
}



console.log(Object.getPrototypeOf(Dog.prototype) === Animal.prototype)


const rex = new Dog("Rex", 8);
console.log(rex .play(3));