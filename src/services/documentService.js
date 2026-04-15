const { v4: uuidv4 } = require('uuid');

const documentModel = require('../models/documentModel');
const vehicleModel = require('../models/vehicleModel');
const ApiError = require('../utils/ApiError');
const { requireFields, isValidDate } = require('../utils/validators');

async function createDocument(payload, file, user) {
  requireFields(payload, ['vehicle_id', 'name', 'document_number', 'expiry_date']);

  if (!file) {
    throw new ApiError(400, 'Document file is required');
  }

  if (!isValidDate(payload.expiry_date)) {
    throw new ApiError(400, 'expiry_date is invalid');
  }

  const companyId = user.role === 'Company' ? user.companyId : null;
  const vehicle = await vehicleModel.findVehicleById(payload.vehicle_id, companyId);

  if (!vehicle) {
    throw new ApiError(404, 'Vehicle not found');
  }

  return documentModel.createDocument({
    id: uuidv4(),
    vehicle_id: payload.vehicle_id,
    name: payload.name,
    document_number: payload.document_number,
    issue_date: payload.issue_date || null,
    start_date: payload.start_date || null,
    expiry_date: payload.expiry_date,
    file_url: `/uploads/${file.filename}`
  });
}

async function getDocumentById(id, user) {
  const companyId = user.role === 'Company' ? user.companyId : null;
  const document = await documentModel.findDocumentById(id, companyId);

  if (!document) {
    throw new ApiError(404, 'Document not found');
  }

  return document;
}

async function deleteDocument(id, user) {
  const companyId = user.role === 'Company' ? user.companyId : null;
  const deleted = await documentModel.deleteDocument(id, companyId);

  if (!deleted) {
    throw new ApiError(404, 'Document not found');
  }
}

module.exports = {
  createDocument,
  getDocumentById,
  deleteDocument,
  getDocumentsByVehicle: documentModel.getDocumentsByVehicle,
  getNotifications: documentModel.getNotifications
};
