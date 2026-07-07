import fs from "fs/promises";
import pg from "pg";
import env from "dotenv";

env.config();

const connectionString =
  process.env.DB_URL ||
  (process.env.PG_USER
    ? `postgres://${process.env.PG_USER}:${process.env.PG_PASSWORD}@${process.env.PG_HOST}:${process.env.PG_PORT}/${process.env.PG_DATABASE}`
    : null);

if (!connectionString) {
  console.error(
    "No database configuration found. Set DB_URL or PG_USER/PG_PASSWORD/PG_HOST/PG_PORT/PG_DATABASE in the environment.",
  );
  process.exit(1);
}

const client = new pg.Client({
  connectionString,
  ssl: { rejectUnauthorized: false },
});

async function run() {
  try {
    await client.connect();
    const sql = await fs.readFile(
      new URL("./init.sql", import.meta.url),
      "utf8",
    );
    await client.query(sql);
    console.log("Database schema initialized successfully.");
  } catch (err) {
    console.error("Error initializing database schema:", err);
    process.exitCode = 1;
  } finally {
    await client.end();
  }
}

run();
