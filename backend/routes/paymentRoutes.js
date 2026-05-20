const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/paymentController');
const auth = require('../middleware/authMiddleware');
const optionalAuth = require('../middleware/optionalAuth');
const role = require('../middleware/roleMiddleware');

router.post('/checkout', optionalAuth, ctrl.createCheckoutSession);
router.get('/confirm', ctrl.confirmSession);
router.get('/mes-paiements', auth, ctrl.getMyPayments);
router.get('/', auth, role('administrateur'), ctrl.getAllPayments);

module.exports = router;
