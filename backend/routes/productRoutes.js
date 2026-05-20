const multer = require('multer');
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + file.originalname),
});
const upload = multer({ storage });

router.get('/admin/all', auth, role('gestionnaire', 'administrateur'), ctrl.getAllAdmin);
router.get('/rapport-ventes', auth, role('gestionnaire', 'administrateur'), ctrl.salesReport);
router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', auth, role('gestionnaire', 'administrateur'), upload.single('image'), ctrl.create);
router.put('/:id', auth, role('gestionnaire', 'administrateur'), upload.single('image'), ctrl.update);
router.delete('/:id', auth, role('gestionnaire', 'administrateur'), ctrl.delete);

module.exports = router;
