import pg from "pg";
import dotenv from "dotenv";
dotenv.config();

const { Client } = pg;

async function createDb() {
  const adminClient = new Client({
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: "postgres", // connect to maintenance DB
  });

  const dbName = process.env.DB_NAME;

  try {
    await adminClient.connect();
    const res = await adminClient.query("SELECT 1 FROM pg_database WHERE datname = $1", [dbName]);
    if (res.rowCount === 0) {
      await adminClient.query(`CREATE DATABASE "${dbName}"`);
      console.log(`Database '${dbName}' created ✔`);
    } else {
      console.log(`Database '${dbName}' already exists ✔`);
    }
  } catch (e) {
    console.error("Error creating database:", e);
  } finally {
    await adminClient.end();
  }
}

createDb();
