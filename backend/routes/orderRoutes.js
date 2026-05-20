const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/orderController');
const auth = require('../middleware/authMiddleware');
const optionalAuth = require('../middleware/optionalAuth');
const role = require('../middleware/roleMiddleware');

router.post('/checkout', optionalAuth, ctrl.createPending);
router.get('/mes-commandes', auth, ctrl.getMine);
router.get('/', auth, role('gestionnaire', 'administrateur'), ctrl.getAll);
router.get('/:id', auth, ctrl.getById);

module.exports = router;
