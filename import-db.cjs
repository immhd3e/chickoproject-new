const fs = require("fs");
require("dotenv").config({ path: ".env" });

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const data = JSON.parse(
  fs.readFileSync("sqlite-export.json", "utf8")
);

function convert(rows, fields = [], dates = []) {
  return rows.map((row) => {
    const item = { ...row };

    for (const field of fields) {
      if (item[field] !== null && item[field] !== undefined) {
        item[field] = Boolean(item[field]);
      }
    }

    for (const field of dates) {
      if (item[field] !== null && item[field] !== undefined) {
        item[field] = new Date(Number(item[field]));
      }
    }

    return item;
  });
}

async function main() {
  const models = [
    "category",
    "productType",
    "product",
    "collection",
    "collectionItem",
    "portfolio",
    "order",
    "orderItem",
    "consultation",
    "slider",
    "aboutPage",
    "productPart",
  ];

  const counts = await Promise.all(
    models.map((name) => prisma[name].count())
  );

  console.log("===== POSTGRES CHECK =====");

  models.forEach((name, i) => {
    console.log(`${name}: ${counts[i]} rows`);
  });

  if (counts.some((count) => count > 0)) {
    throw new Error(
      "STOP: PostgreSQL is not empty. No data was imported."
    );
  }

  await prisma.$transaction(async (tx) => {
    const tasks = [
      ["Category", () => tx.category.createMany({
        data: data.Category || [],
      })],

      ["ProductType", () => tx.productType.createMany({
        data: data.ProductType || [],
      })],

      ["Product", () => tx.product.createMany({
        data: convert(
          data.Product || [],
          ["active", "featured"],
          ["createdAt", "updatedAt"]
        ),
      })],

      ["Collection", () => tx.collection.createMany({
        data: convert(data.Collection || [], ["active"]),
      })],

      ["CollectionItem", () => tx.collectionItem.createMany({
        data: data.CollectionItem || [],
      })],

      ["Portfolio", () => tx.portfolio.createMany({
        data: convert(data.Portfolio || [], ["active"], ["createdAt"]),
      })],

      ["Order", () => tx.order.createMany({
        data: convert(data.Order || [], [], ["createdAt"]),
      })],

      ["OrderItem", () => tx.orderItem.createMany({
        data: data.OrderItem || [],
      })],

      ["Consultation", () => tx.consultation.createMany({
        data: convert(data.Consultation || [], [], ["createdAt"]),
      })],

      ["Slider", () => tx.slider.createMany({
        data: convert(
          data.Slider || [],
          ["active"],
          ["createdAt", "updatedAt"]
        ),
      })],

      ["AboutPage", () => tx.aboutPage.createMany({
        data: data.AboutPage || [],
      })],
    ];

    for (const [name, insert] of tasks) {
      const result = await insert();
      console.log(`${name}: ${result.count} imported`);
    }

    const sequenceTables = [
      "Category",
      "ProductType",
      "Product",
      "Collection",
      "CollectionItem",
      "Portfolio",
      "Order",
      "OrderItem",
      "Consultation",
      "Slider",
    ];

    for (const table of sequenceTables) {
      await tx.$queryRawUnsafe(`
        SELECT setval(
          pg_get_serial_sequence('"${table}"', 'id'),
          COALESCE(MAX("id"), 1),
          COUNT(*) > 0
        )
        FROM "${table}"
      `);
    }
  });

  console.log("\nSUCCESS: All data imported.");
}

main()
  .catch((error) => {
    console.error("\nIMPORT FAILED:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
