
let balance = 0;
let income = 0;
let expense = 0;

// Selecting HTML elements
let amount = document.getElementById("amount");

let balancebox = document.getElementById("balance");
let incomebox = document.getElementById("income");
let expensebox = document.getElementById("expense");

let addbtn = document.getElementById("add");
let withdrawbtn = document.getElementById("withdraw");

// Add button
addbtn.addEventListener("click", function() {

    let value = Number(amount.value);

    if (value <= 0 || amount.value === "") {
        alert("Enter a valid amount!");
        return;
    }

    income = income + value;
    balance = balance + value;

    updateDisplay();

    amount.value = "";
});

// Withdraw button
withdrawbtn.addEventListener("click", function() {

    let value = Number(amount.value);

    if (value <= 0 || amount.value === "") {
        alert("Enter a valid amount!");
        return;
    }

    if (value > balance) {
        alert("Insufficient Balance!");
        return;
    }

    expense = expense + value;
    balance = balance - value;

    updateDisplay();

    amount.value = "";
});

// Update HTML
function updateDisplay() {

    balancebox.innerHTML = "₹" + balance;

    incomebox.innerHTML = "₹" + income;

    expensebox.innerHTML = "₹" + expense;

}
 