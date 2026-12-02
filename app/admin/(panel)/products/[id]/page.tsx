
import { notFound } from "next/navigation";

import ProductForm from "@/components/admin/ProductForm";
import { getCategoryOptions } from "@/lib/admin-data";
import { db } from "@/lib/db";
import { parseColors, parseList, parseSpecs } from "@/lib/json-list";

export const instant = false;

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;
  const productId = Number(id);

  if (!Number.isInteger(productId) || productId <= 0) {
    notFound();
  }

  const [product, categories] = await Promise.all([
    db.product.findUnique({
      where: { id: productId },
      include: {
        customParts: {
          orderBy: [{ sort: "asc" }, { id: "asc" }],
        },
      },
    }),
    getCategoryOptions(),
  ]);

  if (!product) {
    notFound();
  }

  const photos = [
    product.image,
    ...parseList(product.images).filter((image) => image !== product.image),
  ];

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold text-stone-900">
        ویرایش محصول
      </h1>

      <ProductForm
        categories={categories}
        product={{
          id: product.id,
          title: product.title,
          code: product.code ?? "",
          price: product.price,
          oldPrice: product.oldPrice,
          categoryId: product.categoryId,
          typeId: product.typeId,
          shortDescription: product.shortDescription,
          description: product.description,
          features: parseList(product.features),
          specs: parseSpecs(product.specs),
          colors: parseColors(product.colors),
          photos,
          parts: product.customParts.map((part) => ({
            id: part.id,
            title: part.title,
            price: part.price,
            oldPrice: part.oldPrice,
            sort: part.sort,
            images: parseList(part.images),
            imageDescriptions: parseList(part.imageDescriptions),
          })),
          active: product.active,
          featured: product.featured,
        }}
      />
    </>
  );
}
