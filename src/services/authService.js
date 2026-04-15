const bcrypt = require('bcrypt');

const userModel = require('../models/userModel');
const companyModel = require('../models/companyModel');
const ApiError = require('../utils/ApiError');
const { generateToken } = require('../utils/jwt');

async function loginSuperAdmin({ username, password }) {
  const user = await userModel.findByUsername(username);

  if (!user) {
    throw new ApiError(401, 'Invalid username or password');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid username or password');
  }

  return {
    token: generateToken({
      id: user.id,
      role: user.role,
      username: user.username
    }),
    user: {
      id: user.id,
      username: user.username,
      role: user.role
    }
  };
}

async function loginCompany({ login, password }) {
  const company = await companyModel.findByLogin(login);

  if (!company) {
    throw new ApiError(401, 'Invalid login or password');
  }

  const isPasswordValid = await bcrypt.compare(password, company.password);

  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid login or password');
  }

  const today = new Date();
  const startDate = new Date(company.start_date);
  const endDate = new Date(company.end_date);
  endDate.setHours(23, 59, 59, 999);

  if (today < startDate || today > endDate) {
    throw new ApiError(403, 'Company account is not active for the current date');
  }

  return {
    token: generateToken({
      id: company.id,
      role: 'Company',
      companyId: company.id,
      login: company.login,
      name: company.name
    }),
    company: {
      id: company.id,
      name: company.name,
      login: company.login,
      start_date: company.start_date,
      end_date: company.end_date
    }
  };
}

module.exports = {
  loginSuperAdmin,
  loginCompany
};
