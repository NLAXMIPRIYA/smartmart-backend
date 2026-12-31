
import { Router } from "express";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from "../controllers/productController";

import {
  authenticateToken,
  authorizeStoreOwner
} from "../middleware/authMiddleware";

const router = Router();

// Public: View products
router.get("/:storeId/products", getProducts);

// Store owner only: Create product
router.post(
  "/:storeId/products",
  authenticateToken,
  authorizeStoreOwner,
  createProduct
);

// Store owner only: Update product
router.patch(
  "/:storeId/products/:productId",
  authenticateToken,
  authorizeStoreOwner,
  updateProduct
);

// Store owner only: Deactivate product
router.delete(
  "/:storeId/products/:productId",
  authenticateToken,
  authorizeStoreOwner,
  deleteProduct
);

export default router;
