const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/userController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

router.get('/', auth, role('administrateur'), ctrl.getAll);
router.post('/', auth, role('administrateur'), ctrl.createBackOffice);
router.put('/:id/role', auth, role('administrateur'), ctrl.updateRole);
router.put('/:id/actif', auth, role('administrateur'), ctrl.toggleActive);

module.exports = router;
