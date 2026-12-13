class Animal {
    makeSound() {
        console.log("Animal makes a sound.");
    }
}

class Dog extends Animal {
    makeSound() {
        console.log("Dog says: Woof Woof!");
    }
}

class Cat extends Animal {
    makeSound() {
        console.log("Cat says: Meow Meow!");
    }
}

class Cow extends Animal {
    makeSound() {
        console.log("Cow says: Moo!");
    }
}

const dog1 = new Dog();
const cat1 = new Cat();
const cow1 = new Cow();

dog1.makeSound();
cat1.makeSound();
cow1.makeSound();



/***************8 */
class Vehicle {
    start() {
        console.log("Vehicle is starting.");
    }
}

class Car extends Vehicle {
    start() {
        super.start();

        console.log("Car is ready to go!");
    }
}

const car1 = new Car();
car1.start();


/***************8 */
class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    calculateSalary() {
        return this.salary;
    }
}

class Manager extends Employee {
    constructor(name, salary, bonus) {
        super(name, salary);
        this.bonus = bonus;
    }

    calculateSalary() {
        return super.calculateSalary() + this.bonus;
    }
}

const manager1 = new Manager("Alice", 5000, 1000);
const employee1 = new Employee("Bob", 3000);

console.log(employee1.calculateSalary());
console.log(manager1.calculateSalary());



/********************8 */
class Shape {
    calculateArea() {
        console.log('Calculating shape area...');
    }
}

class Rectangle extends Shape {
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }

    calculateArea() {
        super.calculateArea();
        const area = this.width * this.height;
        console.log(`Rectangle Area: ${area}`)
    }
}

const rectangle1 = new Rectangle(10, 5);
rectangle1.calculateArea();