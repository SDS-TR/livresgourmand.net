const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/categoryController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

router.get('/', ctrl.getAll);
router.post('/', auth, role('editeur', 'administrateur'), ctrl.create);
router.put('/:id', auth, role('editeur', 'administrateur'), ctrl.update);
router.delete('/:id', auth, role('editeur', 'administrateur'), ctrl.delete);

module.exports = router;
