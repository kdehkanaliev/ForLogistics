const asyncHandler = require('../utils/asyncHandler');
const { requireFields } = require('../utils/validators');
const authService = require('../services/authService');

exports.loginSuperAdmin = asyncHandler(async (req, res) => {
  requireFields(req.body, ['username', 'password']);
  const data = await authService.loginSuperAdmin(req.body);

  res.status(200).json({
    success: true,
    message: 'SuperAdmin login successful',
    data
  });
});

exports.loginCompany = asyncHandler(async (req, res) => {
  requireFields(req.body, ['login', 'password']);
  const data = await authService.loginCompany(req.body);

  res.status(200).json({
    success: true,
    message: 'Company login successful',
    data
  });
});
