// ===============================
// Expense Tracker
// ===============================

// Array to store all expenses
let expenses = [];

// -------------------------------
// Add Expense
// -------------------------------
function addExpense() {

    const title = document.getElementById("title").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    // Validation
    if (title === "" || amount <= 0 || date === "") {
        alert("Please fill all fields.");
        return;
    }

    // Create expense object
    const expense = {
        title,
        amount,
        category,
        date
    };

    // Add to array
    expenses.push(expense);

    // Save and refresh UI
    saveExpenses();
    displayExpenses();
    updateTotal();
    updateExpenseCount();

    // Clear inputs
    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "Food";
    document.getElementById("date").value = "";

}

// -------------------------------
// Display Expenses
// -------------------------------
function displayExpenses() {

    const expenseList = document.getElementById("expenseList");

    expenseList.innerHTML = "";

    // Show message if no expenses
    if (expenses.length === 0) {

        expenseList.innerHTML = `
            <li style="justify-content:center;border-left:none;">
                No expenses added yet.
            </li>
        `;

        return;
    }

    for (let index = 0; index < expenses.length; index++) {

        const expense = expenses[index];

        const li = document.createElement("li");

        li.innerHTML = `
            <div class="expense-info">

                <h3>${expense.title}</h3>

                <span class="badge ${expense.category}">
                    ${expense.category}
                </span>

                <p>${formatDate(expense.date)}</p>

            </div>

            <div class="expense-right">

                <h3>₹${expense.amount}</h3>

                <button onclick="deleteExpense(${index})">
                    Delete
                </button>

            </div>
        `;

        expenseList.appendChild(li);

    }

}

// -------------------------------
// Update Total
// -------------------------------
function updateTotal() {

    let total = 0;

    for (let expense of expenses) {

        total += expense.amount;

    }

    document.getElementById("total").textContent = total;

}

// -------------------------------
// Update Expense Count
// -------------------------------
function updateExpenseCount() {

    document.getElementById("expenseCount").textContent = expenses.length;

}

// -------------------------------
// Delete Expense
// -------------------------------
function deleteExpense(index) {

    const confirmDelete = confirm("Delete this expense?");

    if (!confirmDelete) {
        return;
    }

    expenses.splice(index, 1);

    saveExpenses();
    displayExpenses();
    updateTotal();
    updateExpenseCount();

}

// -------------------------------
// Save Expenses
// -------------------------------
function saveExpenses() {

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

}

// -------------------------------
// Load Expenses
// -------------------------------
function loadExpenses() {

    const savedExpenses = localStorage.getItem("expenses");

    if (savedExpenses) {

        expenses = JSON.parse(savedExpenses);

    }

    displayExpenses();
    updateTotal();
    updateExpenseCount();

}

// -------------------------------
// Format Date
// Example:
// 2026-07-01
// ↓
// 01 Jul 2026
// -------------------------------
function formatDate(dateString) {

    const options = {
        day: "2-digit",
        month: "short",
        year: "numeric"
    };

    return new Date(dateString).toLocaleDateString("en-IN", options);

}

// -------------------------------
// Start App
// -------------------------------
loadExpenses();