class BankAccount {
    
    static bankName = "City Bank";

    constructor( accountHolder, balance) {
        this.accountHolder = accountHolder;
        this.balance = balance;
    }   

    deposit(amount) {
        if (amount <= 0) {
            console.log("Invalid deposit amount");
            return;
        }
        
        this.balance += amount;
        console.log(`Deposited $${amount}. New balance: $${this.balance}`);
    }

    withdraw(amount) {
        if (amount <= 0) {
            console.log("Invalid withdrawal amount");
            return;
        }
        if (amount > this.balance) {
            console.log(`Insufficient funds. Current balance: $${this.balance}`);
        } else {
            this.balance -= amount;
            console.log(`Withdrew $${amount}. New balance: $${this.balance}`);
        }
    }

    checkBalance() {
        console.log(`Current balance: $${this.balance}`);
    }

    static showBankName() {
        console.log(`Bank Name: ${BankAccount.bankName}`);
    }

}

const account1 = new BankAccount("Rahim", 5000);
account1.deposit(2000);
account1.withdraw(1000);
account1.checkBalance();

BankAccount.showBankName();