const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/avisController');
const auth = require('../middleware/authMiddleware');

router.get('/options', ctrl.getOptions);
router.post('/', auth, ctrl.create);

module.exports = router;
