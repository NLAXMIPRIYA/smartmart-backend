
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User";

import connectDatabase from "../config/database";
import Store from "../models/Store";
import Category from "../models/Category";
import Product from "../models/Product";

const storeId = "store-smartmart-central";
const ownerName = process.env.STORE_OWNER_NAME;
const ownerEmail = process.env.STORE_OWNER_EMAIL?.trim().toLowerCase();
const ownerPassword = process.env.STORE_OWNER_PASSWORD;

const storeData = {
  _id: storeId,
  name: "SmartMart Central",
  tagline: "Shop Smarter. Navigate Better.",
  currency: "INR",
  currencyLocale: "en-IN",
  defaultWalkingSpeedMps: 0.9,

  settings: {
    allowCameraVerification: true,
    enableMapView: true,
    showEstimatedTime: true
  },

  layout: {
    widthMeters: 36,
    depthMeters: 28,

    entrance: { x: 10, y: 25 },
    checkoutPoint: { x: 28, y: 25 },

    aisles: [
      {
        id: "aisle-a1",
        code: "A1",
        name: "Dairy & Chilled",
        x: 6, y: 12,
        width: 5, depth: 10,
        accessPoint: { x: 12.5, y: 17 },
        shelfCount: 4
      },
      {
        id: "aisle-a2",
        code: "A2",
        name: "Bakery & Bread",
        x: 15.5, y: 12,
        width: 5, depth: 10,
        accessPoint: { x: 14, y: 17 },
        shelfCount: 3
      },
      {
        id: "aisle-a3",
        code: "A3",
        name: "Eggs & Breakfast",
        x: 25, y: 12,
        width: 5, depth: 10,
        accessPoint: { x: 23.5, y: 17 },
        shelfCount: 4
      },
      {
        id: "aisle-b1",
        code: "B1",
        name: "Grains & Staples",
        x: 8, y: 3.5,
        width: 9, depth: 4,
        accessPoint: { x: 12.5, y: 9 },
        shelfCount: 5
      },
      {
        id: "aisle-b2",
        code: "B2",
        name: "Fresh Produce & Tea",
        x: 20, y: 3.5,
        width: 9, depth: 4,
        accessPoint: { x: 24.5, y: 9 },
        shelfCount: 3
      }
    ]
  }
};

const categories = [
  { _id: "cat-dairy", storeId, name: "Dairy", iconKey: "milk", sortOrder: 1 },
  { _id: "cat-bakery", storeId, name: "Bakery", iconKey: "croissant", sortOrder: 2 },
  { _id: "cat-grains", storeId, name: "Grains", iconKey: "wheat", sortOrder: 3 },
  { _id: "cat-breakfast", storeId, name: "Eggs & More", iconKey: "egg", sortOrder: 4 },
  { _id: "cat-produce", storeId, name: "Produce", iconKey: "apple", sortOrder: 5 },
  { _id: "cat-beverages", storeId, name: "Beverages", iconKey: "cup-soda", sortOrder: 6 }
];

