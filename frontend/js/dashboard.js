const token = localStorage.getItem('token');
if (!token) window.location.href = 'index.html';

// User info
const name = localStorage.getItem('name') || 'User';
const role = localStorage.getItem('role') || 'employee';
document.getElementById('userName').textContent = name;
document.getElementById('userRole').textContent = role;
document.getElementById('userAvatar').textContent = name.charAt(0).toUpperCase();

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
  localStorage.clear();
  window.location.href = 'index.html';
});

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

// Load dashboard
async function loadDashboard() {
  try {
    const prodRes = await fetch(`/api/products?nocache=${Date.now()}`, {
      method: 'GET',
      cache: 'no-store',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Cache-Control': 'no-cache'
      }
    });
    const products = await prodRes.json();

    document.getElementById('totalProducts').textContent = products.length;

    const lowItems = products.filter(p => p.quantity <= p.lowStockThreshold);
    document.getElementById('lowStock').textContent = lowItems.length;
    document.getElementById('alertBadge').textContent = `${lowItems.length} alerts`;

    const alertList = document.getElementById('alertList');
    if (lowItems.length === 0) {
      alertList.innerHTML = '<div class="empty-msg">No low stock alerts 🎉</div>';
    } else {
      alertList.innerHTML = lowItems.map(p => `
        <div class="alert-item">
          <div class="alert-info">
            <div class="alert-dot"></div>
            <div>
              <div class="alert-name">${p.name}</div>
              <div class="alert-cat">${p.category} · threshold: ${p.lowStockThreshold}</div>
            </div>
          </div>
          <div class="alert-qty">${p.quantity}</div>
        </div>
      `).join('');
    }

    const salesRes = await fetch(`/api/sales?nocache=${Date.now()}`, {
      method: 'GET',
      cache: 'no-store',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Cache-Control': 'no-cache'
      }
    });
    const sales = await salesRes.json();

    document.getElementById('totalSales').textContent = sales.length;
    document.getElementById('salesBadge').textContent = `${sales.length} sales`;

    const revenue = sales.reduce((sum, s) => sum + s.totalPrice, 0);
    document.getElementById('totalRevenue').textContent = revenue.toFixed(1);

    const tbody = document.getElementById('recentSales');
    if (sales.length === 0) {
      tbody.innerHTML = '<tr><td colspan="4" class="empty-msg">No sales yet 💰</td></tr>';
    } else {
      tbody.innerHTML = sales.slice(-5).reverse().map(s => `
        <tr>
          <td><div class="product-name">${s.product ? s.product.name : 'N/A'}</div></td>
          <td>${s.quantity}</td>
          <td>${s.totalPrice.toFixed(2)} TND</td>
          <td>${new Date(s.createdAt).toLocaleDateString()}</td>
        </tr>
      `).join('');
    }

  } catch (err) {
    console.log(err);
  }
}

async function exportCSV() {
  try {
   const prodRes = await fetch('/api/products?t=' + Date.now(), {
  cache: 'no-store',
  headers: { 'Authorization': `Bearer ${token}` }
});
    const products = await response.json();

    const rows = [
      ['Name', 'Category', 'Quantity', 'Price', 'Threshold', 'Status'],
      ...products.map(p => [
        p.name,
        p.category,
        p.quantity,
        p.price,
        p.lowStockThreshold,
        p.quantity <= p.lowStockThreshold ? 'Low Stock' : 'In Stock'
      ])
    ];

    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'smartstock-products.csv';
    a.click();
  } catch (err) {
    console.log(err);
  }
}

loadDashboard();