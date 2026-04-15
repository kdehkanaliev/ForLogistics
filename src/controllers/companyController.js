const asyncHandler = require('../utils/asyncHandler');
const companyService = require('../services/companyService');

exports.createCompany = asyncHandler(async (req, res) => {
  const company = await companyService.createCompany(req.body);

  res.status(201).json({
    success: true,
    message: 'Company created successfully',
    data: company
  });
});

exports.getCompanies = asyncHandler(async (req, res) => {
  const companies = await companyService.getAllCompanies();

  res.status(200).json({
    success: true,
    data: companies
  });
});

exports.getCompany = asyncHandler(async (req, res) => {
  const company = await companyService.getCompanyById(req.params.id);

  res.status(200).json({
    success: true,
    data: company
  });
});

exports.updateCompany = asyncHandler(async (req, res) => {
  const company = await companyService.updateCompany(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Company updated successfully',
    data: company
  });
});

exports.deleteCompany = asyncHandler(async (req, res) => {
  await companyService.deleteCompany(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Company deleted successfully'
  });
});
