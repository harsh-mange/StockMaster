import { sql } from "drizzle-orm";
import {
  pgTable,
  text,
  varchar,
  integer,
  real,
  timestamp,
  pgEnum,
  unique,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enums
export const userRoleEnum = pgEnum("user_role", [
  "ADMIN",
  "STOCK_MANAGER",
  "WAREHOUSE_STAFF",
]);

export const documentStatusEnum = pgEnum("document_status", [
  "DRAFT",
  "WAITING",
  "READY",
  "DONE",
  "CANCELED",
]);

// Users table
export const users = pgTable("users", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name").notNull(),
  role: userRoleEnum("role").notNull().default("WAREHOUSE_STAFF"),
  otp: text("otp"),
  otpExpiresAt: timestamp("otp_expires_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users)
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    otp: true,
    otpExpiresAt: true,
  })
  .extend({
    email: z.string().email().or(z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)),
  });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Warehouses table
export const warehouses = pgTable("warehouses", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  code: text("code").notNull().unique(),
  address: text("address"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertWarehouseSchema = createInsertSchema(warehouses).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertWarehouse = z.infer<typeof insertWarehouseSchema>;
export type Warehouse = typeof warehouses.$inferSelect;

// Locations table
export const locations = pgTable("locations", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  warehouseId: varchar("warehouse_id", { length: 36 })
    .notNull()
    .references(() => warehouses.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  code: text("code").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertLocationSchema = createInsertSchema(locations).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertLocation = z.infer<typeof insertLocationSchema>;
export type Location = typeof locations.$inferSelect;

// Products table
export const products = pgTable("products", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  sku: text("sku").notNull().unique(),
  category: text("category"),
  uom: text("uom").notNull(),
  reorderPoint: integer("reorder_point"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

// Stock table (per product-location)
export const stock = pgTable(
  "stock",
  {
    id: varchar("id", { length: 36 })
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    productId: varchar("product_id", { length: 36 })
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    locationId: varchar("location_id", { length: 36 })
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    quantity: real("quantity").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    uniqueProductLocation: unique().on(table.productId, table.locationId),
  })
);

export const insertStockSchema = createInsertSchema(stock).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertStock = z.infer<typeof insertStockSchema>;
export type Stock = typeof stock.$inferSelect;

// Receipts table
export const receipts = pgTable("receipts", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  reference: text("reference").notNull().unique(),
  supplier: text("supplier").notNull(),
  status: documentStatusEnum("status").notNull().default("DRAFT"),
  createdById: varchar("created_by_id", { length: 36 })
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertReceiptSchema = createInsertSchema(receipts).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertReceipt = z.infer<typeof insertReceiptSchema>;
export type Receipt = typeof receipts.$inferSelect;

// Receipt Items table
export const receiptItems = pgTable("receipt_items", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  receiptId: varchar("receipt_id", { length: 36 })
    .notNull()
    .references(() => receipts.id, { onDelete: "cascade" }),
  productId: varchar("product_id", { length: 36 })
    .notNull()
    .references(() => products.id),
  locationId: varchar("location_id", { length: 36 })
    .notNull()
    .references(() => locations.id),
  qty: real("qty").notNull(),
});

export const insertReceiptItemSchema = createInsertSchema(receiptItems).omit({
  id: true,
});

export type InsertReceiptItem = z.infer<typeof insertReceiptItemSchema>;
export type ReceiptItem = typeof receiptItems.$inferSelect;

// Delivery Orders table
export const deliveryOrders = pgTable("delivery_orders", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  reference: text("reference").notNull().unique(),
  customer: text("customer").notNull(),
  status: documentStatusEnum("status").notNull().default("DRAFT"),
  createdById: varchar("created_by_id", { length: 36 })
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertDeliveryOrderSchema = createInsertSchema(
  deliveryOrders
).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertDeliveryOrder = z.infer<typeof insertDeliveryOrderSchema>;
export type DeliveryOrder = typeof deliveryOrders.$inferSelect;

// Delivery Order Items table
export const deliveryOrderItems = pgTable("delivery_order_items", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  deliveryOrderId: varchar("delivery_order_id", { length: 36 })
    .notNull()
    .references(() => deliveryOrders.id, { onDelete: "cascade" }),
  productId: varchar("product_id", { length: 36 })
    .notNull()
    .references(() => products.id),
  locationId: varchar("location_id", { length: 36 })
    .notNull()
    .references(() => locations.id),
  qty: real("qty").notNull(),
});

export const insertDeliveryOrderItemSchema = createInsertSchema(
  deliveryOrderItems
).omit({
  id: true,
});

export type InsertDeliveryOrderItem = z.infer<
  typeof insertDeliveryOrderItemSchema
>;
export type DeliveryOrderItem = typeof deliveryOrderItems.$inferSelect;

// Transfers table
export const transfers = pgTable("transfers", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  reference: text("reference").notNull().unique(),
  status: documentStatusEnum("status").notNull().default("DRAFT"),
  createdById: varchar("created_by_id", { length: 36 })
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertTransferSchema = createInsertSchema(transfers).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertTransfer = z.infer<typeof insertTransferSchema>;
export type Transfer = typeof transfers.$inferSelect;

// Transfer Items table
export const transferItems = pgTable("transfer_items", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  transferId: varchar("transfer_id", { length: 36 })
    .notNull()
    .references(() => transfers.id, { onDelete: "cascade" }),
  productId: varchar("product_id", { length: 36 })
    .notNull()
    .references(() => products.id),
  fromLocationId: varchar("from_location_id", { length: 36 })
    .notNull()
    .references(() => locations.id),
  toLocationId: varchar("to_location_id", { length: 36 })
    .notNull()
    .references(() => locations.id),
  qty: real("qty").notNull(),
});

export const insertTransferItemSchema = createInsertSchema(transferItems).omit({
  id: true,
});

export type InsertTransferItem = z.infer<typeof insertTransferItemSchema>;
export type TransferItem = typeof transferItems.$inferSelect;

// Adjustments table
export const adjustments = pgTable("adjustments", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  reference: text("reference").notNull().unique(),
  reason: text("reason").notNull(),
  createdById: varchar("created_by_id", { length: 36 })
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertAdjustmentSchema = createInsertSchema(adjustments).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertAdjustment = z.infer<typeof insertAdjustmentSchema>;
export type Adjustment = typeof adjustments.$inferSelect;

// Adjustment Items table
export const adjustmentItems = pgTable("adjustment_items", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  adjustmentId: varchar("adjustment_id", { length: 36 })
    .notNull()
    .references(() => adjustments.id, { onDelete: "cascade" }),
  productId: varchar("product_id", { length: 36 })
    .notNull()
    .references(() => products.id),
  locationId: varchar("location_id", { length: 36 })
    .notNull()
    .references(() => locations.id),
  countedQty: real("counted_qty").notNull(),
  systemQty: real("system_qty").notNull(),
  variance: real("variance").notNull(),
});

export const insertAdjustmentItemSchema = createInsertSchema(
  adjustmentItems
).omit({
  id: true,
});

export type InsertAdjustmentItem = z.infer<typeof insertAdjustmentItemSchema>;
export type AdjustmentItem = typeof adjustmentItems.$inferSelect;

// Stock Ledger table (audit trail)
export const stockLedger = pgTable("stock_ledger", {
  id: varchar("id", { length: 36 })
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  productId: varchar("product_id", { length: 36 })
    .notNull()
    .references(() => products.id),
  locationFrom: varchar("location_from", { length: 36 }).references(
    () => locations.id
  ),
  locationTo: varchar("location_to", { length: 36 }).references(
    () => locations.id
  ),
  change: real("change").notNull(),
  reason: text("reason").notNull(),
  referenceId: varchar("reference_id", { length: 36 }),
  createdById: varchar("created_by_id", { length: 36 })
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertStockLedgerSchema = createInsertSchema(stockLedger).omit({
  id: true,
  createdAt: true,
});

export type InsertStockLedger = z.infer<typeof insertStockLedgerSchema>;
export type StockLedger = typeof stockLedger.$inferSelect;
