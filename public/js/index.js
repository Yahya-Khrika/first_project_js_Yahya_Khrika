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



let users = [];

let nextuser = 1;

//* Name vld


const isValidName = (name) => {


    const checkSpaces = () => name.trim() === name;
    const checkLength = () =>
        name.length >= 5;

    const checkCharacters = () =>
        /^[A-Za-z]+(?: [A-Za-z]+)*$/.test(name);

    const checkCapitalization = () => {
        let words = name.split(" ");

        for (let i = 0; i < words.length; i++) {
            let word = words[i];

            if (word[0] !== word[0].toUpperCase()) {
                return false;
            }

            if (word.slice(1) !== word.slice(1).toLowerCase()) {
                return false;
            }
        }

        return true;
    };

    return checkCapitalization() && checkLength() && checkCharacters() && checkSpaces()
    
};


//* vld emaim
    
const isValidEmail = (email) => {

    const checkSpaces = () =>!email.includes(" ");

    const checkLength = () => email.length >= 10;

    const hasArobas =  email.includes("@");
    const haspoint = () => email.includes(".");

    return checkSpaces() && checkLength() && hasArobas && haspoint();
};

//* vld age



const isValidAge = (age) => {
    if (age.includes(" ")) {
        return false;
    }

    if (age.length < 1 || age.length >= 3) {
        return false;
    }

    if (isNaN(age)) {
        return false;
    }

    return true;
};


//* vlid psw

const isValidPassword = (pswrd) => {

    const checkLength = () => pswrd.length >= 8;

    const checkDigit = () =>
        (pswrd.match(/\d/g) || []).length >= 1;

    const checkUpperCase = () =>
        /[A-Z]/.test(pswrd);

    const checkSpaces = () =>
        !pswrd.includes(" ");

    //  const checkSpecialChar =  ( ) =>  /^[a-zA-Z0-9].*[a-zA-Z0-9]$/i.test(pswrd)

    return checkLength() &&
        checkDigit() &&
        checkUpperCase() &&
        checkSpaces() ;
};

