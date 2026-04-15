require('dotenv').config();

const app = require('./app');
const { initializeDatabase } = require('./src/config/initDb');
const { ensureUploadDirectory } = require('./src/utils/fileUtils');

const PORT = process.env.PORT || 5000;

async function bootstrap() {
  try {
    ensureUploadDirectory();
    await initializeDatabase();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

bootstrap();
