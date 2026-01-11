import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Products (Cakes, Cookies, etc.)
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(), // stored in cents
  category: text("category").notNull(), // 'cake', 'cookie', 'custom'
  image: text("image").notNull(),
  isBestseller: boolean("is_bestseller").default(false),
});

// Reviews/Testimonials
export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  rating: integer("rating").notNull(),
  comment: text("comment").notNull(),
});

// Standard Orders
export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  items: jsonb("items").notNull(), // Array of { productId, quantity, name, price }
  total: integer("total").notNull(),
  status: text("status").notNull().default("pending"), // pending, confirmed, delivered
});

// Custom Cake Inquiries
export const customOrders = pgTable("custom_orders", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  date: text("date").notNull(), // Desired delivery date
  flavor: text("flavor").notNull(),
  size: text("size").notNull(),
  designDescription: text("design_description").notNull(),
  status: text("status").notNull().default("new"),
});

// Schemas
export const insertProductSchema = createInsertSchema(products).omit({ id: true });
export const insertReviewSchema = createInsertSchema(reviews).omit({ id: true });
export const insertOrderSchema = createInsertSchema(orders).omit({ id: true, status: true });
export const insertCustomOrderSchema = createInsertSchema(customOrders).omit({ id: true, status: true });

// Types
export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Review = typeof reviews.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type CustomOrder = typeof customOrders.$inferSelect;
export type InsertCustomOrder = z.infer<typeof insertCustomOrderSchema>;
