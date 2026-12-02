
import { connection } from "next/server";
import type { Prisma } from "@prisma/client";

import type { Category } from "@/data/categories";
import type { Collection } from "@/data/collections";
import type { Product } from "@/data/products";
import { db } from "./db";
import { parseColors, parseList, parseSpecs } from "./json-list";

const productInclude = { category: true, type: true } as const;

const collectionInclude = {
  category: true,
  items: { orderBy: { sort: "asc" as const } },
} as const;

type ProductRow = Prisma.ProductGetPayload<{
  include: typeof productInclude;
}>;

type CollectionRow = Prisma.CollectionGetPayload<{
  include: typeof collectionInclude;
}>;

export type ProductPartView =
  | {
      kind: "legacy";
      id: number;
      slug: string;
      title: string;
      price: number;
      oldPrice?: number;
      image: string;
      images: string[];
      imageDescriptions: string[];
      description: string;
      features: string[];
    }
  | {
      kind: "custom";
      id: number;
      title: string;
      price: number;
      oldPrice?: number;
      image: string;
      images: string[];
      imageDescriptions: string[];
      description: string;
      features: string[];
    };

function toProduct(p: ProductRow): Product {
  const images = parseList(p.images);
  const specs = parseSpecs(p.specs);
  const colors = parseColors(p.colors);

  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    price: p.price,
    image: p.image,
    images: images.length
      ? [p.image, ...images.filter((x) => x !== p.image)]
      : undefined,
    category: p.category.slug,
    type: p.type?.slug ?? "",
    description: p.description,
    features: parseList(p.features),
    code: p.code ?? undefined,
    oldPrice: p.oldPrice ?? undefined,
    shortDescription: p.shortDescription || undefined,
    specs: specs.length ? specs : undefined,
    colors: colors.length ? colors : undefined,
    featured: p.featured,
    parentId: p.parentId ?? undefined,
  };
}

function toCollection(c: CollectionRow): Collection {
  const partImages: Record<number, string> = {};

  for (const it of c.items) {
    if (it.image) {
      partImages[it.productId] = it.image;
    }
  }

  return {
    slug: c.slug,
    title: c.title,
    category: c.category.slug,
    image: c.image,
    banner: c.banner ?? undefined,
    description: c.description,
    itemIds: c.items.map((i) => i.productId),
    partImages: Object.keys(partImages).length
      ? partImages
      : undefined,
  };
}

function parseImageDescriptions(value: string | null): string[] {
  try {
    const parsed: unknown = JSON.parse(value || "[]");

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map((item) =>
      typeof item === "string" ? item : ""
    );
  } catch {
    return [];
  }
}

// دسته‌بندی‌ها
export async function getCategories(): Promise<Category[]> {
  await connection();

  const rows = await db.category.findMany({
    orderBy: [{ sort: "asc" }, { id: "asc" }],
    include: {
      types: { orderBy: { id: "asc" } },
    },
  });

  return rows.map((c) => ({
    title: c.title,
    slug: c.slug,
    description: c.description,
    image: c.image,
    items: c.types.map((t) => ({
      title: t.title,
      slug: t.slug,
    })),
  }));
}

// محصولات اصلی
export async function getProducts(): Promise<Product[]> {
  await connection();

  const rows = await db.product.findMany({
    where: {
      active: true,
      parentId: null,
    },
    include: productInclude,
    orderBy: [{ sort: "asc" }, { id: "asc" }],
  });

  return rows.map(toProduct);
}

// اجزای هر محصول اصلی؛ شامل اجزای قدیمی و اجزای دستی
export async function getProductParts(
  parentId: number
): Promise<ProductPartView[]> {
  await connection();

  const [legacyLinks, customParts] = await Promise.all([
    db.productPart.findMany({
      where: { parentId },
      orderBy: [{ sort: "asc" }, { id: "asc" }],
    }),

    db.customProductPart.findMany({
      where: { parentId },
      orderBy: [{ sort: "asc" }, { id: "asc" }],
    }),
  ]);

  let legacyParts: ProductPartView[] = [];

  if (legacyLinks.length) {
    const rows = await db.product.findMany({
      where: {
        id: {
          in: legacyLinks.map((link) => link.partId),
        },
        active: true,
      },
      include: productInclude,
    });

    const byId = new Map(rows.map((row) => [row.id, row]));

    legacyParts = legacyLinks.flatMap((link) => {
      const product = byId.get(link.partId);

      if (!product) {
        return [];
      }

      const ownImages = parseList(link.images);

      const images = ownImages.length
        ? ownImages
        : link.image
          ? [link.image]
          : [product.image];

      return [
        {
          kind: "legacy" as const,
          id: product.id,
          slug: product.slug,
          title: product.title,
          price: product.price,
          oldPrice: product.oldPrice ?? undefined,
          image: images[0] ?? product.image,
          images,
          imageDescriptions: parseImageDescriptions(
            link.imageDescriptions
          ),
          description: product.description,
          features: parseList(product.features),
        },
      ];
    });
  }

  const manualParts: ProductPartView[] = customParts.map((part) => {
    const images = parseList(part.images);

    return {
      kind: "custom",
      id: part.id,
      title: part.title,
      price: part.price,
      oldPrice: part.oldPrice ?? undefined,
      image: images[0] ?? "",
      images,
      imageDescriptions: parseImageDescriptions(
        part.imageDescriptions
      ),
      description: "",
      features: [],
    };
  });

  return [...legacyParts, ...manualParts];
}

// محصولات ویژه
export async function getFeaturedProducts(
  limit = 8
): Promise<Product[]> {
  await connection();

  const rows = await db.product.findMany({
    where: {
      active: true,
      featured: true,
      parentId: null,
    },
    include: productInclude,
    orderBy: { id: "desc" },
    take: limit,
  });

  return rows.map(toProduct);
}

// دریافت محصول با اسلاگ
export async function getProductBySlug(
  slug: string
): Promise<Product | null> {
  await connection();

  const row = await db.product.findFirst({
    where: {
      slug,
      active: true,
    },
    include: productInclude,
  });

  return row ? toProduct(row) : null;
}

// مجموعه‌ها
export async function getCollections(): Promise<Collection[]> {
  await connection();

  const rows = await db.collection.findMany({
    where: { active: true },
    include: collectionInclude,
    orderBy: [{ sort: "asc" }, { id: "asc" }],
  });

  return rows.map(toCollection);
}

// دریافت مجموعه با اسلاگ
export async function getCollectionBySlug(
  slug: string
): Promise<Collection | null> {
  await connection();

  const row = await db.collection.findFirst({
    where: {
      slug,
      active: true,
    },
    include: collectionInclude,
  });

  return row ? toCollection(row) : null;
}

// اطلاعات نمونه‌کارها
export type PortfolioItem = {
  id: number;
  title: string;
  description: string;
  image: string;
  images: string[];
  location: string;
  year: string;
};

// دریافت نمونه‌کارها
export async function getPortfolioItems(
  limit?: number
): Promise<PortfolioItem[]> {
  await connection();

  const rows = await db.portfolio.findMany({
    where: { active: true },
    orderBy: [{ sort: "asc" }, { id: "desc" }],
    take: limit,
  });

  return rows.map((r) => ({
    ...r,
    images: parseList(r.images),
  }));
}

// دریافت یک نمونه‌کار
export async function getPortfolioItem(
  id: number
): Promise<PortfolioItem | null> {
  await connection();

  const r = await db.portfolio.findFirst({
    where: {
      id,
      active: true,
    },
  });

  return r
    ? {
        ...r,
        images: parseList(r.images),
      }
    : null;
}
