const asyncHandler = require('../utils/asyncHandler');
const vehicleService = require('../services/vehicleService');

exports.createVehicle = asyncHandler(async (req, res) => {
  const vehicle = await vehicleService.createVehicle(req.body, req.user);

  res.status(201).json({
    success: true,
    message: 'Vehicle created successfully',
    data: vehicle
  });
});

exports.getVehicles = asyncHandler(async (req, res) => {
  const vehicles = await vehicleService.getVehicles({
    search: req.query.search || null,
    status: req.query.status || null,
    companyId: req.user.role === 'Company' ? req.user.companyId : (req.query.company_id || null)
  });

  res.status(200).json({
    success: true,
    data: vehicles
  });
});

exports.getVehicle = asyncHandler(async (req, res) => {
  const vehicle = await vehicleService.getVehicleById(req.params.id, req.user);

  res.status(200).json({
    success: true,
    data: vehicle
  });
});

exports.updateVehicle = asyncHandler(async (req, res) => {
  const vehicle = await vehicleService.updateVehicle(req.params.id, req.body, req.user);

  res.status(200).json({
    success: true,
    message: 'Vehicle updated successfully',
    data: vehicle
  });
});

exports.deleteVehicle = asyncHandler(async (req, res) => {
  await vehicleService.deleteVehicle(req.params.id, req.user);

  res.status(200).json({
    success: true,
    message: 'Vehicle deleted successfully'
  });
});
