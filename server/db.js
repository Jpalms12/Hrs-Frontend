import sql from "mssql";
import "dotenv/config";

const pool = new sql.ConnectionPool({
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT || 1433),
  options: { encrypt: process.env.DB_ENCRYPT === "true", trustServerCertificate: process.env.DB_TRUST_CERT !== "false" },
});

export async function getPool() {
  if (!pool.connected) await pool.connect();
  return pool;
}

export { sql };