const token = localStorage.getItem('token');
if (!token) window.location.href = 'index.html';

const name = localStorage.getItem('name') || 'User';
const role = localStorage.getItem('role') || 'employee';
document.getElementById('userName').textContent = name;
document.getElementById('userRole').textContent = role;
document.getElementById('userAvatar').textContent = name.charAt(0).toUpperCase();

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

document.getElementById('logoutBtn').addEventListener('click', () => {
  localStorage.clear();
  window.location.href = 'index.html';
});

async function loadProducts() {
  try {
    const response = await fetch('/api/products', {
      cache: 'no-store',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (!response.ok) {
      console.log('Failed to fetch products');
      return;
    }

    const products = await response.json();
    document.getElementById('productCount').textContent = `${products.length} products`;

    const tbody = document.getElementById('productsTable');

    if (!Array.isArray(products) || products.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="empty-msg">No products yet. Add your first product! 📦</td></tr>';
      return;
    }

    tbody.innerHTML = products.map(p => {
      const isLow = p.quantity <= p.lowStockThreshold;
      return `
        <tr>
          <td>
            <div class="product-name">${p.name}</div>
            <div class="product-cat">${p.category}</div>
          </td>
          <td><span class="qty-pill ${isLow ? 'qty-low' : 'qty-ok'}">${isLow ? '⚠' : '✓'} ${p.quantity}</span></td>
          <td>${parseFloat(p.price).toFixed(2)} TND</td>
          <td><span class="badge ${isLow ? 'badge-danger' : 'badge-success'}">${isLow ? 'Low Stock' : 'In Stock'}</span></td>
          <td><button class="btn-danger-sm" onclick="deleteProduct('${p._id}')">Delete</button></td>
        </tr>
      `;
    }).join('');

  } catch (err) {
    console.log('Error loading products:', err);
  }
}

async function addProduct() {
  const name = document.getElementById('name').value.trim();
  const category = document.getElementById('category').value.trim();
  const quantity = document.getElementById('quantity').value;
  const price = document.getElementById('price').value;
  const threshold = document.getElementById('threshold').value || 5;

  if (!name || !category || !quantity || !price) {
    alert('Please fill in all required fields!');
    return;
  }

  try {
    const response = await fetch('/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ name, category, quantity, price, lowStockThreshold: threshold })
    });

    if (response.ok) {
      document.getElementById('name').value = '';
      document.getElementById('category').value = '';
      document.getElementById('quantity').value = '';
      document.getElementById('price').value = '';
      document.getElementById('threshold').value = '';
      await loadProducts();
    } else {
      const err = await response.json();
      alert('Error: ' + err.message);
    }
  } catch (err) {
    console.log('Error adding product:', err);
  }
}

async function deleteProduct(id) {
  if (!confirm('Are you sure you want to delete this product?')) return;
  try {
    const response = await fetch(`/api/products/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (response.ok) {
      await loadProducts();
    }
  } catch (err) {
    console.log('Error deleting product:', err);
  }
}

loadProducts();