class User {
    constructor(id, name, email, age, password, balance) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.age = age;
        this.password = password;
        this.balance = balance;
        this.history =[]
        this.loanpay = 0
        this.loanrem = 0
        this.investment = []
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

    
addTransaction(action, amount) {
        this.history.push({
            action: action,
            amount: amount,
        });
    }


}


