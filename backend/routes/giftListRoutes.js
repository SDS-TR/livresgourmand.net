const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/giftListController');
const auth = require('../middleware/authMiddleware');

router.get('/code/:code', ctrl.getByCode);
router.get('/', auth, ctrl.getMine);
router.post('/', auth, ctrl.create);
router.post('/:id/items', auth, ctrl.addItem);
router.delete('/:id', auth, ctrl.delete);

module.exports = router;
