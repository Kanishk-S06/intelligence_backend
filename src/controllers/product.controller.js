import prisma from "../prisma/client.js";

/**
 * Create a new product (SKU)
 */
export const createProduct = async (req, res) => {
  try {
    const {
      sku,
      name,
      category,
      currentStock,
      reorderPoint,
      leadTimeDays,
    } = req.body;

    if (!sku || !name) {
      return res.status(400).json({ message: "SKU and name are required" });
    }

    const product = await prisma.product.create({
      data: {
        sku,
        name,
        category,
        currentStock,
        reorderPoint,
        leadTimeDays,
        userId: req.userId,
      },
    });

    res.status(201).json(product);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ message: "SKU already exists" });
    }
    res.status(500).json({ message: "Failed to create product" });
  }
};

/**
 * Get all products for logged-in user
 */
export const getProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: "desc" },
    });

    res.json(products);
  } catch {
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

/**
 * Update inventory stock
 */
export const updateProductStock = async (req, res) => {
  try {
    const { id } = req.params;
    const { currentStock, reorderPoint, leadTimeDays } = req.body;

    const product = await prisma.product.updateMany({
      where: {
        id,
        userId: req.userId,
      },
      data: {
        currentStock,
        reorderPoint,
        leadTimeDays,
      },
    });

    if (product.count === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product updated successfully" });
  } catch {
    res.status(500).json({ message: "Failed to update product" });
  }
};
