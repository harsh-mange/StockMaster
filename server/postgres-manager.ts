import { spawn, execSync } from "node:child_process";
import { existsSync } from "node:fs";

const PGDATA = "/tmp/pgdata";
let postgresProcess: any = null;

export async function startPostgres() {
  if (!existsSync(PGDATA)) {
    throw new Error("PostgreSQL data directory not initialized");
  }

  // Start PostgreSQL without fork mode  
  console.log("Starting PostgreSQL...");
  postgresProcess = spawn("postgres", ["-D", PGDATA, "-F"], {
    stdio: "pipe",
    detached: false,
  });

  postgresProcess.on("error", (err: any) => {
    console.error("PostgreSQL error:", err.message);
  });

  // Wait for PostgreSQL to be ready
  let ready = false;
  for (let i = 0; i < 30; i++) {
    try {
      execSync(`timeout 1 pg_isready -h /tmp 2>/dev/null || timeout 1 psql -h localhost -d postgres -c "SELECT 1" 2>/dev/null`, {
        stdio: "pipe",
      });
      ready = true;
      console.log("✓ PostgreSQL is ready");
      break;
    } catch {
      await new Promise(r => setTimeout(r, 200));
    }
  }

  if (!ready) {
    throw new Error("PostgreSQL failed to start");
  }
}

export function stopPostgres() {
  if (postgresProcess) {
    postgresProcess.kill();
  }
}
