let chart

function addExpense() {
  fetch("/add", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      description: desc.value,
      amount: amount.value,
      type: type.value,
      category: category.value
    })
  }).then(loadAll)
}

function loadAll() {
  fetch("/all")
    .then(res => res.json())
    .then(data => {
      expenseList.innerHTML = ""
      data.forEach(e => {
        expenseList.innerHTML += `
          <li>
            ${e[1]} - ₹${e[2]} (${e[4]})
            <button onclick="editExpense(${e[0]})">Edit</button>
          </li>`
      })
    })
}

function editExpense(id) {
  const d = prompt("New description")
  const a = prompt("New amount")
  const c = prompt("New category")

  fetch(`/update/${id}`, {
    method: "PUT",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({description:d, amount:a, category:c})
  }).then(loadAll)
}

function loadIncomeExpense() {
  fetch("/income-expense")
    .then(res => res.json())
    .then(data => drawChart("bar", data, "Income vs Expense"))
}

function loadCategory() {
  fetch("/category")
    .then(res => res.json())
    .then(data => drawChart("pie", data, "Category Wise"))
}

function loadLine() {
  fetch("/all")
    .then(res => res.json())
    .then(data => {
      const m = {}
      data.forEach(e => {
        const month = new Date(e[5]).getMonth() + 1
        m[month] = (m[month] || 0) + e[2]
      })
      drawChart("line", Object.entries(m), "Monthly Trend")
    })
}

function drawChart(type, data, label) {
  const labels = data.map(d => d[0])
  const values = data.map(d => d[1])

  if (chart) chart.destroy()

  chart = new Chart(chartCanvas, {
    type,
    data: {
      labels,
      datasets: [{
        label,
        data: values
      }]
    }
  })
}

loadAll()
