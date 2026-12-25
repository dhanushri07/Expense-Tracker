const form = document.getElementById("expense-form");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const transactionList = document.getElementById("transaction-list");
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
form.addEventListener("submit", function(event) {
event.preventDefault();
if (description.value.trim() === "" || 
    amount.value === "" || 
    Number(amount.value) <= 0) {

    alert("Please enter a valid description and amount.");
    return;
}
let currentBalance = 0;

transactions.forEach(function(transaction) {
    if (transaction.type === "income") {
        currentBalance += transaction.amount;
    } else {
        currentBalance -= transaction.amount;
    }
});

if (type.value === "expense" &&
    Number(amount.value) > currentBalance) {

    alert("Insufficient balance!");
    return;
}
const transaction = {
    description: description.value,
    amount: Number(amount.value),
    type: type.value
};
transactions.push(transaction);
saveTransactions();
console.log(transactions);
form.reset();
displayTransactions();
updateSummary();
});
function displayTransactions() {
    transactionList.innerHTML = "";

    transactions.forEach(function(transaction, index) {
        const li = document.createElement("li");

        li.textContent = transaction.description
            + " - ₹" + transaction.amount
            + " (" + transaction.type + ") ";

            const editButton = document.createElement("button");
editButton.textContent = "Edit";
editButton.className = "edit-btn";

editButton.addEventListener("click", function() {
    editTransaction(index);
});

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            let remainingBalance = 0;

transactions.forEach(function(item, i) {
    if (i !== index) {
        if (item.type === "income") {
            remainingBalance += item.amount;
        } else {
            remainingBalance -= item.amount;
        }
    }
});

if (remainingBalance < 0) {
    alert("Cannot delete! Balance will become negative.");
    return;
}
            transactions.splice(index, 1);
            saveTransactions();
            displayTransactions();
            updateSummary();
        });

        const buttonGroup = document.createElement("div");
        buttonGroup.className = "button-group";

        buttonGroup.appendChild(editButton);
        buttonGroup.appendChild(deleteButton);

        li.appendChild(buttonGroup);
        transactionList.appendChild(li);
    });
}

function updateSummary() {
    let totalIncome = 0;
    let totalExpenses = 0;

    transactions.forEach(function(transaction) {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpenses += transaction.amount;
        }
    });

    document.getElementById("income").textContent = "₹" + totalIncome;
    document.getElementById("expenses").textContent = "₹" + totalExpenses;
    document.getElementById("balance").textContent = "₹" + (totalIncome - totalExpenses);
}

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}
displayTransactions();
updateSummary();

function editTransaction(index) {
    const transaction = transactions[index];

    const newDescription = prompt(
        "Enter new description:",
        transaction.description
    );

    if (newDescription === null) return;

    const newAmount = prompt(
        "Enter new amount:",
        transaction.amount
    );

    if (newAmount === null) return;

    if (newDescription.trim() === "" ||
        !Number.isFinite(Number(newAmount)) ||
        Number(newAmount) <= 0) {

        alert("Please enter valid details.");
        return;
    }

    let newBalance = 0;

    transactions.forEach(function(item, i) {
        const value = i === index
            ? Number(newAmount)
            : item.amount;

        newBalance += item.type === "income"
            ? value : -value;
    });

    if (newBalance < 0) {
        alert("Insufficient balance!");
        return;
    }

    transaction.description = newDescription.trim();
    transaction.amount = Number(newAmount);

    saveTransactions();
    displayTransactions();
    updateSummary();
}