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


// signuuuuup

const signUp = () => {

    //* smiya

    let name = prompt("Enter your full name here :");

    if (name === null || name.trim().toLowerCase() === "exit") {
        return;
    }

    if (!isValidName(name)) {
        alert("Invalid name example: Yahya Khrika");
        return;
    }


    //* Emil

    let email = prompt("Enter your email :");

    if (email === null || email.trim().toLowerCase() === "exit") {
        return;
    }

    if (!isValidEmail(email)) {
        alert("Invalid email");
        return;
    }
    

    email = email.toLowerCase();
    let exist = users.some(e => e.email === email)
if (exist === true) {
        alert("This email already exists");
        return;
    }


    //* agee

    let age = prompt("Enter your age :");

    if (age === null || age.trim().toLowerCase() === "exit") {
        return;
    }

    if (!isValidAge(age)) {
        alert("Invalid age");
        return;
    }


    //* pswww

    let password = prompt("Create your password:");

    if (password === null || password.trim().toLowerCase() === "exit") {
        return;
    }
    if (!isValidPassword(password)) {
        alert(
            "Password khas ykon fih :\n" +
            "- At least 8 characters\n" +
            "- just one digit\n" +
            "- at least one uppercase letter\n" +
            "- At least one special character like @&é_...\n" +
            "- No spaces"
        );
        return;
    }


    //* psw cnf

    let confirmPassword = prompt("Confirm your passwoord:");

    if (confirmPassword === null || confirmPassword.trim().toLowerCase() === "exit") {
        return;
    }

    if (confirmPassword !== password) {
        alert("paswords machi b7al b7al");
        return;
    }


    // startblnce

    let balancestart = prompt("Choose your start balance :");

    if (balancestart === null || balancestart.trim().toLowerCase() === "exit") {
        return;
    }

    if (balancestart.trim() === "") {
        alert("This choice is required");
        return;
    }

    let balance = Number(balancestart);

    if (isNaN(balance) || balance <= 0) {
        alert("Enter a valid positife number");
        return;
    }



    //* login 

    // use cont

   
// let users = [];


    // let user = new User(nextuser, name, email, age, password, balance)
    let user = new User(nextuser, name, email, Number(age), password, balance)

    users.push(user);

    nextuser++;

    user.addTransaction("Account created", balance);

    alert("Account created binaja7 ");
};

const login = () => {

    let email = prompt("Enter your email:");

    if (email === null || email.trim().toLowerCase() === "exit") {
        return;
    }

    email = email.toLowerCase();

    let user = users.find(e => e.email === email);

    if (user === undefined) {
        alert("Email not found");
        return;
    }

    let password = prompt("Enter your password:");

    if (password === null || password.trim().toLowerCase() === "exit") {
        return;
    }

    if (password !== user.password) {
        alert("Incorrect password");
        return;
    }

    // Actib Loan pay

    user.repayLoan();


    // Activ inv rj3

    user.receiveInvestProfit();


    alert(
        "Welcome " + user.name + " \n " +
        "Your balance: " + user.balance + " DH "
    );

    bankchoice(user)
};


const changepassword = () => {

    let email = prompt("Enter your account email:");

    if (email === null || email.trim().toLowerCase() === "exit") {
        return;
    }

    email = email.toLowerCase();

    let user = users.find(e => e.email === email);

    if (user === undefined) {
        alert("Account not found");
        return;
    }


    let newpassword = prompt("Enter your new password : ");

    if (newpassword === null || newpassword.trim().toLowerCase() === "exit") {
        return;
    }
if (!isValidPassword(newpassword)) {
        alert("Invalid password");
        return;
    }


    let confirmpassword = prompt("Confirm your new password:");

    if (confirmpassword === null || confirmpassword.trim().toLowerCase() === "exit") {
        return;
    }

    if (confirmpassword !== newpassword) {
        alert("paswords machi b7al b7al");
        return;
    }


    user.password = newpassword;

    user.addTransaction("Password changed", 0);

    alert("Password changed binjaaaaaa7");
};


const withdraw = (user) => {

    let amountt = prompt("How much do you want to withdraw?");

    if (amountt === null || amountt.trim().toLowerCase() === "exit") {
        return;
    }

    if (amountt.trim() === "") {
        alert("This choice is required");
        return;
    }

    let amount = Number(amountt);

    if (isNaN(amount) || amount <= 0) {
        alert("Enter  valid positive number");
        return;
    }

    if (amount > user.balance) {
        alert(" ur balance makafich");
        return;
    }

    user.withdraw(amount);

    alert(
        "Withdraw binaja7 \n" +
        "New balance: " + user.balance + " DH"
    );
};

