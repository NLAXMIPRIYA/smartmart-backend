
import { Router } from "express";
import { getCategories } from "../controllers/categoryController";

const router = Router();

router.get("/:storeId/categories", getCategories);

export default router;
