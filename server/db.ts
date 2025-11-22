import { Pool as NeonPool, neonConfig } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-serverless";
import { Pool as PgPool } from "pg";
import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import ws from "ws";
import * as schema from "@shared/schema";

neonConfig.webSocketConstructor = ws;

// Build DATABASE_URL from Replit environment or fallback to localhost
const getDatabaseUrl = () => {
  // Try to construct from Replit individual components first
  const { PGHOST, PGPORT, PGUSER, PGPASSWORD, PGDATABASE } = process.env;
  if (PGHOST && PGHOST.trim() && PGPORT && PGPORT.trim() && PGUSER && PGUSER.trim() && PGDATABASE && PGDATABASE.trim()) {
    const password = PGPASSWORD ? `:${PGPASSWORD}` : '';
    const url = `postgresql://${PGUSER}${password}@${PGHOST}:${PGPORT}/${PGDATABASE}`;
    return url;
  }
  
  // Try DATABASE_URL if it's actually set and non-empty
  if (process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0) {
    return process.env.DATABASE_URL;
  }
  
  // Default to local PostgreSQL for development (localhost)
  return 'postgresql://localhost/postgres';
};

const connectionString = getDatabaseUrl();
console.log('Connecting to database:', connectionString.replace(/:[^:@]+@/, ':****@'));

// For localhost connections, configure to retry on startup
const pgPoolConfig = connectionString.includes('localhost') ? {
  connectionString,
  connectionTimeoutMillis: 5000,
  idleTimeoutMillis: 30000,
  max: 20,
} : { connectionString };

// Use regular pg driver for localhost, Neon for cloud connections
const isLocalhost = connectionString.includes('localhost') || connectionString.includes('127.0.0.1');

let pool: any;
let db: any;

if (isLocalhost) {
  pool = new PgPool(pgPoolConfig);
  db = drizzlePg(pool, { schema });
} else {
  pool = new NeonPool({ connectionString });
  db = drizzleNeon({ client: pool, schema });
}

export { pool, db };
