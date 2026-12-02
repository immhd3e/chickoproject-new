require("dotenv").config({ path: ".env" });
const { PrismaClient } = require("@prisma/client");
const db = new PrismaClient();

async function main() {
  for (const name of [
    "category", "productType", "product",
    "collection", "collectionItem", "slider"
  ]) {
    console.log(name + ":", await db[name].count());
  }
}

main().finally(() => db.$disconnect());
