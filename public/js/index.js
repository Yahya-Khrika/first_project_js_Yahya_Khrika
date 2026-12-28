class User {
    constructor(id, name, email, age, pasword, balance) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.age = age;
        this.pasword = pasword;
        this.balance = balance;
        this.history =[]
    }
    
    toshow() {
        if (this.balance > 0) {
            return this.name + " - " +
                this.email + " - " + this.balance + " DH - Active";
        } else {
            return this.name + " - " +
                this.email + " - " + this.balance + " DH - Empty balance";
        }
    }

    deposit(amount) {
        this.balance = this.balance + amount;
        this.history.push({
            action: "Deposit",
            amount: amount,
            
        });
    }

    withdraw(amount) {
        this.balance = this.balance - amount;
        this.history.push({
            action: "Withdraw",
            amount: amount,
        });
    }
}