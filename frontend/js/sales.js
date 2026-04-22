const token = localStorage.getItem('token');
if (!token) window.location.href = 'index.html';

// User info
const name = localStorage.getItem('name') || 'User';
const role = localStorage.getItem('role') || 'employee';
document.getElementById('userName').textContent = name;
document.getElementById('userRole').textContent = role;
document.getElementById('userAvatar').textContent = name.charAt(0).toUpperCase();

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

hamburger.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  overlay.classList.toggle('active');
});

overlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  overlay.classList.remove('active');
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
  localStorage.clear();
  window.location.href = 'index.html';
});

// Load products into dropdown
async function loadProducts() {
  try {
    const response = await fetch('/api/products', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const products = await response.json();

    const select = document.getElementById('productSelect');
    select.innerHTML = '<option value="">Select Product</option>';
    products.forEach(p => {
      select.innerHTML += `<option value="${p._id}">${p.name} (${p.quantity} in stock)</option>`;
    });
  } catch (err) {
    console.log(err);
  }
}

// Load sales history
async function loadSales() {
  try {
    const response = await fetch('/api/sales', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const sales = await response.json();

    document.getElementById('salesCount').textContent = `${sales.length} sales`;

    const tbody = document.getElementById('salesTable');
    if (sales.length === 0) {
      tbody.innerHTML = '<tr><td colspan="4" class="empty-msg">No sales recorded yet 💰</td></tr>';
      return;
    }

    tbody.innerHTML = [...sales].reverse().map(s => `
      <tr>
        <td><div class="product-name">${s.product ? s.product.name : 'N/A'}</div></td>
        <td>${s.quantity}</td>
        <td>${parseFloat(s.totalPrice).toFixed(2)} TND</td>
        <td>${new Date(s.createdAt).toLocaleDateString()}</td>
      </tr>
    `).join('');

  } catch (err) {
    console.log(err);
  }
}

// Record a sale
async function recordSale() {
  const productId = document.getElementById('productSelect').value;
  const quantity = document.getElementById('saleQuantity').value;

  if (!productId || !quantity) {
    alert('Please select a product and enter quantity!');
    return;
  }

  try {
    const response = await fetch('/api/sales', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ product: productId, quantity })
    });

    if (response.ok) {
      document.getElementById('saleQuantity').value = '';
      loadProducts();
      loadSales();
    } else {
      const data = await response.json();
      alert(data.message);
    }
  } catch (err) {
    console.log(err);
  }
}

async function clearHistory() {
  if (!confirm('Are you sure you want to clear all sales history?')) return;
  
  try {
    const response = await fetch('/api/sales', {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (response.ok) {
      loadSales();
    }
  } catch (err) {
    console.log(err);
  }
}

loadProducts();
loadSales();    