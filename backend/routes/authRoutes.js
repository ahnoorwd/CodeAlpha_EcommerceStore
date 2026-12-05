const router = require('express').Router();
const auth = require('../middleware/auth');
const { syncUser, getMe } = require('../controllers/authController');

router.post('/sync', auth, syncUser);
router.get('/me', auth, getMe);

module.exports = router;