const router = require('express').Router();
const {
  createOrder,
  myOrders,
  adminListOrders,
  updateOrderStatus,
  getOrderStatus,
} = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// customer
router.post('/', createOrder); // Temporarily removed auth for testing
router.get('/my', protect, myOrders);
router.get('/:id/status', protect, getOrderStatus);

// admin
router.get('/', protect, adminOnly, adminListOrders);
router.put('/:id/status', protect, adminOnly, updateOrderStatus);

module.exports = router;

