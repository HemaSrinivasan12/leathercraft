const router = require('express').Router();
const {
  signup,
  login,
  adminLogin,
  me,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/signup', signup);
router.post('/login', login);
router.post('/admin-login', adminLogin);
router.get('/me', protect, me);

module.exports = router;

