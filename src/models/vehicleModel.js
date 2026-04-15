const pool = require('../config/db');

async function createVehicle(vehicle) {
  const result = await pool.query(
    `INSERT INTO vehicles (
      id, company_id, name, brand, model, plate_number, vin_code, year,
      fuel_type, engine_size, color, capacity, status
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
    RETURNING *`,
    [
      vehicle.id,
      vehicle.company_id,
      vehicle.name,
      vehicle.brand,
      vehicle.model,
      vehicle.plate_number,
      vehicle.vin_code,
      vehicle.year,
      vehicle.fuel_type,
      vehicle.engine_size,
      vehicle.color,
      vehicle.capacity,
      vehicle.status
    ]
  );

  return result.rows[0];
}

async function getVehicles({ search, status, companyId }) {
  const conditions = [];
  const values = [];

  if (companyId) {
    values.push(companyId);
    conditions.push(`v.company_id = $${values.length}`);
  }

  if (status) {
    values.push(status);
    conditions.push(`v.status = $${values.length}`);
  }

  if (search) {
    values.push(`%${search}%`);
    conditions.push(`(v.name ILIKE $${values.length} OR v.plate_number ILIKE $${values.length})`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const result = await pool.query(
    `SELECT v.*, c.name AS company_name
     FROM vehicles v
     JOIN companies c ON c.id = v.company_id
     ${whereClause}
     ORDER BY v.created_at DESC`,
    values
  );

  return result.rows;
}

async function findVehicleById(id, companyId) {
  const values = [id];
  let companyFilter = '';

  if (companyId) {
    values.push(companyId);
    companyFilter = `AND v.company_id = $${values.length}`;
  }

  const result = await pool.query(
    `SELECT v.*, c.name AS company_name
     FROM vehicles v
     JOIN companies c ON c.id = v.company_id
     WHERE v.id = $1 ${companyFilter}
     LIMIT 1`,
    values
  );

  return result.rows[0] || null;
}

async function updateVehicle(id, vehicle, companyId) {
  const values = [
    id,
    vehicle.name,
    vehicle.brand,
    vehicle.model,
    vehicle.plate_number,
    vehicle.vin_code,
    vehicle.year,
    vehicle.fuel_type,
    vehicle.engine_size,
    vehicle.color,
    vehicle.capacity,
    vehicle.status
  ];

  let companyFilter = '';

  if (companyId) {
    values.push(companyId);
    companyFilter = `AND company_id = $${values.length}`;
  }

  const result = await pool.query(
    `UPDATE vehicles
     SET name = $2,
         brand = $3,
         model = $4,
         plate_number = $5,
         vin_code = $6,
         year = $7,
         fuel_type = $8,
         engine_size = $9,
         color = $10,
         capacity = $11,
         status = $12
     WHERE id = $1 ${companyFilter}
     RETURNING *`,
    values
  );

  return result.rows[0] || null;
}

async function deleteVehicle(id, companyId) {
  const values = [id];
  let companyFilter = '';

  if (companyId) {
    values.push(companyId);
    companyFilter = `AND company_id = $${values.length}`;
  }

  const result = await pool.query(
    `DELETE FROM vehicles
     WHERE id = $1 ${companyFilter}
     RETURNING id`,
    values
  );

  return result.rows[0] || null;
}

module.exports = {
  createVehicle,
  getVehicles,
  findVehicleById,
  updateVehicle,
  deleteVehicle
};