const products = [
  {
    _id: "prod-milk-01", name: "Milk", brand: "Fresh & Pure",
    price: 40, categoryId: "cat-dairy", sku: "SM-DAI-001",
    aisleId: "aisle-a1", shelfNumber: 2, availability: "in_stock"
  },
  {
    _id: "prod-bread-01", name: "Bread", brand: "Golden Oven",
    price: 35, categoryId: "cat-bakery", sku: "SM-BAK-001",
    aisleId: "aisle-a2", shelfNumber: 1, availability: "in_stock"
  },
  {
    _id: "prod-eggs-01", name: "Eggs", brand: "Farm Nest",
    price: 70, categoryId: "cat-breakfast", sku: "SM-BRK-001",
    aisleId: "aisle-a3", shelfNumber: 3, availability: "in_stock"
  },
  {
    _id: "prod-rice-01", name: "Rice", brand: "Valley Harvest",
    price: 80, categoryId: "cat-grains", sku: "SM-GRN-001",
    aisleId: "aisle-b1", shelfNumber: 2, availability: "in_stock"
  },
  {
    _id: "prod-apples-01", name: "Apples", brand: "Orchard Pick",
    price: 120, categoryId: "cat-produce", sku: "SM-PRD-001",
    aisleId: "aisle-b2", shelfNumber: 1, availability: "in_stock"
  },
  {
    _id: "prod-yogurt-01", name: "Yogurt", brand: "Fresh & Pure",
    price: 45, categoryId: "cat-dairy", sku: "SM-DAI-002",
    aisleId: "aisle-a1", shelfNumber: 3, availability: "low_stock"
  },
  {
    _id: "prod-pasta-01", name: "Pasta", brand: "Grain Craft",
    price: 65, categoryId: "cat-grains", sku: "SM-GRN-002",
    aisleId: "aisle-b1", shelfNumber: 4, availability: "in_stock"
  },
  {
    _id: "prod-tea-01", name: "Green Tea", brand: "Leaf & Mist",
    price: 95, categoryId: "cat-beverages", sku: "SM-BEV-001",
    aisleId: "aisle-b2", shelfNumber: 2, availability: "in_stock"
  },
  {
    _id: "prod-bananas-01", name: "Bananas", brand: "Orchard Pick",
    price: 50, categoryId: "cat-produce", sku: "SM-PRD-002",
    aisleId: "aisle-b2", shelfNumber: 1, availability: "low_stock"
  },
  {
    _id: "prod-coffee-01", name: "Coffee", brand: "Roast Craft",
    price: 165, categoryId: "cat-beverages", sku: "SM-BEV-002",
    aisleId: "aisle-b2", shelfNumber: 3, availability: "out_of_stock"
  },
  {
    _id: "prod-oats-01", name: "Rolled Oats", brand: "Grain Craft",
    price: 110, categoryId: "cat-breakfast", sku: "SM-BRK-002",
    aisleId: "aisle-a3", shelfNumber: 2, availability: "in_stock"
  },
  {
    _id: "prod-oil-01", name: "Olive Oil", brand: "Green Grove",
    price: 390, categoryId: "cat-grains", sku: "SM-GRN-003",
    aisleId: "aisle-b1", shelfNumber: 3, availability: "in_stock"
  }
].map(product => ({ ...product, storeId }));

const seedDatabase = async () => {
  try {
    await connectDatabase();

    await Store.findOneAndUpdate(
      { _id: storeId },
      { $set: storeData },
      { upsert: true, returnDocument: "after", runValidators: true }
    );

    for (const category of categories) {
      await Category.findOneAndUpdate(
        { _id: category._id },
        { $set: category },
        { upsert: true, returnDocument: "after", runValidators: true }
      );
    }

    for (const product of products) {
      await Product.findOneAndUpdate(
        { _id: product._id },
        { $set: product },
        { upsert: true, returnDocument: "after", runValidators: true }
      );
    }
        // Create or update trusted store-owner account
    if (!ownerName || !ownerEmail || !ownerPassword) {
      throw new Error("Store owner environment variables are missing");
    }

    if (ownerPassword.length < 8) {
      throw new Error("Store owner password must contain at least 8 characters");
    }

    const hashedOwnerPassword = await bcrypt.hash(ownerPassword, 12);

    await User.findOneAndUpdate(
      { email: ownerEmail },
      {
        $set: {
          name: ownerName,
          email: ownerEmail,
          password: hashedOwnerPassword,
          role: "store_owner",
          storeId
        }
      },
      {
        upsert: true,
        returnDocument: "after",
        runValidators: true
      }
    );

    console.log("Store owner account seeded successfully!");

    console.log("SmartMart Central seeded successfully!");
    console.log("Stores: 1");
    console.log("Categories: 6");
    console.log("Products: 12");

  } catch (error) {
    console.error("Database seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedDatabase();
