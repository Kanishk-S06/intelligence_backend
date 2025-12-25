import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
  createProduct,
  getProducts,
  updateProductStock,
} from "../controllers/product.controller.js";

const router = express.Router();

router.use(authMiddleware); // protect all routes

router.post("/", createProduct);
router.get("/", getProducts);
router.put("/:id", updateProductStock);

export default router;
