const { Pool } = require("pg");

const pool = new Pool({
  user: "macbookair",
  host: "localhost",
  database: "homework",
  password: "",
  port: 5432,
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL error:", error);
});

module.exports = pool;
