import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import { getReorders } from "../controllers/reorder.controller.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/recommendations", getReorders);

export default router;
