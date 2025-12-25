import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import { createSale } from "../controllers/sales.controller.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", createSale);

export default router;
