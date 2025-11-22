import { drizzle } from "drizzle-orm/neon-serverless";
import { Pool, neonConfig } from "@neondatabase/serverless";
import ws from "ws";
import * as schema from "@shared/schema";
import {
  users,
  warehouses,
  locations,
  products,
  stock,
  receipts,
  receiptItems,
  deliveryOrders,
  deliveryOrderItems,
  transfers,
  transferItems,
  stockLedger,
} from "@shared/schema";
import { hashPassword } from "./auth";

neonConfig.webSocketConstructor = ws;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set");
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool, schema });

async function seed() {
  console.log("🌱 Seeding database...");

  // Create admin user
  console.log("Creating admin user...");
  const hashedPassword = await hashPassword("Admin123!");
  const [adminUser] = await db
    .insert(users)
    .values({
      email: "admin@local",
      password: hashedPassword,
      fullName: "Admin User",
      role: "ADMIN",
    })
    .returning();

  console.log("✓ Admin user created");

  // Create warehouses
  console.log("Creating warehouses...");
  const [mainWarehouse] = await db
    .insert(warehouses)
    .values({
      name: "Main Warehouse",
      code: "MAIN",
      address: "123 Industrial Blvd, Manufacturing District",
    })
    .returning();

  const [prodWarehouse] = await db
    .insert(warehouses)
    .values({
      name: "Production",
      code: "PROD",
      address: "456 Factory Lane, Industrial Zone",
    })
    .returning();

  console.log("✓ Warehouses created");

  // Create locations
  console.log("Creating locations...");
  const [mainA1] = await db
    .insert(locations)
    .values({
      warehouseId: mainWarehouse.id,
      name: "Zone A1",
      code: "MAIN-A1",
    })
    .returning();

  const [mainA2] = await db
    .insert(locations)
    .values({
      warehouseId: mainWarehouse.id,
      name: "Zone A2",
      code: "MAIN-A2",
    })
    .returning();

  const [mainC1] = await db
    .insert(locations)
    .values({
      warehouseId: mainWarehouse.id,
      name: "Zone C1",
      code: "MAIN-C1",
    })
    .returning();

  const [prodB1] = await db
    .insert(locations)
    .values({
      warehouseId: prodWarehouse.id,
      name: "Zone B1",
      code: "PROD-B1",
    })
    .returning();

  const [prodB2] = await db
    .insert(locations)
    .values({
      warehouseId: prodWarehouse.id,
      name: "Zone B2",
      code: "PROD-B2",
    })
    .returning();

  const [prodC2] = await db
    .insert(locations)
    .values({
      warehouseId: prodWarehouse.id,
      name: "Zone C2",
      code: "PROD-C2",
    })
    .returning();

  console.log("✓ Locations created");

  // Create products
  console.log("Creating products...");
  const productsData = [
    {
      name: "Steel Plate 10mm",
      sku: "STEEL-001",
      category: "Raw Materials",
      uom: "kg",
      reorderPoint: 100,
    },
    {
      name: "Door Frame Assembly",
      sku: "FRAME-002",
      category: "Components",
      uom: "pcs",
      reorderPoint: 50,
    },
    {
      name: "Industrial Paint White",
      sku: "PAINT-003",
      category: "Raw Materials",
      uom: "liter",
      reorderPoint: 50,
    },
    {
      name: "Bolt M8x20",
      sku: "BOLT-004",
      category: "Components",
      uom: "pcs",
      reorderPoint: 500,
    },
    {
      name: "Welding Rod 3.2mm",
      sku: "WELD-005",
      category: "Raw Materials",
      uom: "kg",
      reorderPoint: 25,
    },
    {
      name: "Door Handle Set",
      sku: "HANDLE-006",
      category: "Components",
      uom: "set",
      reorderPoint: 30,
    },
    {
      name: "Safety Gloves",
      sku: "SAFE-007",
      category: "Supplies",
      uom: "pair",
      reorderPoint: 100,
    },
    {
      name: "Aluminum Sheet 5mm",
      sku: "ALUM-008",
      category: "Raw Materials",
      uom: "kg",
      reorderPoint: 75,
    },
    {
      name: "Hinge Heavy Duty",
      sku: "HINGE-009",
      category: "Components",
      uom: "pcs",
      reorderPoint: 40,
    },
    {
      name: "Glass Panel 6mm",
      sku: "GLASS-010",
      category: "Raw Materials",
      uom: "sqm",
      reorderPoint: 20,
    },
  ];

  const createdProducts = await Promise.all(
    productsData.map((p) => db.insert(products).values(p).returning())
  );

  console.log("✓ Products created");

  // Create initial stock
  console.log("Creating initial stock...");
  await db.insert(stock).values([
    { productId: createdProducts[0][0].id, locationId: mainA1.id, quantity: 250 },
    { productId: createdProducts[0][0].id, locationId: mainA2.id, quantity: 200 },
    { productId: createdProducts[1][0].id, locationId: prodB1.id, quantity: 60 },
    { productId: createdProducts[1][0].id, locationId: prodB2.id, quantity: 25 },
    { productId: createdProducts[2][0].id, locationId: mainC1.id, quantity: 25 },
    { productId: createdProducts[3][0].id, locationId: mainA1.id, quantity: 800 },
    { productId: createdProducts[4][0].id, locationId: mainA2.id, quantity: 45 },
    { productId: createdProducts[5][0].id, locationId: prodB1.id, quantity: 55 },
    { productId: createdProducts[6][0].id, locationId: mainC1.id, quantity: 120 },
    { productId: createdProducts[7][0].id, locationId: prodB2.id, quantity: 90 },
    { productId: createdProducts[8][0].id, locationId: prodB1.id, quantity: 65 },
    { productId: createdProducts[9][0].id, locationId: mainA1.id, quantity: 15 },
  ]);

  console.log("✓ Initial stock created");

  // Create sample receipts
  console.log("Creating sample receipts...");
  const [receipt1] = await db
    .insert(receipts)
    .values({
      reference: "RCPT-20251122-001",
      supplier: "Steel Supplies Ltd",
      status: "DONE",
      createdById: adminUser.id,
    })
    .returning();

  await db.insert(receiptItems).values([
    {
      receiptId: receipt1.id,
      productId: createdProducts[0][0].id,
      locationId: mainA1.id,
      qty: 50,
    },
  ]);

  await db.insert(stockLedger).values({
    productId: createdProducts[0][0].id,
    locationFrom: null,
    locationTo: mainA1.id,
    change: 50,
    reason: `Receipt ${receipt1.reference}`,
    referenceId: receipt1.id,
    createdById: adminUser.id,
  });

  const [receipt2] = await db
    .insert(receipts)
    .values({
      reference: "RCPT-20251122-002",
      supplier: "Component Distributors Inc",
      status: "WAITING",
      createdById: adminUser.id,
    })
    .returning();

  await db.insert(receiptItems).values([
    {
      receiptId: receipt2.id,
      productId: createdProducts[1][0].id,
      locationId: prodB1.id,
      qty: 30,
    },
    {
      receiptId: receipt2.id,
      productId: createdProducts[5][0].id,
      locationId: prodB1.id,
      qty: 25,
    },
  ]);

  console.log("✓ Sample receipts created");

  // Create sample deliveries
  console.log("Creating sample deliveries...");
  const [delivery1] = await db
    .insert(deliveryOrders)
    .values({
      reference: "DO-20251122-001",
      customer: "ABC Manufacturing",
      status: "DONE",
      createdById: adminUser.id,
    })
    .returning();

  await db.insert(deliveryOrderItems).values([
    {
      deliveryOrderId: delivery1.id,
      productId: createdProducts[1][0].id,
      locationId: prodB1.id,
      qty: 15,
    },
  ]);

  await db.insert(stockLedger).values({
    productId: createdProducts[1][0].id,
    locationFrom: prodB1.id,
    locationTo: null,
    change: -15,
    reason: `Delivery ${delivery1.reference}`,
    referenceId: delivery1.id,
    createdById: adminUser.id,
  });

  const [delivery2] = await db
    .insert(deliveryOrders)
    .values({
      reference: "DO-20251122-002",
      customer: "XYZ Construction",
      status: "READY",
      createdById: adminUser.id,
    })
    .returning();

  await db.insert(deliveryOrderItems).values([
    {
      deliveryOrderId: delivery2.id,
      productId: createdProducts[0][0].id,
      locationId: mainA1.id,
      qty: 40,
    },
  ]);

  console.log("✓ Sample deliveries created");

  // Create sample transfer
  console.log("Creating sample transfer...");
  const [transfer1] = await db
    .insert(transfers)
    .values({
      reference: "TRF-20251122-045",
      status: "DONE",
      createdById: adminUser.id,
    })
    .returning();

  await db.insert(transferItems).values([
    {
      transferId: transfer1.id,
      productId: createdProducts[4][0].id,
      fromLocationId: mainA2.id,
      toLocationId: prodB1.id,
      qty: 10,
    },
  ]);

  await db.insert(stockLedger).values({
    productId: createdProducts[4][0].id,
    locationFrom: mainA2.id,
    locationTo: prodB1.id,
    change: 10,
    reason: `Transfer ${transfer1.reference}`,
    referenceId: transfer1.id,
    createdById: adminUser.id,
  });

  const [transfer2] = await db
    .insert(transfers)
    .values({
      reference: "TRF-20251122-046",
      status: "WAITING",
      createdById: adminUser.id,
    })
    .returning();

  await db.insert(transferItems).values([
    {
      transferId: transfer2.id,
      productId: createdProducts[2][0].id,
      fromLocationId: mainC1.id,
      toLocationId: prodB2.id,
      qty: 5,
    },
  ]);

  console.log("✓ Sample transfers created");

  console.log("\n✅ Database seeded successfully!");
  console.log("\n📝 Test credentials:");
  console.log("  Email: admin@local");
  console.log("  Password: Admin123!");
  
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Seeding failed:", error);
  process.exit(1);
});
