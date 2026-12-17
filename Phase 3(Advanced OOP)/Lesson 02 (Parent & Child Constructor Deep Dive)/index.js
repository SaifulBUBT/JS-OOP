class Animal {
    constructor(name) {
        this.name = name;
        console.log("Parent constructor called");
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
        console.log("Child constructor called");
    }
}

const dog1 = new Dog("Tommy", "German Shepherd");


/*************** */
class Cat extends Animal {
    mew() {
        console.log(this.name, "Mew Mew");
    }

}

const cat1 = new Cat("Kitty");
cat1.mew();


/************** */
class Person {
    constructor(name, age, city) {
        this.name = name;
        this.age = age;
        this.city = city;
    }

    introduce() {
        console.log(`${this.name} is introducing himself.`);
    }
}

class Student extends Person {
    constructor(name, age, city, course) {
        super(name, age, city);
        this.course = course;
    }

    showInfo() {
        console.log(`Name: ${this.name}, Age: ${this.age}, City: ${this.city}, Course: ${this.course}`);
    }
}

const student1 = new Student("John", 20, "New York", "Computer Science");
student1.showInfo();


/*&  super.method()*************/

class Parent {
    greet() {
        console.log("Hello from Parent");
    }
}

class Child extends Parent {
    greet() {
        super.greet();
        console.log("Hello from Child");
    }
}

const child1 = new Child();
child1.greet();



/****************************/
class Teacher extends Person {
    constructor(name, age, city, subject) {
        super(name, age, city);
        this.subject = subject;
    }

    showTeacherInfo() {
        console.log(`Name: ${this.name}, Age: ${this.age}, City: ${this.city}, Subject: ${this.subject}`);
    }
}

const teacher1 = new Teacher("Alice", 30, "Los Angeles", "Mathematics");
teacher1.showTeacherInfo();
teacher1.introduce();