import prisma from "../prisma/client.js";
import csv from "csv-parser";
import fs from "fs";

export const importProducts = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "CSV file required" });
  }

  const products = [];

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (row) => {
      products.push({
        sku: row.sku,
        name: row.name,
        category: row.category,
        currentStock: Number(row.currentStock),
        reorderPoint: Number(row.reorderPoint),
        leadTimeDays: Number(row.leadTimeDays),
        userId: req.userId,
      });
    })
    .on("end", async () => {
      try {
        await prisma.product.createMany({
          data: products,
          skipDuplicates: true,
        });

        fs.unlinkSync(req.file.path); // cleanup
        res.json({ message: "Products imported successfully" });
      } catch (err) {
        res.status(500).json({ message: "Failed to import CSV" });
      }
    });
};
