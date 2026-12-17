class BankAccount {
    constructor(accountHolder, balance) {
        this.accountHolder = accountHolder;
        this.balance = balance;
    }

    deposit(amount) {
        if (!Number.isFinite(amount) || amount <= 0) {
            console.log("Invalid deposit amount.");
            return;
        }

        this.balance += amount;
        console.log(`Deposited: $${amount}. New balance: $${this.balance}`);
    }

    withdraw(amount) {
        if (!Number.isFinite(amount) || amount <= 0) {
            console.log("Invalid withdrawal amount.");
            return;
        }

        if (amount > this.balance) {
            console.log("Insufficient funds for withdrawal.");
            return;
        }

        this.balance -= amount;
        console.log(`Withdrew: $${amount}. New balance: $${this.balance}`);
  
    }

    checkBalance() {
        console.log(`Current balance: $${this.balance}`);
    }
}

const account1 = new BankAccount("Alice", 5000);

account1.deposit(1000); // Deposited: $1000. New balance: $6000
account1.withdraw(2000); // Withdrew: $2000. New balance: $4000
account1.checkBalance(); // Current balance: $4000