import prisma from "../prisma/client.js";

/**
 * Record a sale (manual entry / POS simulation)
 */
export const createSale = async (req, res) => {
  try {
    const { productId, quantity, soldAt } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({ message: "productId and quantity required" });
    }

    // Ensure product belongs to user
    const product = await prisma.product.findFirst({
      where: {
        id: productId,
        userId: req.userId,
      },
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const sale = await prisma.sale.create({
      data: {
        productId,
        quantity,
        soldAt: soldAt ? new Date(soldAt) : undefined,
      },
    });

    res.status(201).json(sale);
  } catch {
    res.status(500).json({ message: "Failed to record sale" });
  }
};
