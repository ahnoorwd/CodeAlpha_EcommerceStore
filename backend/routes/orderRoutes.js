const router = require('express').Router();
const auth = require('../middleware/auth');
const { createOrder, getMyOrders, getOrderById } = require('../controllers/orderController');

router.post('/', auth, createOrder);
router.get('/my', auth, getMyOrders);     // must stay above '/:id'
router.get('/:id', auth, getOrderById);

module.exports = router;