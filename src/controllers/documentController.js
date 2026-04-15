const asyncHandler = require('../utils/asyncHandler');
const documentService = require('../services/documentService');

exports.createDocument = asyncHandler(async (req, res) => {
  const document = await documentService.createDocument(req.body, req.file, req.user);

  res.status(201).json({
    success: true,
    message: 'Document uploaded successfully',
    data: document
  });
});

exports.getDocumentsByVehicle = asyncHandler(async (req, res) => {
  const companyId = req.user.role === 'Company' ? req.user.companyId : null;
  const documents = await documentService.getDocumentsByVehicle(req.params.vehicleId, companyId);

  res.status(200).json({
    success: true,
    data: documents
  });
});

exports.getDocument = asyncHandler(async (req, res) => {
  const document = await documentService.getDocumentById(req.params.id, req.user);

  res.status(200).json({
    success: true,
    data: document
  });
});

exports.deleteDocument = asyncHandler(async (req, res) => {
  await documentService.deleteDocument(req.params.id, req.user);

  res.status(200).json({
    success: true,
    message: 'Document deleted successfully'
  });
});
