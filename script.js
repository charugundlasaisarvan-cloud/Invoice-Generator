const TAX_RATE = 0.18
let items = [
  { name: "Item 1", quantity: 1, price: 100.00 },
  { name: "Item 2", quantity: 2, price: 50.00 }
];

function currency(v) {
  return "₹" + v.toFixed(2);
}

function updateTable() {
  const tbody = document.getElementById("invoiceBody");
  tbody.innerHTML = "";

  items.forEach((item, i) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><input type="text" value="${item.name}" onchange="updateItem(${i}, 'name', this.value)"></td>
      <td><input type="number" min="1" value="${item.quantity}" onchange="updateItem(${i}, 'quantity', this.value)"></td>
      <td><input type="number" step="0.01" min="0" value="${item.price}" onchange="updateItem(${i}, 'price', this.value)"></td>
      <td><span id="total-${i}">${currency(item.quantity * item.price)}</span></td>
      <td><button class="remove-btn" onclick="removeItem(${i})">Remove</button></td>
    `;
    tbody.appendChild(row);
  });

  updateSummary();
}

function updateItem(idx, field, value) {
  if (field === 'quantity' || field === 'price') {
    value = parseFloat(value) || 0;
    if (value < 0) value = 0;
  }
  items[idx][field] = (field === 'name') ? value : value;
  updateTable();
}

function removeItem(idx) {
  items.splice(idx, 1);
  updateTable();
}

function addItem() {
  items.push({ name: "", quantity: 1, price: 0.00 });
  updateTable();
}

function updateSummary() {
  let subtotal = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  let taxAmt = subtotal * TAX_RATE;
  let grandTotal = subtotal + taxAmt;

  document.getElementById("subtotal").textContent = currency(subtotal);
  document.getElementById("taxAmount").textContent = currency(taxAmt);
  document.getElementById("grandTotal").textContent = currency(grandTotal);

  // Update each row's total
  items.forEach((item, i) => {
    document.getElementById(`total-${i}`).textContent = currency(item.quantity * item.price);
  });
}

document.getElementById("addItemBtn").addEventListener("click", addItem);

// Initial render
updateTable();

// Attach functions to window for inline handlers
window.updateItem = updateItem;
window.removeItem = removeItem;