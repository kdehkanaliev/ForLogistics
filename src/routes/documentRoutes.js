const express = require('express');

const documentController = require('../controllers/documentController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const upload = require('../middlewares/uploadMiddleware');

const router = express.Router();

router.use(authMiddleware, roleMiddleware('SuperAdmin', 'Company'));

router.post('/', upload.single('file'), documentController.createDocument);
router.get('/vehicle/:vehicleId', documentController.getDocumentsByVehicle);
router.get('/:id', documentController.getDocument);
router.delete('/:id', documentController.deleteDocument);

module.exports = router;
