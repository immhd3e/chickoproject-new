import { notFound } from "next/navigation";

import ProductForm from "@/components/admin/ProductForm";
import { getCategoryOptions } from "@/lib/admin-data";
import { db } from "@/lib/db";

export const instant = false;

type Props = { searchParams: Promise<{ parent?: string }> };

export default async function NewProductPage({ searchParams }: Props) {
  const { parent: parentParam } = await searchParams;
  const categories = await getCategoryOptions();

  let parent: { id: number; title: string; categoryId: number; typeId: number | null } | null = null;
  if (parentParam) {
    const row = await db.product.findUnique({ where: { id: Number(parentParam) || 0 } });
    if (!row || row.parentId) notFound();
    parent = { id: row.id, title: row.title, categoryId: row.categoryId, typeId: row.typeId };
  }

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold text-stone-900">
        {parent ? `افزودن زیرمجموعه برای «${parent.title}»` : "افزودن سرویس / محصول اصلی"}
      </h1>
      <ProductForm product={null} categories={categories} parent={parent} />
    </>
  );
}