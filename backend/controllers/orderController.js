const Order = require('../models/Order');
const Product = require('../models/Product');

// POST /api/orders   body: { items: [{ productId, quantity }], shippingAddress: {...} }
exports.createOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;
    if (!items || items.length === 0)
      return res.status(400).json({ message: 'Cart is empty' });

    // Check every product and calculate the total on the server
    const orderItems = [];
    let total = 0;

    for (const item of items) {
      const qty = Number(item.quantity);
      if (!qty || qty < 1)
        return res.status(400).json({ message: 'Invalid quantity' });

      const product = await Product.findById(item.productId);
      if (!product)
        return res.status(404).json({ message: 'Product not found' });
      if (product.stock < qty)
        return res.status(400).json({ message: `Not enough stock for ${product.name}` });

      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: qty
      });
      total += product.price * qty;
    }

    // Reduce stock
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      totalPrice: total
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/orders/my
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/orders/:id   (only the owner can see it)
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order || order.user.toString() !== req.user._id.toString())
      return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: 'Invalid order id' });
  }
};