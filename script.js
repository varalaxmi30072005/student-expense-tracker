let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function addExpense() {
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const date = document.getElementById("date").value;
  const note = document.getElementById("note").value;

  if (amount === "" || date === "") {
    alert("Please fill required fields");
    return;
  }

  const expense = {
    amount: Number(amount),
    category: category,
    date: date,
    note: note
  };

  expenses.push(expense);
  localStorage.setItem("expenses", JSON.stringify(expenses));

  displayExpenses();
  calculateTotal();
}

function displayExpenses() {
  const list = document.getElementById("expenseList");
  list.innerHTML = "";

  expenses.forEach((exp, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${exp.date} | ${exp.category} | ₹${exp.amount}
      <button onclick="deleteExpense(${index})">X</button>
    `;
    list.appendChild(li);
  });
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  displayExpenses();
  calculateTotal();
}

function calculateTotal() {
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  document.getElementById("total").innerText = "Total Spent: ₹" + total;
}

// Load existing data
displayExpenses();
calculateTotal();
