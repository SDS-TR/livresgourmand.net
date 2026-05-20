const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/commentaireController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

router.post('/', auth, ctrl.create);
router.get('/en-attente', auth, role('editeur', 'administrateur'), ctrl.getPending);
router.put('/:id/valider', auth, role('editeur', 'administrateur'), ctrl.validate);
router.delete('/:id', auth, role('editeur', 'administrateur'), ctrl.reject);

module.exports = router;
