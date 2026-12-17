class Animal {
    constructor(name) {
        this.name = name;
    }

    eat() {
        console.log(`${this.name} is eating.`);
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }

    bark() {
        console.log(`${this.name} is barking.`);
    }
}

const dog1 = new Dog('Buddy', 'Golden Retriever');
dog1.eat();
dog1.bark();



/*********Example Usage***** */
class Vehicle {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }

    start() {
        console.log(`${this.brand} is starting.`);
    }
}

class Car extends Vehicle {
    constructor(brand, year, model) {
        super(brand, year);
        this.model = model;
    }

    showDetails() {
        console.log(`Brand: ${this.brand}, Year: ${this.year}, Model: ${this.model}`);
    }
}

const car1 = new Car('Toyota', 2025, 'Land Cruiser');
car1.start();
car1.showDetails();

console.log(car1 instanceof Car); // true
console.log(car1 instanceof Vehicle); // true