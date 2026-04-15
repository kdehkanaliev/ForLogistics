const express = require('express');

const notificationController = require('../controllers/notificationController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

const router = express.Router();

router.use(authMiddleware, roleMiddleware('SuperAdmin', 'Company'));

router.get('/', notificationController.getNotifications);

module.exports = router;
