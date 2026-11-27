import Link from "next/link";
import { notFound } from "next/navigation";

import DeleteButton from "@/components/admin/DeleteButton";
import ProductForm from "@/components/admin/ProductForm";
import { getCategoryOptions } from "@/lib/admin-data";
import { db } from "@/lib/db";
import { formatPrice, toFa } from "@/lib/format";
import { parseColors, parseList, parseSpecs } from "@/lib/json-list";
import { deleteProduct, duplicateProduct } from "../actions";

export const instant = false;

type Props = { params: Promise<{ id: string }> };

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;
  const p = await db.product.findUnique({ where: { id: Number(id) || 0 } });
  if (!p) notFound();

  const categories = await getCategoryOptions();

  // اگر این یک زیرمجموعه است، سرویس اصلی‌اش را بگیر
  const parentRow = p.parentId ? await db.product.findUnique({ where: { id: p.parentId } }) : null;
  const parent = parentRow
    ? { id: parentRow.id, title: parentRow.title, categoryId: parentRow.categoryId, typeId: parentRow.typeId }
    : null;

  // اگر سرویس اصلی است، زیرمجموعه‌هایش را بگیر
  const parts = p.parentId
    ? []
    : await db.product.findMany({ where: { parentId: p.id }, orderBy: [{ sort: "asc" }, { id: "asc" }] });

  // عکس اصلی همیشه اول است و عکس‌های گالری بعد از آن می‌آیند
  const photos = [p.image, ...parseList(p.images).filter((x) => x !== p.image)];

  return (
    <>
      {parent && (
        <Link href={`/admin/products/${parent.id}`} className="mb-3 inline-block text-sm text-stone-500 transition hover:text-amber-700">
          → بازگشت به «{parent.title}»
        </Link>
      )}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-stone-900">
          {parent ? "ویرایش زیرمجموعه" : "ویرایش"}: {p.title}
        </h1>
        <form action={duplicateProduct}>
          <input type="hidden" name="id" value={p.id} />
          <button type="submit" className="text-sm text-stone-600 transition hover:text-amber-700">
            ساخت یک کپی از این محصول
          </button>
        </form>
      </div>

      <ProductForm
        categories={categories}
        parent={parent}
        product={{
          id: p.id,
          title: p.title,
          code: p.code ?? "",
          price: p.price,
          oldPrice: p.oldPrice,
          categoryId: p.categoryId,
          typeId: p.typeId,
          shortDescription: p.shortDescription,
          description: p.description,
          features: parseList(p.features),
          specs: parseSpecs(p.specs),
          colors: parseColors(p.colors),
          photos,
          active: p.active,
          featured: p.featured,
        }}
      />

      {!p.parentId && (
        <section className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-stone-900">زیرمجموعه‌ها</h2>
              <p className="mt-1 text-sm text-stone-500">
                اعضای این سرویس (مثلاً تخت تک، کمد تک)؛ هرکدام قیمت و توضیحات و عکس‌های خودشان را دارند.
              </p>
            </div>
            <Link
              href={`/admin/products/new?parent=${p.id}`}
              className="rounded-xl bg-amber-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-500"
            >
              افزودن زیرمجموعه
            </Link>
          </div>

          {parts.length === 0 ? (
            <p className="mt-6 text-sm text-stone-500">هنوز زیرمجموعه‌ای ثبت نشده.</p>
          ) : (
            <ul className="mt-6 divide-y divide-stone-100 rounded-xl border border-stone-200">
              {parts.map((part) => (
                <li key={part.id} className="flex flex-wrap items-center gap-4 px-4 py-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={part.image} alt="" className="h-12 w-16 rounded-lg border border-stone-200 object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-stone-900">{part.title}</p>
                    <p className="text-xs text-stone-500">
                      {formatPrice(part.price)}
                      {part.oldPrice ? ` (قبل از تخفیف: ${formatPrice(part.oldPrice)})` : ""}
                      {!part.active ? " · مخفی" : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Link href={`/admin/products/${part.id}`} className="rounded-full px-3 py-1.5 text-xs font-medium text-amber-700 transition hover:bg-amber-50">
                      ویرایش
                    </Link>
                    <DeleteButton action={deleteProduct} id={part.id} label={part.title} />
                  </div>
                </li>
              ))}
            </ul>
          )}
          {parts.length > 0 && <p className="mt-3 text-xs text-stone-400">{toFa(parts.length)} زیرمجموعه</p>}
        </section>
      )}
    </>
  );
}