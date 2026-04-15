const pool = require('../config/db');

async function createCompany(company) {
  const result = await pool.query(
    `INSERT INTO companies (id, name, login, password, description, start_date, end_date)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id, name, login, description, start_date, end_date, created_at`,
    [
      company.id,
      company.name,
      company.login,
      company.password,
      company.description,
      company.start_date,
      company.end_date
    ]
  );

  return result.rows[0];
}

async function findByLogin(login) {
  const result = await pool.query(
    'SELECT * FROM companies WHERE login = $1 LIMIT 1',
    [login]
  );

  return result.rows[0] || null;
}

async function findById(id) {
  const result = await pool.query(
    `SELECT id, name, login, description, start_date, end_date, created_at
     FROM companies
     WHERE id = $1
     LIMIT 1`,
    [id]
  );

  return result.rows[0] || null;
}

async function getAllCompanies() {
  const result = await pool.query(
    `SELECT id, name, login, description, start_date, end_date, created_at
     FROM companies
     ORDER BY created_at DESC`
  );

  return result.rows;
}

async function updateCompany(id, updates) {
  const result = await pool.query(
    `UPDATE companies
     SET name = $2,
         login = $3,
         password = COALESCE($4, password),
         description = $5,
         start_date = $6,
         end_date = $7
     WHERE id = $1
     RETURNING id, name, login, description, start_date, end_date, created_at`,
    [
      id,
      updates.name,
      updates.login,
      updates.password,
      updates.description,
      updates.start_date,
      updates.end_date
    ]
  );

  return result.rows[0] || null;
}

async function deleteCompany(id) {
  const result = await pool.query(
    'DELETE FROM companies WHERE id = $1 RETURNING id',
    [id]
  );

  return result.rows[0] || null;
}

module.exports = {
  createCompany,
  findByLogin,
  findById,
  getAllCompanies,
  updateCompany,
  deleteCompany
};
