import { execSync, spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { Client } from "pg";

const PGDATA = "/tmp/pgdata";

export async function ensurePostgres(): Promise<void> {
  // Try to connect to see if PostgreSQL is running
  let isRunning = await checkPostgres();
  
  if (isRunning) {
    console.log("✓ PostgreSQL is already running");
    await ensureDatabase();
    return;
  }

  // Initialize database if not exists
  if (!existsSync(PGDATA)) {
    console.log("Initializing PostgreSQL database...");
    try {
      execSync(`initdb -D ${PGDATA} --no-locale --encoding=UTF8 2>&1`, {
        stdio: ["pipe", "pipe", "pipe"],
      });
    } catch (error) {
      console.error("Failed to initialize PostgreSQL:", error);
      throw error;
    }
  }

  // Start PostgreSQL
  console.log("Starting PostgreSQL...");
  const postgres = spawn("postgres", ["-D", PGDATA], {
    stdio: "ignore",
    detached: false,
  });

  postgres.unref(); // Allow parent to exit if postgres is running

  // Wait for PostgreSQL to be ready
  for (let i = 0; i < 15; i++) {
    await new Promise(r => setTimeout(r, 500));
    isRunning = await checkPostgres();
    if (isRunning) {
      console.log("✓ PostgreSQL started successfully");
      await ensureDatabase();
      return;
    }
  }

  throw new Error("PostgreSQL failed to start");
}

async function checkPostgres(): Promise<boolean> {
  return new Promise((resolve) => {
    const client = new Client({
      host: "localhost",
      port: 5432,
      database: "postgres",
      user: "postgres",
      password: "",
      statement_timeout: 1000,
      connectionTimeoutMillis: 1000,
    });

    client.connect()
      .then(() => {
        client.end();
        resolve(true);
      })
      .catch(() => {
        resolve(false);
      });
  });
}

async function ensureDatabase() {
  const client = new Client({
    host: "localhost",
    port: 5432,
    database: "postgres",
    user: "postgres",
    password: "",
  });

  try {
    await client.connect();

    // Check if users table exists
    const result = await client.query(
      "SELECT 1 FROM information_schema.tables WHERE table_name='users' LIMIT 1"
    );

    if (result.rows.length === 0) {
      console.log("Initializing database schema...");
      try {
        // Run init-db script
        execSync("tsx server/init-db.ts 2>&1 > /tmp/init-db.log", { stdio: "pipe" });
        console.log("✓ Schema initialized");
      } catch (error) {
        console.log("Schema initialization skipped");
      }
    }

    // Check if admin user exists
    const usersResult = await client.query("SELECT COUNT(*) FROM users");
    if (parseInt(usersResult.rows[0].count) === 0) {
      console.log("Seeding database...");
      try {
        execSync("tsx server/seed.ts 2>&1 > /tmp/seed.log", { stdio: "pipe" });
        console.log("✓ Database seeded");
      } catch (error) {
        console.log("Database seeding skipped");
      }
    }
  } catch (error) {
    console.log("Database check/setup skipped (will be retried at runtime)");
  } finally {
    try {
      await client.end();
    } catch {}
  }
}
