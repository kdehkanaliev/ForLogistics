module.exports = (error, req, res, next) => {
  const statusCode = error.statusCode || (error.name === 'MulterError' ? 400 : 500);

  res.status(statusCode).json({
    success: false,
    message: error.message || 'Internal server error'
  });
};

module.exports.notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
};
