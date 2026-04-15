const { v4: uuidv4 } = require('uuid');

const companyModel = require('../models/companyModel');
const vehicleModel = require('../models/vehicleModel');
const ApiError = require('../utils/ApiError');
const { requireFields, validateStatus } = require('../utils/validators');

async function createVehicle(payload, user) {
  const requiredFields = ['name', 'plate_number'];
  if (user.role === 'SuperAdmin') {
    requiredFields.push('company_id');
  }

  requireFields(payload, requiredFields);
  validateStatus(payload.status || 'active');

  const companyId = user.role === 'Company' ? user.companyId : payload.company_id;
  const company = await companyModel.findById(companyId);
  if (!company) {
    throw new ApiError(404, 'Company not found');
  }

  return vehicleModel.createVehicle({
    id: uuidv4(),
    company_id: companyId,
    name: payload.name,
    brand: payload.brand || null,
    model: payload.model || null,
    plate_number: payload.plate_number,
    vin_code: payload.vin_code || null,
    year: payload.year || null,
    fuel_type: payload.fuel_type || null,
    engine_size: payload.engine_size || null,
    color: payload.color || null,
    capacity: payload.capacity || null,
    status: payload.status || 'active'
  });
}

async function getVehicleById(id, user) {
  const companyId = user.role === 'Company' ? user.companyId : null;
  const vehicle = await vehicleModel.findVehicleById(id, companyId);

  if (!vehicle) {
    throw new ApiError(404, 'Vehicle not found');
  }

  return vehicle;
}

async function updateVehicle(id, payload, user) {
  requireFields(payload, ['name', 'plate_number']);
  validateStatus(payload.status || 'active');

  const companyId = user.role === 'Company' ? user.companyId : null;
  const updatedVehicle = await vehicleModel.updateVehicle(
    id,
    {
      name: payload.name,
      brand: payload.brand || null,
      model: payload.model || null,
      plate_number: payload.plate_number,
      vin_code: payload.vin_code || null,
      year: payload.year || null,
      fuel_type: payload.fuel_type || null,
      engine_size: payload.engine_size || null,
      color: payload.color || null,
      capacity: payload.capacity || null,
      status: payload.status || 'active'
    },
    companyId
  );

  if (!updatedVehicle) {
    throw new ApiError(404, 'Vehicle not found');
  }

  return updatedVehicle;
}

async function deleteVehicle(id, user) {
  const companyId = user.role === 'Company' ? user.companyId : null;
  const deleted = await vehicleModel.deleteVehicle(id, companyId);

  if (!deleted) {
    throw new ApiError(404, 'Vehicle not found');
  }
}

module.exports = {
  createVehicle,
  getVehicleById,
  updateVehicle,
  deleteVehicle,
  getVehicles: vehicleModel.getVehicles
};
