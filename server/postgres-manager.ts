import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { Client } from "pg";

const PGDATA = "/tmp/pgdata";
const PGRUN = "/run/postgresql";
let postgresProcess: any = null;

export async function ensurePostgres() {
  // Check if using cloud database (not localhost)
  if (process.env.PGHOST && process.env.PGHOST.trim() && !process.env.PGHOST.includes("localhost")) {
    console.log("Using cloud database, skipping PostgreSQL startup");
    return;
  }

  // Ensure directories exist
  mkdirSync(PGDATA, { recursive: true });
  mkdirSync(PGRUN, { recursive: true });

  // Check if PostgreSQL is already running
  const isRunning = await checkPostgres();
  if (isRunning) {
    console.log("✓ PostgreSQL already running");
    return;
  }

  // Build clean environment (no PG variables at all)
  const cleanEnv: Record<string, string> = {};
  const safeKeys = ["PATH", "HOME", "USER", "LANG", "TERM", "LC_ALL", "LC_CTYPE"];
  safeKeys.forEach(key => {
    if (process.env[key]) {
      cleanEnv[key] = process.env[key] as string;
    }
  });

  // Initialize PostgreSQL if needed
  if (!existsSync(`${PGDATA}/PG_VERSION`)) {
    console.log("Initializing PostgreSQL...");
    try {
      const result = spawnSync("initdb", ["-D", PGDATA, "--no-locale", "--encoding=UTF8"], {
        env: cleanEnv,
        stdio: "pipe",
        timeout: 30000,
      });
      
      if (result.status !== 0) {
        throw new Error(`initdb failed: ${result.stderr?.toString().split('\n')[0] || 'Unknown error'}`);
      }
      console.log("✓ PostgreSQL initialized");
    } catch (error: any) {
      console.warn("initdb warning:", error.message);
      // Continue anyway, postgres might still work
    }
  }

  // Start PostgreSQL
  console.log("Starting PostgreSQL...");
  try {
    postgresProcess = spawn("postgres", ["-D", PGDATA, "-k", PGRUN], {
      stdio: "pipe",
      env: cleanEnv,
      detached: false,
    });

    postgresProcess.on("error", (err: any) => {
      console.error("PostgreSQL process error:", err.message);
    });

    // Wait for PostgreSQL to be ready
    for (let i = 0; i < 20; i++) {
      const connected = await checkPostgres();
      if (connected) {
        console.log("✓ PostgreSQL started and ready");
        return;
      }
      await new Promise(r => setTimeout(r, 300));
    }

    console.warn("PostgreSQL may not be responding, continuing anyway...");
  } catch (error) {
    console.warn("PostgreSQL startup warning:", error);
  }
}

async function checkPostgres(): Promise<boolean> {
  return new Promise((resolve) => {
    const client = new Client({
      host: process.env.PGHOST || "localhost",
      port: parseInt(process.env.PGPORT || "5432", 10),
      database: "postgres",
      user: "postgres",
      password: process.env.PGPASSWORD || "",
      statement_timeout: 1000,
      connectionTimeoutMillis: 1000,
    });

    client.connect()
      .then(() => {
        client.end().catch(() => {});
        resolve(true);
      })
      .catch(() => {
        resolve(false);
      });
  });
}

export function stopPostgres() {
  if (postgresProcess) {
    try {
      postgresProcess.kill("SIGTERM");
    } catch {}
  }
}
