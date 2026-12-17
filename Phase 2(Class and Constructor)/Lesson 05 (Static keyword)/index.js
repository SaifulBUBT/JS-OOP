class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  
    }

    static showName(user) {
      console.log(user.name);
    }
}

const user1 = new User("John Doe", "john@example.com");
User.showName(user1); // This will log 'undefined' because 'this' refers to the User class, not an instance of it.



/************ */
class BankAccount {
 
    static bankName = "City Bank";
    static totalAccounts = 0;

  constructor(accountHolder, balance) {
    this.accountHolder = accountHolder;
    this.balance = balance;

    BankAccount.totalAccounts++;
  }

  checkBalance() {
    console.log(`Account Holder: ${this.accountHolder}, Balance: $${this.balance}`);
  }

  static getBankInfo() {
    console.log(`Bank Name: ${BankAccount.bankName}, Total Accounts: ${BankAccount.totalAccounts}`);
  }

}

const account1 = new BankAccount("Alice", 1000);
account1.checkBalance(); // Logs: Account Holder: Alice, Balance: $1000

const account2 = new BankAccount("Bob", 500);
account2.checkBalance(); // Logs: Account Holder: Bob, Balance: $500

const account3 = new BankAccount("Charlie", 2000);
account3.checkBalance(); // Logs: Account Holder: Charlie, Balance: $2000

BankAccount.getBankInfo(); // Logs: Bank Name: City Bank, Total Accounts: 3


/******************** */
class Employee {
    static companyName = "Tech Solutions";
    static totalEmployees = 0;

  constructor(name, position, salary) {
    this.name = name;
    this.position = position;
    this.salary = salary;

    Employee.totalEmployees++;
  }

  showInfo() {
    console.log(`Name: ${this.name}, Position: ${this.position}, Salary: $${this.salary}`);
  }

  static showCompanyInfo() {
    console.log(`Company Name: ${Employee.companyName}, Total Employees: ${Employee.totalEmployees}`);
  }

}

const employee1 = new Employee("David", "Software Engineer", 80000);
const employee2 = new Employee("Eva", "Product Manager", 90000);

employee1.showInfo();

Employee.showCompanyInfo(); // Logs: Company Name: Tech Solutions, Total Employees: 2