
import { Request, Response } from "express";
import Product from "../models/Product";
import { randomUUID } from "crypto";
const formatProduct = (product: any) => ({
  ...product,
  id: product._id
});

export const getProducts = async (req: Request, res: Response) => {
  try {
    const storeId = String(req.params.storeId);

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));

    const filter: any = { storeId };

    if (req.query.categoryId) {
      filter.categoryId = String(req.query.categoryId);
    }

    if (req.query.aisleId) {
      filter.aisleId = String(req.query.aisleId);
    }

    if (req.query.availability) {
      filter.availability = String(req.query.availability);
    } else if (req.query.includeInactive !== "true") {
      filter.availability = { $ne: "inactive" };
    }

    if (req.query.search) {
      const search = String(req.query.search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.name = { $regex: search, $options: "i" };
    }

    const [products, total] = await Promise.all([
      Product.find(filter)
        .skip((page - 1) * limit)
        .limit(limit)
        .sort({ name: 1 })
        .lean(),

      Product.countDocuments(filter)
    ]);

    return res.status(200).json({
      data: products.map(formatProduct),
      total,
      page,
      limit
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve products"
    });
  }
};


export const createProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.create({
      ...req.body,
      _id: `prod-${randomUUID()}`,
      storeId: String(req.params.storeId)
    });

    return res.status(201).json({
      success: true,
      data: formatProduct(product.toObject()),
      message: "Product created successfully"
    });

  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to create product"
    });
  }
};


export const updateProduct = async (req: Request, res: Response) => {
  try {
    const allowedFields = [
      "name",
      "brand",
      "description",
      "price",
      "categoryId",
      "imageUrl",
      "barcode",
      "sku",
      "aisleId",
      "shelfNumber",
      "availability"
    ];

    const updates: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const product = await Product.findOneAndUpdate(
      {
        _id: String(req.params.productId),
        storeId: String(req.params.storeId)
      },
      { $set: updates },
      { returnDocument: "after", runValidators: true }
    ).lean();

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: formatProduct(product),
      message: "Product updated successfully"
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update product"
    });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findOneAndUpdate(
      {
        _id: String(req.params.productId),
        storeId: String(req.params.storeId),
        availability: { $ne: "inactive" }
      },
      {
        $set: {
          availability: "inactive"
        }
      },
      {
        returnDocument: "after",
        runValidators: true
      }
    ).lean();

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found or already inactive"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product deactivated successfully",
      data: formatProduct(product)
    });

  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: "Failed to deactivate product"
    });
  }
};
