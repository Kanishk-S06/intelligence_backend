import prisma from "../client.js";
import bcrypt from "bcrypt";

async function main() {
  // Create demo user
  const password = await bcrypt.hash("password123", 10);

  const user = await prisma.user.upsert({
    where: { email: "demo@insyd.com" },
    update: {},
    create: {
      email: "demo@insyd.com",
      password,
    },
  });

  // Create demo products
  const products = await prisma.product.createMany({
    data: [
      {
        sku: "TILE-WHT-600",
        name: "White Marble Tile",
        category: "Tiles",
        currentStock: 40,
        reorderPoint: 50,
        leadTimeDays: 10,
        userId: user.id,
      },
      {
        sku: "LAM-OAK-8MM",
        name: "Oak Laminate Flooring",
        category: "Laminate",
        currentStock: 120,
        reorderPoint: 60,
        leadTimeDays: 7,
        userId: user.id,
      },
    ],
    skipDuplicates: true,
  });

  // Fetch products
  const productList = await prisma.product.findMany({
    where: { userId: user.id },
  });

  // Add sales data
  for (const product of productList) {
    await prisma.sale.createMany({
      data: [
        { productId: product.id, quantity: 10, soldAt: new Date("2025-07-01") },
        { productId: product.id, quantity: 8, soldAt: new Date("2025-07-05") },
        { productId: product.id, quantity: 12, soldAt: new Date("2025-07-10") },
      ],
    });
  }

  console.log("✅ Seed data inserted");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
