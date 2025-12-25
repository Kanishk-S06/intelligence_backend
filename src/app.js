import express from "express";
import cors from "cors";
import prisma from "./prisma/client.js";
import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import salesRoutes from "./routes/sales.routes.js";
import reorderRoutes from "./routes/reorder.routes.js";
import importRoutes from "./routes/import.routes.js";
const app = express();

app.use(cors());
app.use(express.json());
app.get("/test-db", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/sales", salesRoutes);
app.use("/reorder", reorderRoutes);
app.use("/import", importRoutes);
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

export default app;
