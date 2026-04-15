const pool = require('../config/db');

async function createDocument(document) {
  const result = await pool.query(
    `INSERT INTO documents (
      id, vehicle_id, name, document_number, issue_date, start_date, expiry_date, file_url
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING *`,
    [
      document.id,
      document.vehicle_id,
      document.name,
      document.document_number,
      document.issue_date,
      document.start_date,
      document.expiry_date,
      document.file_url
    ]
  );

  return result.rows[0];
}

async function getDocumentsByVehicle(vehicleId, companyId) {
  const values = [vehicleId];
  let companyFilter = '';

  if (companyId) {
    values.push(companyId);
    companyFilter = `AND v.company_id = $${values.length}`;
  }

  const result = await pool.query(
    `SELECT d.*, v.name AS vehicle_name, v.plate_number
     FROM documents d
     JOIN vehicles v ON v.id = d.vehicle_id
     WHERE d.vehicle_id = $1 ${companyFilter}
     ORDER BY d.expiry_date ASC`,
    values
  );

  return result.rows;
}

async function findDocumentById(id, companyId) {
  const values = [id];
  let companyFilter = '';

  if (companyId) {
    values.push(companyId);
    companyFilter = `AND v.company_id = $${values.length}`;
  }

  const result = await pool.query(
    `SELECT d.*, v.name AS vehicle_name, v.plate_number, v.company_id
     FROM documents d
     JOIN vehicles v ON v.id = d.vehicle_id
     WHERE d.id = $1 ${companyFilter}
     LIMIT 1`,
    values
  );

  return result.rows[0] || null;
}

async function deleteDocument(id, companyId) {
  const values = [id];
  let companyFilter = '';

  if (companyId) {
    values.push(companyId);
    companyFilter = `AND vehicle_id IN (
      SELECT id FROM vehicles WHERE company_id = $${values.length}
    )`;
  }

  const result = await pool.query(
    `DELETE FROM documents
     WHERE id = $1 ${companyFilter}
     RETURNING id`,
    values
  );

  return result.rows[0] || null;
}

async function getNotifications(companyId) {
  const values = [];
  let companyFilter = '';

  if (companyId) {
    values.push(companyId);
    companyFilter = `WHERE v.company_id = $1`;
  }

  const result = await pool.query(
    `SELECT
        d.id,
        d.name,
        d.document_number,
        d.expiry_date,
        d.file_url,
        v.id AS vehicle_id,
        v.name AS vehicle_name,
        v.plate_number,
        c.id AS company_id,
        c.name AS company_name,
        CASE
          WHEN d.expiry_date < CURRENT_DATE THEN 'expired'
          WHEN d.expiry_date <= CURRENT_DATE + INTERVAL '10 days' THEN 'expiring'
          ELSE 'valid'
        END AS notification_status
     FROM documents d
     JOIN vehicles v ON v.id = d.vehicle_id
     JOIN companies c ON c.id = v.company_id
     ${companyFilter}
     ${companyFilter ? 'AND' : 'WHERE'} d.expiry_date <= CURRENT_DATE + INTERVAL '10 days'
     ORDER BY d.expiry_date ASC`,
    values
  );

  return result.rows;
}

module.exports = {
  createDocument,
  getDocumentsByVehicle,
  findDocumentById,
  deleteDocument,
  getNotifications
};
