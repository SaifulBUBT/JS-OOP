function Student (name, age, department) {
    this.name = name;
    this.age = age;
    this.department = department;

    // this.introduce = function() {
    //     console.log(`Hi, I am ${this.name}`);
    //     console.log(`I am ${this.age} years old`);
    //     console.log(`I study in ${this.department}`);
    // }
}

Student.prototype.introduce = function() {
    console.log(`Hi, I am ${this.name}`);
    console.log(`I am ${this.age} years old`);
    console.log(`I study in ${this.department}`);
}


const student1= new Student('Alex', 20, 'CSE');
const student2= new Student('John', 22, 'ECE');

student1.introduce();
student2.introduce();


/******************/
function Car(brand, model, year, color) {
    this.brand = brand;    
    this.model = model;
    this.year = year;
    this.color = color;
}

Car.prototype.getCarDetails = function() {
    console.log(`Car Brand: ${this.brand}`);
    console.log(`Car Model: ${this.model}`);
    console.log(`Car Year: ${this.year}`);
    console.log(`Car Color: ${this.color}`);
}

const car1 = new Car("Toyota", "Corolla", 2024, "White");
const car2 = new Car("Honda", "Civic", 2023, "Black");
const car3 = new Car("BMW", "X5", 2025, "Blue");

car1.getCarDetails();
car2.getCarDetails();
car3.getCarDetails();