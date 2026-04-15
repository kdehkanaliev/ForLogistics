const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');

const pool = require('./db');

const schemaSql = `
  CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(30) NOT NULL DEFAULT 'SuperAdmin',
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
  );

  CREATE TABLE IF NOT EXISTS companies (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    login VARCHAR(120) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT companies_date_range_check CHECK (end_date >= start_date)
  );

  CREATE TABLE IF NOT EXISTS vehicles (
    id UUID PRIMARY KEY,
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(120),
    model VARCHAR(120),
    plate_number VARCHAR(100) NOT NULL,
    vin_code VARCHAR(120),
    year INT,
    fuel_type VARCHAR(80),
    engine_size VARCHAR(80),
    color VARCHAR(80),
    capacity NUMERIC(12, 2),
    status VARCHAR(20) NOT NULL DEFAULT 'active',
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT vehicles_status_check CHECK (status IN ('active', 'inactive'))
  );

  CREATE TABLE IF NOT EXISTS documents (
    id UUID PRIMARY KEY,
    vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    document_number VARCHAR(120) NOT NULL,
    issue_date DATE,
    start_date DATE,
    expiry_date DATE NOT NULL,
    file_url TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
  );

  CREATE INDEX IF NOT EXISTS idx_companies_login ON companies(login);
  CREATE INDEX IF NOT EXISTS idx_vehicles_company_id ON vehicles(company_id);
  CREATE INDEX IF NOT EXISTS idx_vehicles_plate_number ON vehicles(plate_number);
  CREATE INDEX IF NOT EXISTS idx_documents_vehicle_id ON documents(vehicle_id);
  CREATE INDEX IF NOT EXISTS idx_documents_expiry_date ON documents(expiry_date);
`;

async function seedSuperAdmin() {
  const username = process.env.SUPERADMIN_USERNAME;
  const password = process.env.SUPERADMIN_PASSWORD;

  if (!username || !password) {
    return;
  }

  const existingUser = await pool.query(
    'SELECT id FROM users WHERE username = $1 LIMIT 1',
    [username]
  );

  if (existingUser.rows.length > 0) {
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await pool.query(
    `INSERT INTO users (id, username, password, role)
     VALUES ($1, $2, $3, $4)`,
    [uuidv4(), username, hashedPassword, 'SuperAdmin']
  );
}

async function initializeDatabase() {
  await pool.query(schemaSql);
  await seedSuperAdmin();
}

module.exports = {
  initializeDatabase
};
