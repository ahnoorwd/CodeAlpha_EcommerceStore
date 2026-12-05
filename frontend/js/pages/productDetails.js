const box = document.getElementById('product-detail');
const id = new URLSearchParams(window.location.search).get('id');

async function loadProduct() {
  if (!id) {
    box.innerHTML = '<p class="error">No product selected.</p>';
    return;
  }
  try {
    const p = await apiRequest(`/products/${id}`);
    document.title = `ShopEase | ${p.name}`;
    const inStock = p.stock > 0;

    box.innerHTML = `
      <img src="${p.image}" alt="${p.name}"
           class="h-64 w-full rounded-lg object-cover sm:h-80 md:h-full">

      <div class="flex flex-col gap-4">
        <span class="text-xs uppercase tracking-wide text-gray-500">${p.category}</span>
        <h1 class="text-2xl font-bold md:text-3xl">${p.name}</h1>
        <p class="text-2xl font-bold text-red-600">৳${p.price}</p>
        <p class="leading-relaxed text-gray-600">${p.description}</p>
        <p class="text-sm font-medium ${inStock ? 'text-green-600' : 'text-red-600'}">
          ${inStock ? `In stock: ${p.stock}` : 'Out of stock'}
        </p>

        <div class="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label class="flex items-center gap-2 text-sm">
            Qty
            <input id="qty" type="number" value="1" min="1" max="${p.stock}"
                   class="input w-24" ${inStock ? '' : 'disabled'}>
          </label>
          <button id="add-btn" class="btn w-full sm:w-auto" ${inStock ? '' : 'disabled'}>
            Add to cart
          </button>
        </div>
      </div>`;

    document.getElementById('add-btn').addEventListener('click', () => {
      const qty = Number(document.getElementById('qty').value);
      if (qty < 1 || qty > p.stock) {
        alert(`Please choose between 1 and ${p.stock}`);
        return;
      }
      addToCart(p, qty);
    });
  } catch (err) {
    box.innerHTML = `<p class="error">${err.message}</p>`;
  }
}

loadProduct();