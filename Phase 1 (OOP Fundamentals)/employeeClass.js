class Employee {
    constructor(name, age, position, salary) {
        this.name = name;
        this.age = age;
        this.position = position;
        this.salary = salary;
    }

    introduce() {
        console.log(`Hi, I am ${this.name}`);
        console.log(`I am ${this.age} years old`);
        console.log(`I work as a ${this.position}`);
        console.log(`My salary is $${this.salary}`);
    }
}


const employee1 = new Employee('Alice', 30, 'Software Engineer', 80000);
const employee2 = new Employee('Bob', 35, 'Project Manager', 95000);

employee1.introduce();
employee2.introduce();


/********* */
class Employee3 {
    // Class Field
    department = "IT";

    // Static Property
    static company = "Google";

    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    // Instance Method
    introduce() {
        console.log(`Name: ${this.name}`);
        console.log(`Salary: ${this.salary}`);
        console.log(`Department: ${this.department}`);
    }

    // Static Method
    static companyInfo() {
        console.log(`Company: ${this.company}`);
    }

    // Arrow Function Field
    showName = () => {
        console.log(this.name);
    };
}

const employee3 = new Employee3("Alice", 80000);

employee3.introduce();
employee3.showName();

Employee3.companyInfo();

console.log(Employee3.company);