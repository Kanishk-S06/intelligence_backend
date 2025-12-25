import express from "express";
import multer from "multer";
import authMiddleware from "../middleware/auth.middleware.js";
import { importProducts } from "../controllers/import.controller.js";

const upload = multer({ dest: "uploads/" });
const router = express.Router();

router.use(authMiddleware);

router.post(
  "/products",
  upload.single("file"),
  importProducts
);

export default router;
