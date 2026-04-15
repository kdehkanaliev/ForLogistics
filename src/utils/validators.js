const ApiError = require('./ApiError');

function isValidDate(value) {
  return !Number.isNaN(Date.parse(value));
}

function requireFields(payload, fields) {
  const missingFields = fields.filter((field) => {
    const value = payload[field];
    return value === undefined || value === null || value === '';
  });

  if (missingFields.length > 0) {
    throw new ApiError(400, `Missing required fields: ${missingFields.join(', ')}`);
  }
}

function validateDateRange(startDate, endDate, label = 'Date range') {
  if (!isValidDate(startDate) || !isValidDate(endDate)) {
    throw new ApiError(400, `${label} is invalid`);
  }

  if (new Date(startDate) > new Date(endDate)) {
    throw new ApiError(400, `${label} is invalid: start_date must be before end_date`);
  }
}

function validateStatus(status) {
  if (status && !['active', 'inactive'].includes(status)) {
    throw new ApiError(400, 'Status must be either active or inactive');
  }
}

module.exports = {
  isValidDate,
  requireFields,
  validateDateRange,
  validateStatus
};
