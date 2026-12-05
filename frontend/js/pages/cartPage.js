const itemsBox = document.getElementById('cart-items');
const checkoutBox = document.getElementById('checkout-box');
const form = document.getElementById('checkout-form');

function renderCart() {
  const cart = getCart();

  if (cart.length === 0) {
    itemsBox.innerHTML = `
      <div class="p-8 text-center">
        <p class="mb-4 text-gray-500">Your cart is empty.</p>
        <a href="index.html" class="btn">Shop now</a>
      </div>`;
    checkoutBox.classList.add('hidden');
    return;
  }

  checkoutBox.classList.remove('hidden');

  itemsBox.innerHTML = cart.map(i => `
    <div class="flex flex-col gap-3 border-b p-4 last:border-b-0 sm:flex-row sm:items-center sm:gap-4">
      <img src="${i.image}" alt="${i.name}" class="h-20 w-20 rounded object-cover">

      <div class="flex-1">
        <h3 class="font-semibold">${i.name}</h3>
        <p class="text-sm text-gray-500">৳${i.price} each</p>
      </div>

      <div class="flex items-center justify-between gap-4 sm:justify-end">
        <input type="number" min="1" value="${i.quantity}"
               class="input w-20"
               onchange="changeQty('${i.productId}', this.value)">
        <span class="w-24 text-right font-semibold">৳${i.price * i.quantity}</span>
        <button class="btn-outline px-3 py-1 text-sm"
                onclick="removeItem('${i.productId}')">Remove</button>
      </div>
    </div>`).join('');

  document.getElementById('cart-total').textContent = `Total: ৳${cartTotal()}`;
}

function changeQty(productId, value) {
  updateQuantity(productId, Math.max(1, Number(value)));
  renderCart();
}

function removeItem(productId) {
  removeFromCart(productId);
  renderCart();
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (!auth.currentUser) {
    alert('Please log in to place your order.');
    window.location.href = 'login.html';
    return;
  }

  const btn = form.querySelector('button');
  btn.disabled = true;
  btn.textContent = 'Placing order...';

  try {
    await apiRequest('/orders', 'POST', {
      items: getCart().map(i => ({ productId: i.productId, quantity: i.quantity })),
      shippingAddress: {
        fullName: form.fullName.value.trim(),
        phone: form.phone.value.trim(),
        address: form.address.value.trim(),
        city: form.city.value.trim()
      }
    });
    clearCart();
    alert('Order placed successfully!');
    window.location.href = 'orders.html';
  } catch (err) {
    alert(err.message);
    btn.disabled = false;
    btn.textContent = 'Place Order';
  }
});

renderCart();