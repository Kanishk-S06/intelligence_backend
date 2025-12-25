import prisma from "../prisma/client.js";

export const getReorderRecommendations = async (userId) => {
  const products = await prisma.product.findMany({
    where: { userId },
    include: { sales: true },
  });

  const recommendations = products.map((product) => {
    if (product.sales.length === 0) {
      return {
        productId: product.id,
        sku: product.sku,
        name: product.name,
        status: "NO_SALES_DATA",
        recommendedReorderQty: 0,
      };
    }

    const sortedSales = product.sales.sort(
      (a, b) => new Date(a.soldAt) - new Date(b.soldAt)
    );

    const firstSaleDate = new Date(sortedSales[0].soldAt);
    const lastSaleDate = new Date(sortedSales.at(-1).soldAt);

    const days = Math.max(
      Math.ceil((lastSaleDate - firstSaleDate) / (1000 * 60 * 60 * 24)),
      1
    );

    const totalSold = product.sales.reduce(
      (sum, sale) => sum + sale.quantity,
      0
    );

    const avgDailySales = totalSold / days;
    const requiredStock = Math.ceil(avgDailySales * product.leadTimeDays);

    const reorderQty = Math.max(requiredStock - product.currentStock, 0);

    let reason = "Sufficient stock available";

    if (reorderQty > 0) {
      reason = `Avg daily sales (${avgDailySales.toFixed(2)}) × lead time (${
        product.leadTimeDays
      } days) = ${requiredStock} units required`;
    }

    return {
      productId: product.id,
      sku: product.sku,
      name: product.name,
      avgDailySales: Number(avgDailySales.toFixed(2)),
      currentStock: product.currentStock,
      leadTimeDays: product.leadTimeDays,
      recommendedReorderQty: reorderQty,
      status: reorderQty > 0 ? "REORDER_REQUIRED" : "STOCK_OK",
      reason,
    };
  });

  return recommendations;
};
