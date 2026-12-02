import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

async function main() {
  const kids = await db.product.findMany({ where: { parentId: { not: null } }, orderBy: [{ sort: "asc" }, { id: "asc" }] });
  let n = 0;
  for (const [i, k] of kids.entries()) {
    await db.productPart.upsert({
      where: { parentId_partId: { parentId: k.parentId!, partId: k.id } },
      update: {},
      create: { parentId: k.parentId!, partId: k.id, sort: i },
    });
    n++;
  }
  console.log(n + " ردیف منتقل شد");
}
main().finally(() => db.$disconnect());
