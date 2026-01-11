import { db } from "./db";
import {
  products,
  reviews,
  orders,
  customOrders,
  type InsertOrder,
  type InsertCustomOrder,
  type Product,
  type Review,
  type Order,
  type CustomOrder
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  getReviews(): Promise<Review[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  createCustomOrder(order: InsertCustomOrder): Promise<CustomOrder>;
}

export class DatabaseStorage implements IStorage {
  async getProducts(): Promise<Product[]> {
    return await db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async getReviews(): Promise<Review[]> {
    return await db.select().from(reviews);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const [order] = await db.insert(orders).values(insertOrder).returning();
    return order;
  }

  async createCustomOrder(insertCustomOrder: InsertCustomOrder): Promise<CustomOrder> {
    const [order] = await db.insert(customOrders).values(insertCustomOrder).returning();
    return order;
  }
}

export const storage = new DatabaseStorage();
