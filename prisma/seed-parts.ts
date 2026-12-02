import { PrismaClient } from "@prisma/client";

import { PRODUCT_PARTS } from "../data/parts";

const db = new PrismaClient();

async function main() {
  const products = await db.product.findMany({ select: { id: true, slug: true } });
  const bySlug = new Map(products.map((p) => [p.slug, p.id]));
  let count = 0;

  for (const [parent, parts] of Object.entries(PRODUCT_PARTS)) {
    const parentId = bySlug.get(parent);
    if (!parentId) continue;

    for (const [i, s] of parts.entries()) {
      const partId = bySlug.get(s);
      if (!partId) continue;

      await db.productPart.upsert({
        where: { parentId_partId: { parentId, partId } },
        update: { sort: i },
        create: { parentId, partId, sort: i },
      });
      count++;
    }
  }

  console.log(`${count} جزء به دیتابیس منتقل شد.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());