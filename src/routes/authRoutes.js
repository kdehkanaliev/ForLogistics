const express = require('express');

const authController = require('../controllers/authController');

const router = express.Router();

router.post('/superadmin/login', authController.loginSuperAdmin);
router.post('/company/login', authController.loginCompany);

module.exports = router;