const deposit = (user) => {

    let amountt = prompt("How much do u want to deposit???");

    if (amountt === null || amountt.trim().toLowerCase() === "exit") {
        return;
    }

    if (amountt.trim() === "") {
        alert("This choice is required");
        return;
    }

    let amount = Number(amountt);

    if (isNaN(amount) || amount <= 0) {
        alert("Enter  valid positive number");
        return;
    }

    if (amount > 1000) {
        alert("You cant deposit more than 1000 DH");
        return;
    }

    user.deposit(amount);

    alert(
        "Deposit binaja7\n" +
        "New balance: " + user.balance + " DH"
    );
};


//*  khod loan kridi

// const takeLoan = (user) => {

//     if (user.loanrem > 0) {
//         alert("You already have an loan mamkhlsch");



//     let maxLoan = user.balance * 0.20;

//     if (amountt > maxLoan) {
//         alert("Maximum loan is: " + maxLoan);
//   

const takeLoan = (user) => {

    if (user.loanrem > 0) {
        alert("You already have a loan");
        return;
    }

    if (user.balance <= 0) {
        alert("You need a positive balance");
        return;
    }

    let amountt = prompt("Enter loan amount:");

    if (amountt === null || amountt.trim() === "") {
        alert("Invalid amount");
        return;
    }

    amountt = Number(amountt);

    if (isNaN(amountt) || amountt <= 0) {
        alert("Invalid amount");
        return;
    }

    let maxLoan = user.balance * 0.20;

    // TEST
    console.log("User balance:", user.balance);
    console.log("Loan amount:", amountt);
    console.log("Maximum loan:", maxLoan);
    console.log("Condition:", amountt > maxLoan);

    if (amountt > maxLoan) {
        alert("Maximum loan is: " + maxLoan);
        return;
    }

    let received = amountt * 1.20;

    user.balance = user.balance + received;

    user.loanrem = amountt;

    user.loanpay = amountt * 0.10;

    user.addTransaction("Loan received", received);

    alert("You received: " + received);
};

//* bach invest

const invest = (user) => {

    let amountt = prompt("Enter investment amount:");

    if (amountt === null || amountt.trim() === "") {
        alert("Invalid amount");
        return;
    }

    amountt = Number(amountt);

    if (isNaN(amountt) || amountt <= 0) {
        alert("Invalid amount");
        return;
    }

    if (amountt > user.balance) {
        alert("ur balance makafich");
        return;
    }


    user.balance = user.balance - amountt;

    let investment = {
        amount: amountt,
        remaining: (amountt * 1.20)
    };

    user.investment.push(investment);
    user.addTransaction("Investment", amountt);

    alert("Investment binaja7");
};



// historyyy showinnn



const showHistory = (user) => {
    if (user.history.length === 0) {
        alert("No transactions");
        return;
    }

    let history = user.history.map(e => e.action + " : " + e.amount)

    let xx = history.join("\n")
      

    alert(xx);
};


// show stat


const showStats = (user) => {
    let deposits = user.history.filter(e => e.action === "Deposit");
    let totalDeposits = deposits.reduce((total, e) => total + e.amount, 0);

    let withdraaa = user.history.filter(e => e.action === "Withdraw");
    let totalwithdraaa = withdraaa.reduce((total, e) => total + e.amount, 0);

    alert(
        "Balance: " + user.balance +
        "\nTotal deposits: " + totalDeposits +
        "\nTotal withdrawa: " + totalwithdraaa +
        "\nRemaining loan: " + user.loanrem
    );
};



// bnk atmmmmmmmmmmm

const bankchoice = (user) => {
    let choice = true;

    while (choice == true) {
        let userChoice = prompt("1- Withdraw   2- Deposit   3- Take Loan   4- investi   5- History   6- Statistique   7- Logout   0- exit");

        if (userChoice === null || userChoice === "7") {
            alert("Loged out");
            break;
        }

        switch (userChoice) {
            case "1":
                withdraw(user);
                break;
            case "2":
                deposit(user);
                break;
            case "3":
                takeLoan(user);
                break;
            case "4":
                invest(user);
                break;
            case "5":
                showHistory(user);
                break;
            case "6":
                showStats(user);
                break;
            case "0":
                choice = false;
                alert("thalaaaaaa");
                break;
            default:
                alert("Invalid choice");
        }
    }
};





let choice = true

while (true) {
    let choice = prompt("1- Sign up   2- Login   3- Change password   4- Exit");

    if (choice === null || choice === "4") {
        alert("byeeeeeeeeeeeeeeeeee");
        break;
    }

    switch (choice) {
        case "1":
            signUp();
            break;
        case "2":
            login();
            break;
        case "3":
            changepassword();
            break;
        default:
            alert("Invalid choice");
    }
}
