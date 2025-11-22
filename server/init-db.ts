import { sql } from 'drizzle-orm';
import { db, pool } from './db';

async function initDatabase() {
  console.log('🔧 Initializing database...\n');

  try {
    // Create enums
    console.log('Creating enums...');
    await db.execute(sql`
      DO $$ BEGIN
        CREATE TYPE user_role AS ENUM ('ADMIN', 'STOCK_MANAGER', 'WAREHOUSE_STAFF');
      EXCEPTION
        WHEN duplicate_object THEN null;
      END $$;
    `);

    await db.execute(sql`
      DO $$ BEGIN
        CREATE TYPE document_status AS ENUM ('DRAFT', 'WAITING', 'READY', 'DONE', 'CANCELED');
      EXCEPTION
        WHEN duplicate_object THEN null;
      END $$;
    `);
    console.log('✓ Enums created\n');

    // Create tables
    console.log('Creating tables...');

    // Users table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid(),
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        full_name TEXT NOT NULL,
        role user_role NOT NULL DEFAULT 'WAREHOUSE_STAFF',
        otp TEXT,
        otp_expires_at TIMESTAMP,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);

    // Warehouses table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS warehouses (
        id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid(),
        name TEXT NOT NULL,
        code TEXT NOT NULL UNIQUE,
        address TEXT,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);

    // Locations table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS locations (
        id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid(),
        warehouse_id VARCHAR(36) NOT NULL REFERENCES warehouses(id) ON DELETE CASCADE,
        name TEXT NOT NULL,
        code TEXT NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);

    // Products table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS products (
        id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid(),
        name TEXT NOT NULL,
        sku TEXT NOT NULL UNIQUE,
        category TEXT,
        uom TEXT NOT NULL,
        reorder_point INTEGER,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);

    // Stock table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS stock (
        id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid(),
        product_id VARCHAR(36) NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        location_id VARCHAR(36) NOT NULL REFERENCES locations(id) ON DELETE CASCADE,
        quantity REAL NOT NULL DEFAULT 0,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
        UNIQUE(product_id, location_id)
      );
    `);

    // Receipts table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS receipts (
        id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid(),
        reference TEXT NOT NULL UNIQUE,
        supplier TEXT NOT NULL,
        status document_status NOT NULL DEFAULT 'DRAFT',
        created_by_id VARCHAR(36) NOT NULL REFERENCES users(id),
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);

    // Receipt Items table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS receipt_items (
        id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid(),
        receipt_id VARCHAR(36) NOT NULL REFERENCES receipts(id) ON DELETE CASCADE,
        product_id VARCHAR(36) NOT NULL REFERENCES products(id),
        location_id VARCHAR(36) NOT NULL REFERENCES locations(id),
        qty REAL NOT NULL
      );
    `);

    // Delivery Orders table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS delivery_orders (
        id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid(),
        reference TEXT NOT NULL UNIQUE,
        customer TEXT NOT NULL,
        status document_status NOT NULL DEFAULT 'DRAFT',
        created_by_id VARCHAR(36) NOT NULL REFERENCES users(id),
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);

    // Delivery Order Items table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS delivery_order_items (
        id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid(),
        delivery_order_id VARCHAR(36) NOT NULL REFERENCES delivery_orders(id) ON DELETE CASCADE,
        product_id VARCHAR(36) NOT NULL REFERENCES products(id),
        location_id VARCHAR(36) NOT NULL REFERENCES locations(id),
        qty REAL NOT NULL
      );
    `);

    // Transfers table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS transfers (
        id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid(),
        reference TEXT NOT NULL UNIQUE,
        status document_status NOT NULL DEFAULT 'DRAFT',
        created_by_id VARCHAR(36) NOT NULL REFERENCES users(id),
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);

    // Transfer Items table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS transfer_items (
        id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid(),
        transfer_id VARCHAR(36) NOT NULL REFERENCES transfers(id) ON DELETE CASCADE,
        product_id VARCHAR(36) NOT NULL REFERENCES products(id),
        from_location_id VARCHAR(36) NOT NULL REFERENCES locations(id),
        to_location_id VARCHAR(36) NOT NULL REFERENCES locations(id),
        qty REAL NOT NULL
      );
    `);

    // Adjustments table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS adjustments (
        id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid(),
        reference TEXT NOT NULL UNIQUE,
        reason TEXT NOT NULL,
        created_by_id VARCHAR(36) NOT NULL REFERENCES users(id),
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);

    // Adjustment Items table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS adjustment_items (
        id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid(),
        adjustment_id VARCHAR(36) NOT NULL REFERENCES adjustments(id) ON DELETE CASCADE,
        product_id VARCHAR(36) NOT NULL REFERENCES products(id),
        location_id VARCHAR(36) NOT NULL REFERENCES locations(id),
        counted_qty REAL NOT NULL,
        system_qty REAL NOT NULL,
        variance REAL NOT NULL
      );
    `);

    // Stock Ledger table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS stock_ledger (
        id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid(),
        product_id VARCHAR(36) NOT NULL REFERENCES products(id),
        location_from VARCHAR(36) REFERENCES locations(id),
        location_to VARCHAR(36) REFERENCES locations(id),
        change REAL NOT NULL,
        reason TEXT NOT NULL,
        reference_id VARCHAR(36),
        created_by_id VARCHAR(36) NOT NULL REFERENCES users(id),
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);

    console.log('✓ Tables created\n');

    console.log('✅ Database initialized successfully!');
    
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    throw error;
  } finally {
    await pool.end();
  }
}

initDatabase();
