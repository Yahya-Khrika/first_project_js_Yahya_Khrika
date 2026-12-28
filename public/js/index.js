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

    repayLoan() {
        if (this.loanrem > 0) {
            let payment = this.loanpay;

            if (payment > this.loanrem) {
                payment = this.loanrem;
            }

            if (payment > this.balance) {
                payment = this.balance;
            }

            if (payment > 0) {
                this.balance =this.balance - payment;
                this.loanrem =this.loanrem - payment;

                this.addTransaction("Loan repaymente :" , payment);
            }
        }
    }

    receiveInvestProfit() {
        for (let i = 0; i < this.investment.length; i++) {
            
            let investment = this.investment[i];
    //         let investment = {
    //     amount: amountt,
    //     remaining: (amountt * 1.20)
    // };
            if (investment.remaining > 0) {
                let rww = investment.amount * 0.20;

                if (rww > investment.remaining) {
                    rww = investment.remaining;
                }

                this.balance =this.balance + rww;
                investment.remaining -= rww;

                this.addTransaction("Investment return", rww);
            }
        }
    }
}


