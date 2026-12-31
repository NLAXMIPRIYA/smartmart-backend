
import { Request, Response } from "express";
import Category from "../models/Category";

export const getCategories = async (req: Request, res: Response) => {
  try {
    const categories = await Category.find({
      storeId: String(req.params.storeId)
    })
      .sort({ sortOrder: 1 })
      .lean();

    const data = categories.map(category => ({
      id: category._id,
      _id: category._id,
      storeId: category.storeId,
      name: category.name,
      iconKey: category.iconKey,
      sortOrder: category.sortOrder,
      createdAt: category.createdAt,
      updatedAt: category.updatedAt
    }));

    return res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve categories"
    });
  }
};
