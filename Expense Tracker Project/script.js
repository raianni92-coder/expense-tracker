const expenseForm = document.getElementById("expense-form");
const expenseName = document.getElementById("expense-name");
const expenseAmount = document.getElementById("expense-amount");
const expenseList = document.getElementById("expense-list");
const totalAmount = document.getElementById("total-amount");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function updateTotal() {
    const total = expenses.reduce((sum, item) => sum + item.amount, 0);
    totalAmount.textContent = total.toFixed(2);
}

function updateLocalStorage() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function renderExpenses() {
    expenseList.innerHTML = "";
    
    expenses.forEach(expense => {
        const listItem = document.createElement("li");
        listItem.classList.add("expense-item");
        listItem.innerHTML = `
            <span>${expense.name} - ₹${expense.amount.toFixed(2)}</span>
            <button class="delete-btn" data-id="${expense.id}">Delete</button>
        `;
        expenseList.appendChild(listItem);
    });

    updateTotal();
}

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);

    if (name === "" || isNaN(amount) || amount <= 0) {
        return;
    }

    const newExpense = {
        id: Date.now(),
        name: name,
        amount: amount
    };

    expenses.push(newExpense);
    
    updateLocalStorage();
    renderExpenses();

    expenseForm.reset();
});

expenseList.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete-btn")) {
        const targetId = Number(event.target.getAttribute("data-id"));
        expenses = expenses.filter(expense => expense.id !== targetId);
        
        updateLocalStorage();
        renderExpenses();
    }
});

renderExpenses();