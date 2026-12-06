const box = document.getElementById('orders');

const statusColor = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Processing: 'bg-blue-100 text-blue-800',
  Shipped: 'bg-indigo-100 text-indigo-800',
  Delivered: 'bg-green-100 text-green-800',
  Cancelled: 'bg-red-100 text-red-800'
};

(async () => {
  const user = await waitForAuth();     // wait until Firebase knows the user
  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  try {
    const orders = await apiRequest('/orders/my');

    if (orders.length === 0) {
      box.innerHTML = `
        <div class="rounded-xl bg-white p-8 text-center shadow">
          <p class="mb-4 text-gray-500">You have no orders yet.</p>
          <a href="index.html" class="btn">Start shopping</a>
        </div>`;
      return;
    }

    box.innerHTML = orders.map(o => `
      <div class="order-card">
        <div class="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p class="font-semibold">Order #${o._id.slice(-6).toUpperCase()}</p>
            <p class="text-sm text-gray-500">${new Date(o.createdAt).toLocaleString()}</p>
          </div>
          <span class="w-fit rounded-full px-3 py-1 text-xs font-semibold ${statusColor[o.status] || 'bg-gray-100'}">
            ${o.status}
          </span>
        </div>

        <ul class="divide-y text-sm">
          ${o.items.map(i => `
            <li class="flex justify-between py-2">
              <span>${i.name} × ${i.quantity}</span>
              <span>৳${i.price * i.quantity}</span>
            </li>`).join('')}
        </ul>

        <div class="mt-3 flex flex-col gap-1 border-t pt-3 text-sm sm:flex-row sm:justify-between">
          <span class="text-gray-500">
            Ship to: ${o.shippingAddress?.fullName || ''}, ${o.shippingAddress?.city || ''}
          </span>
          <span class="text-base font-bold text-red-600">Total: ৳${o.totalPrice}</span>
        </div>
      </div>`).join('');
  } catch (err) {
    box.innerHTML = `<p class="error">${err.message}</p>`;
  }
})();