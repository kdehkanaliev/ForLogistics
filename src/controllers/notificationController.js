const asyncHandler = require('../utils/asyncHandler');
const documentService = require('../services/documentService');

exports.getNotifications = asyncHandler(async (req, res) => {
  const companyId = req.user.role === 'Company' ? req.user.companyId : null;
  const notifications = await documentService.getNotifications(companyId);

  res.status(200).json({
    success: true,
    data: {
      expiring: notifications.filter((item) => item.notification_status === 'expiring'),
      expired: notifications.filter((item) => item.notification_status === 'expired')
    }
  });
});
