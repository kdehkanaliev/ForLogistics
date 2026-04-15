const fs = require('fs');
const path = require('path');

function getUploadDirectory() {
  return path.join(process.cwd(), process.env.UPLOAD_DIR || 'uploads');
}

function ensureUploadDirectory() {
  const uploadDirectory = getUploadDirectory();

  if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory, { recursive: true });
  }

  return uploadDirectory;
}

module.exports = {
  getUploadDirectory,
  ensureUploadDirectory
};
