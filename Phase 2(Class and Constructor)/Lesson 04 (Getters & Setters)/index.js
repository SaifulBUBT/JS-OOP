class User {
    constructor(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }

    set userAge(newAge) {
        if (newAge < 0) {
            console.log('Age cannot be negative. Setting age to 0.');
            return;
        } 
        this.age = newAge;
    }

    get userInfo() {
        return `Name: ${this.name}, Age: ${this.age}, Email: ${this.email}`;
    }
}

const user1 = new User('Alice', -30, 'alice@example.com');

user1.userAge = 20; // Output: Age cannot be negative. Setting age to 0.

console.log(user1.userInfo); // Output: Name: Alice, Age: 20, Email:



/**************** */
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    get area() {
        return this.width * this.height;
    }

}

const rect1 = new Rectangle(10, 5);
console.log(rect1.area); // Output: 50