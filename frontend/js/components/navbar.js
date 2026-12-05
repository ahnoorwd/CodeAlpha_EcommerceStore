function renderNavbar(user) {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  const userLinks = user
    ? `<a href="orders.html" class="hover:text-red-600">My Orders</a>
       <span class="text-gray-500">Hi, ${user.displayName || user.email}</span>
       <button onclick="logout()" class="btn-outline w-full md:w-auto">Logout</button>`
    : `<a href="login.html" class="hover:text-red-600">Login</a>
       <a href="register.html" class="btn w-full md:w-auto">Register</a>`;

  nav.innerHTML = `
    <nav class="bg-white shadow">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="index.html" class="text-2xl font-bold text-red-600">ShopEase</a>

        <!-- Mobile: cart + menu button -->
        <div class="flex items-center gap-4 md:hidden">
          <a href="cart.html" class="text-sm font-medium">🛒 <span class="cart-count">0</span></a>
          <button id="menu-btn" class="rounded p-2 text-2xl hover:bg-gray-100" aria-label="Open menu">☰</button>
        </div>

        <!-- Tablet/Desktop: full links -->
        <div class="hidden items-center gap-5 text-sm font-medium md:flex">
          <a href="index.html" class="hover:text-red-600">Products</a>
          <a href="cart.html" class="hover:text-red-600">Cart (<span class="cart-count">0</span>)</a>
          ${userLinks}
        </div>
      </div>

      <!-- Mobile dropdown menu -->
      <div id="mobile-menu" class="hidden flex-col gap-3 border-t px-4 py-4 text-sm font-medium md:hidden">
        <a href="index.html" class="hover:text-red-600">Products</a>
        <a href="cart.html" class="hover:text-red-600">Cart</a>
        ${userLinks}
      </div>
    </nav>`;

  document.getElementById('menu-btn').addEventListener('click', () => {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
    menu.classList.toggle('flex');
  });

  updateCartCount();
}

renderNavbar(null);
auth.onAuthStateChanged(renderNavbar);