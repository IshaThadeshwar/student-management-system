class BankAccount {
    constructor(accountHolder, balance) {
        this.accountHolder = accountHolder;
        this.balance = balance;
    }

    deposit(amount) {
        this.balance = this.balance + amount;

        console.log("Balance after deposit:", this.balance);
    }

    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance = this.balance - amount;

            console.log("Balance after withdrawal:", this.balance);
        } else {
            console.log("Insufficient Balance");
        }
    }
}

const account = new BankAccount("Isha", 10000);

console.log("Account Holder:", account.accountHolder);
console.log("Initial Balance:", account.balance);

account.deposit(5000);
account.withdraw(2000);