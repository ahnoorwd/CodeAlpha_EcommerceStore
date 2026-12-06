const getCart = () => JSON.parse(localStorage.getItem('cart') || '[]');

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(product, qty = 1) {
  const cart = getCart();
  const existing = cart.find(i => i.productId === product._id);
  if (existing) existing.quantity += qty;
  else cart.push({
    productId: product._id,
    name: product.name,
    price: product.price,
    image: product.image,
    quantity: qty
  });
  saveCart(cart);
  alert(`${product.name} added to cart`);
}

function updateQuantity(productId, qty) {
  const cart = getCart()
    .map(i => i.productId === productId ? { ...i, quantity: qty } : i)
    .filter(i => i.quantity > 0);
  saveCart(cart);
}

const removeFromCart = (id) => saveCart(getCart().filter(i => i.productId !== id));
const clearCart = () => saveCart([]);
const cartTotal = () => getCart().reduce((sum, i) => sum + i.price * i.quantity, 0);


function updateCartCount() {
  const count = getCart().reduce((n, i) => n + i.quantity, 0);
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
}