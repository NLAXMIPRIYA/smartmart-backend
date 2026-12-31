
import { Router } from "express";
import { getStore, getStoreLayout } from "../controllers/storeController";

const router = Router();

router.get("/:storeId", getStore);
router.get("/:storeId/layout", getStoreLayout);

export default router;
