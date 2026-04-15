const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');

const companyModel = require('../models/companyModel');
const ApiError = require('../utils/ApiError');
const { requireFields, validateDateRange } = require('../utils/validators');

async function createCompany(payload) {
  requireFields(payload, ['name', 'login', 'password', 'start_date', 'end_date']);
  validateDateRange(payload.start_date, payload.end_date, 'Company date range');

  const existingCompany = await companyModel.findByLogin(payload.login);
  if (existingCompany) {
    throw new ApiError(409, 'Company login already exists');
  }

  const hashedPassword = await bcrypt.hash(payload.password, 10);

  return companyModel.createCompany({
    id: uuidv4(),
    name: payload.name,
    login: payload.login,
    password: hashedPassword,
    description: payload.description || null,
    start_date: payload.start_date,
    end_date: payload.end_date
  });
}

async function getCompanyById(id) {
  const company = await companyModel.findById(id);
  if (!company) {
    throw new ApiError(404, 'Company not found');
  }

  return company;
}

async function updateCompany(id, payload) {
  requireFields(payload, ['name', 'login', 'start_date', 'end_date']);
  validateDateRange(payload.start_date, payload.end_date, 'Company date range');

  const existingCompanyWithLogin = await companyModel.findByLogin(payload.login);
  if (existingCompanyWithLogin && existingCompanyWithLogin.id !== id) {
    throw new ApiError(409, 'Company login already exists');
  }

  let hashedPassword = null;
  if (payload.password) {
    hashedPassword = await bcrypt.hash(payload.password, 10);
  }

  const updatedCompany = await companyModel.updateCompany(id, {
    name: payload.name,
    login: payload.login,
    password: hashedPassword,
    description: payload.description || null,
    start_date: payload.start_date,
    end_date: payload.end_date
  });

  if (!updatedCompany) {
    throw new ApiError(404, 'Company not found');
  }

  return updatedCompany;
}

async function deleteCompany(id) {
  const deleted = await companyModel.deleteCompany(id);
  if (!deleted) {
    throw new ApiError(404, 'Company not found');
  }
}

module.exports = {
  createCompany,
  getCompanyById,
  updateCompany,
  deleteCompany,
  getAllCompanies: companyModel.getAllCompanies
};
