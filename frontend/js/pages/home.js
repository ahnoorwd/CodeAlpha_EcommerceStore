const grid = document.getElementById('product-grid');

async function loadProducts(search = '') {
  grid.innerHTML = '<p>Loading...</p>';
  try {
    const products = await apiRequest(`/products?search=${encodeURIComponent(search)}`);
    if (products.length === 0) {
      grid.innerHTML = '<p>No products found.</p>';
      return;
    }
    grid.innerHTML = products.map(p => `
      <div class="card">
        <img src="${p.image}" alt="${p.name}">
        <span class="text-xs uppercase text-gray-500">${p.category}</span>
        <h3 class="font-semibold">${p.name}</h3>
        <p class="price">৳${p.price}</p>
        <a href="product.html?id=${p._id}" class="btn mt-auto">View details</a>
      </div>`).join('');
  } catch (err) {
    grid.innerHTML = `<p class="error">${err.message}</p>`;
  }
}

document.getElementById('search').addEventListener('input', e => loadProducts(e.target.value));
loadProducts();