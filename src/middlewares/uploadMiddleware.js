const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const { ensureUploadDirectory } = require('../utils/fileUtils');
const ApiError = require('../utils/ApiError');

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, ensureUploadDirectory());
  },
  filename(req, file, cb) {
    const extension = path.extname(file.originalname);
    cb(null, `${uuidv4()}${extension}`);
  }
});

function fileFilter(req, file, cb) {
  const allowedTypes = [
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/webp'
  ];

  if (!allowedTypes.includes(file.mimetype)) {
    return cb(new ApiError(400, 'Only PDF, JPEG, PNG, and WEBP files are allowed'));
  }

  return cb(null, true);
}

module.exports = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});
