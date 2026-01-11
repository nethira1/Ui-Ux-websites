import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { db } from "./db";
import { products, reviews } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.products.list.path, async (req, res) => {
    const items = await storage.getProducts();
    res.json(items);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  });

  app.get(api.reviews.list.path, async (req, res) => {
    const items = await storage.getReviews();
    res.json(items);
  });

  app.post(api.orders.create.path, async (req, res) => {
    try {
      const input = api.orders.create.input.parse(req.body);
      const order = await storage.createOrder(input);
      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.post(api.customOrders.create.path, async (req, res) => {
    try {
      const input = api.customOrders.create.input.parse(req.body);
      const order = await storage.createCustomOrder(input);
      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    await db.insert(products).values([
      {
        name: "Triple Chocolate Bliss",
        description: "Decadent layers of dark chocolate sponge with ganache filling.",
        price: 4500,
        category: "cake",
        image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d",
        isBestseller: true
      },
      {
        name: "Oreo Dream Cake",
        description: "Cookies and cream perfection with rich chocolate drip.",
        price: 4800,
        category: "cake",
        image: "/images/oreo_cake.png",
        isBestseller: true
      },
      {
        name: "Strawberry Cloud Cake",
        description: "Light vanilla sponge with fresh strawberries and whipped cream.",
        price: 4000,
        category: "cake",
        image: "/images/strawberry_mousse.png",
        isBestseller: true
      },
      {
        name: "Classic Chocolate Chip Cookies",
        description: "Box of 6 giant, gooey, handmade chocolate chip cookies.",
        price: 1800,
        category: "cookie",
        image: "/images/cookies.jpg",
        isBestseller: true
      },
      {
        name: "Assorted Luxury Cookies",
        description: "A beautiful selection of our finest handmade cookies.",
        price: 3200,
        category: "cookie",
        image: "/images/assorted_cookies.png",
        isBestseller: true
      },
      {
        name: "Pistachio Rose Cake",
        description: "Elegant pistachio sponge with a delicate rose water glaze.",
        price: 5200,
        category: "cake",
        image: "/images/pistachio_cake.png",
        isBestseller: false
      },
      {
        name: "Blueberry Heart Petits Fours",
        description: "Delicate heart-shaped cakes with a blueberry glaze.",
        price: 2800,
        category: "cake",
        image: "/images/blue_strawberry_cake.png",
        isBestseller: false
      },
      {
        name: "Cherry Blossom Slice",
        description: "Sweet cherry and cream layers on a light sponge.",
        price: 800,
        category: "cake",
        image: "/images/cherry_slice.png",
        isBestseller: false
      },
      {
        name: "Raspberry Almond Tart",
        description: "Crispy pastry filled with almond cream and fresh raspberries.",
        price: 3500,
        category: "cake",
        image: "/images/raspberry_tart.png",
        isBestseller: false
      },
      {
        name: "Handcrafted Macarons",
        description: "Box of 12 delicate French macarons in assorted flavors.",
        price: 3000,
        category: "cookie",
        image: "/images/macarons.png",
        isBestseller: true
      }
    ]);
  }

  const existingReviews = await storage.getReviews();
  if (existingReviews.length === 0) {
    await db.insert(reviews).values([
      { name: "Sarah J.", rating: 5, comment: "The best chocolate cake I've ever had! Delivered fresh and on time." },
      { name: "Mike T.", rating: 5, comment: "Ordered custom cupcakes for my wedding. They were stunning and delicious!" },
      { name: "Emily R.", rating: 4, comment: "Cookies are amazing, just wish there were more vegan options." }
    ]);
  }
}
