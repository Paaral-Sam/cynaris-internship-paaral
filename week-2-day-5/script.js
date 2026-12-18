// Get HTML elements
const transactionForm = document.getElementById("transactionForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const transactionList = document.getElementById("transactionList");
const filterCategory = document.getElementById("filterCategory");

const totalBalance = document.getElementById("totalBalance");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");

// Load transactions from localStorage
let transactions = JSON.parse(
  localStorage.getItem("spendlyTransactions") || "[]",
);

// Set today's date as default
dateInput.value = new Date().toLocaleDateString("en-CA");

// Currency formatter
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

// Save transactions
function saveTransactions() {
  localStorage.setItem("spendlyTransactions", JSON.stringify(transactions));
}

// Calculate and display summary
function updateSummary() {
  let income = 0;
  let expense = 0;

  transactions.forEach((transaction) => {
    if (transaction.type === "income") {
      income += transaction.amount;
    } else {
      expense += transaction.amount;
    }
  });

  const balance = income - expense;

  totalBalance.textContent = formatCurrency(balance);
  totalIncome.textContent = formatCurrency(income);
  totalExpense.textContent = formatCurrency(expense);
}

// Category icons
function getCategoryIcon(category) {
  const icons = {
    Food: "🍔",
    Shopping: "🛍️",
    Travel: "✈️",
    Bills: "🧾",
    Salary: "💰",
    Other: "📌",
  };

  return icons[category] || "📌";
}

// Display transactions
function displayTransactions() {
  transactionList.innerHTML = "";

  const selectedCategory = filterCategory.value;

  const filteredTransactions = transactions.filter((transaction) => {
    return (
      selectedCategory === "all" || transaction.category === selectedCategory
    );
  });

  if (filteredTransactions.length === 0) {
    transactionList.innerHTML = `
            <div class="empty-state">
                <span>🪙</span>
                <h3>No transactions found</h3>
                <p>Add a transaction or select another category.</p>
            </div>
        `;

    return;
  }

  // Show newest transactions first
  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    return b.createdAt - a.createdAt;
  });

  sortedTransactions.forEach((transaction) => {
    const item = document.createElement("div");
    item.className = "transaction-item";

    const isIncome = transaction.type === "income";

    const sign = isIncome ? "+" : "-";

    item.innerHTML = `
            <div class="transaction-info">
                <div class="transaction-icon">
                    ${getCategoryIcon(transaction.category)}
                </div>

                <div class="transaction-details">
                    <h4></h4>
                    <p>${transaction.category} • ${transaction.date}</p>
                </div>
            </div>

            <div class="transaction-right">
                <span class="transaction-amount ${
                  isIncome ? "income-amount" : "expense-amount"
                }">
                    ${sign}${formatCurrency(transaction.amount)}
                </span>

                <button class="delete-btn" aria-label="Delete transaction">
                    ✕
                </button>
            </div>
        `;

    // Safely insert user-provided transaction name
    item.querySelector(".transaction-details h4").textContent =
      transaction.description;

    // Delete transaction
    item.querySelector(".delete-btn").addEventListener("click", () => {
      deleteTransaction(transaction.id);
    });

    transactionList.appendChild(item);
  });
}

// Add a transaction
transactionForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeInput.value;
  const category = categoryInput.value;
  const date = dateInput.value;

  if (!description || !Number.isFinite(amount) || amount <= 0 || !date) {
    alert("Please enter valid transaction details.");
    return;
  }

  const transaction = {
    id: crypto.randomUUID(),
    description: description,
    amount: amount,
    type: type,
    category: category,
    date: date,
    createdAt: Date.now(),
  };

  transactions.push(transaction);

  saveTransactions();
  updateSummary();
  displayTransactions();

  transactionForm.reset();

  // Restore today's date
  dateInput.value = new Date().toLocaleDateString("en-CA");
});

// Delete a transaction
function deleteTransaction(id) {
  transactions = transactions.filter((transaction) => {
    return transaction.id !== id;
  });

  saveTransactions();
  updateSummary();
  displayTransactions();
}

// Filter transactions
filterCategory.addEventListener("change", displayTransactions);

// Initial application rendering
updateSummary();
displayTransactions();
