
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { isAdmin } from "@/lib/admin-auth";
import { db } from "@/lib/db";
import { normalizeDigits } from "@/lib/format";

export type FormState = { error: string };

const validPath = (s: string) =>
  s.startsWith("/") && !s.startsWith("//");

const tmp = () =>
  `tmp-${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;

const toNumber = (v: FormDataEntryValue | null) => {
  const s = normalizeDigits(String(v ?? "")).replace(/[,،\s]/g, "");
  if (s === "") return null;

  const n = Number(s);
  return Number.isFinite(n) ? Math.round(n) : null;
};

function refresh() {
  revalidatePath("/", "layout");
}

type CustomPartRow = {
  title: string;
  price: number;
  oldPrice: number | null;
  images: string;
  imageDescriptions: string;
  sort: number;
};

function parseCustomParts(
  formData: FormData
): { rows: CustomPartRow[]; error: string | null } {
  if (!formData.has("customParts_present")) {
    return { rows: [], error: null };
  }

  const count = Number(formData.get("customPartCount") ?? 0);

  if (!Number.isInteger(count) || count < 0 || count > 12) {
    return { rows: [], error: "تعداد اجزای طرح معتبر نیست." };
  }

  const rows: CustomPartRow[] = [];

  for (let i = 0; i < count; i++) {
    const title = String(
      formData.getAll("customPartTitle")[i] ?? ""
    ).trim();

    const price = toNumber(
      formData.getAll("customPartPrice")[i] ?? null
    );

    const oldPrice = toNumber(
      formData.getAll("customPartOldPrice")[i] ?? null
    );

    const rawImages = formData
      .getAll(`customPartImages_${i}`)
      .map(String);

    const rawDescriptions = formData
      .getAll(`customPartImageDescriptions_${i}`)
      .map(String);

    const pairs = rawImages
      .map((image, index) => ({
        image,
        description: rawDescriptions[index] ?? "",
      }))
      .filter((item) => validPath(item.image))
      .slice(0, 8);

    const images = pairs.map((item) => item.image);
    const imageDescriptions = pairs.map((item) =>
      item.description.trim().slice(0, 200)
    );

    if (title.length < 2 || title.length > 100) {
      return {
        rows: [],
        error: `نام جزء شماره ${i + 1} معتبر نیست.`,
      };
    }

    if (price === null || !Number.isInteger(price) || price <= 0) {
      return {
        rows: [],
        error: `قیمت جزء «${title}» معتبر نیست.`,
      };
    }

    if (
      oldPrice !== null &&
      (!Number.isInteger(oldPrice) || oldPrice <= price)
    ) {
      return {
        rows: [],
        error: `قیمت قبل از تخفیف جزء «${title}» باید بیشتر از قیمت فعلی باشد.`,
      };
    }

    if (images.length === 0) {
      return {
        rows: [],
        error: `برای جزء «${title}» حداقل یک عکس انتخاب کنید.`,
      };
    }

    rows.push({
      title,
      price,
      oldPrice,
      images: JSON.stringify(images),
      imageDescriptions: JSON.stringify(imageDescriptions),
      sort: i,
    });
  }

  return { rows, error: null };
}

async function syncCustomParts(
  parentId: number,
  rows: CustomPartRow[]
) {
  await db.$transaction(async (tx) => {
    await tx.customProductPart.deleteMany({
      where: { parentId },
    });

    if (rows.length > 0) {
      await tx.customProductPart.createMany({
        data: rows.map((row) => ({
          ...row,
          parentId,
        })),
      });
    }
  });
}

export async function saveProduct(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  if (!(await isAdmin())) {
    return { error: "دسترسی ندارید." };
  }

  const id = Number(formData.get("id")) || 0;
  const parentId = Number(formData.get("parentId")) || null;
  const title = String(formData.get("title") ?? "").trim();
  const code = String(formData.get("code") ?? "").trim().slice(0, 30);
  const price = toNumber(formData.get("price"));
  const oldPrice = toNumber(formData.get("oldPrice"));

  const shortDescription = String(
    formData.get("shortDescription") ?? ""
  )
    .trim()
    .slice(0, 160);

  const description = String(
    formData.get("description") ?? ""
  )
    .trim()
    .slice(0, 3000);

  const features = String(formData.get("features") ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 12);

  const photos = formData
    .getAll("photos")
    .map(String)
    .filter(validPath)
    .slice(0, 12);

  const image = photos[0] ?? "";
  const images = photos;

  const active = formData.get("active") === "on";
  const featured = formData.get("featured") === "on";

  const categoryId = Number(formData.get("categoryId"));

  const rawTypeId = String(formData.get("typeId") ?? "");
  const typeId: number | null = rawTypeId ? Number(rawTypeId) : null;

  const labels = formData
    .getAll("specs_label")
    .map((s) => String(s).trim());

  const values = formData
    .getAll("specs_value")
    .map((s) => String(s).trim());

  const specs = labels
    .map((label, i) => ({
      label: label.slice(0, 40),
      value: (values[i] ?? "").slice(0, 120),
    }))
    .filter((s) => s.label && s.value)
    .slice(0, 20);

  const names = formData
    .getAll("colors_name")
    .map((s) => String(s).trim());

  const hexes = formData.getAll("colors_hex").map(String);

  const colors = names
    .map((name, i) => ({
      name: name.slice(0, 30),
      hex: hexes[i] ?? "",
    }))
    .filter(
      (c) => c.name && /^#[0-9a-fA-F]{6}$/.test(c.hex)
    )
    .slice(0, 12);

  if (title.length < 2) {
    return { error: "نام محصول را وارد کنید." };
  }

  if (price === null || !Number.isInteger(price) || price <= 0) {
    return { error: "قیمت محصول معتبر نیست." };
  }

  if (
    oldPrice !== null &&
    (!Number.isInteger(oldPrice) || oldPrice <= price)
  ) {
    return {
      error: "قیمت قبل از تخفیف باید بیشتر از قیمت فعلی باشد.",
    };
  }

  if (!validPath(image)) {
    return { error: "حداقل یک عکس برای محصول انتخاب کنید." };
  }

  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    return { error: "دسته‌بندی محصول را انتخاب کنید." };
  }

  const category = await db.category.findUnique({
    where: { id: categoryId },
  });

  if (!category) {
    return { error: "دسته‌بندی انتخاب‌شده معتبر نیست." };
  }

  if (typeId !== null) {
    if (!Number.isInteger(typeId) || typeId <= 0) {
      return { error: "مدل انتخاب‌شده معتبر نیست." };
    }

    const type = await db.productType.findFirst({
      where: {
        id: typeId,
        categoryId,
      },
    });

    if (!type) {
      return { error: "مدل انتخاب‌شده معتبر نیست." };
    }
  }

  if (parentId !== null) {
    const parent = await db.product.findUnique({
      where: { id: parentId },
    });

    if (!parent || parent.parentId !== null || parent.id === id) {
      return { error: "سرویس اصلی معتبر نیست." };
    }

    if (parent.categoryId !== categoryId) {
      return {
        error: "دسته‌بندی زیرمجموعه باید با سرویس اصلی یکی باشد.",
      };
    }
  }

  const hasCustomParts = formData.has("customParts_present");
  const parsedParts = parseCustomParts(formData);

  if (parsedParts.error) {
    return { error: parsedParts.error };
  }

  const data = {
    title,
    code: code || null,
    price,
    oldPrice,
    image,
    images: JSON.stringify(images),
    shortDescription,
    description,
    features: JSON.stringify(features),
    specs: JSON.stringify(specs),
    colors: JSON.stringify(colors),
    active,
    featured,
    categoryId,
    typeId,
    parentId,
  };

  let savedProductId = id;

  try {
    if (id) {
      await db.product.update({
        where: { id },
        data,
      });
    } else {
      const product = await db.product.create({
        data: {
          ...data,
          slug: tmp(),
        },
      });

      savedProductId = product.id;

      await db.product.update({
        where: { id: product.id },
        data: { slug: `p-${product.id}` },
      });
    }

    if (hasCustomParts) {
      await syncCustomParts(savedProductId, parsedParts.rows);
    }
  } catch (error) {
    console.error("saveProduct error:", error);
    return {
      error: "ذخیره محصول یا اجزای آن با خطا مواجه شد.",
    };
  }

  refresh();

  redirect(
    parentId
      ? `/admin/products/${parentId}`
      : "/admin/products"
  );
}

export async function deleteProduct(formData: FormData) {
  if (!(await isAdmin())) {
    throw new Error("دسترسی ندارید.");
  }

  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) return;

  await db.product.delete({ where: { id } }).catch(() => {});
  refresh();
}

export async function toggleActive(formData: FormData) {
  if (!(await isAdmin())) {
    throw new Error("دسترسی ندارید.");
  }

  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) return;

  const product = await db.product.findUnique({
    where: { id },
  });

  if (!product) return;

  await db.product.update({
    where: { id },
    data: { active: !product.active },
  });

  refresh();
}

async function syncParts(parentId: number, formData: FormData) {
  const ids = [
    ...new Set(
      formData
        .getAll("parts")
        .map(Number)
        .filter(
          (n) =>
            Number.isInteger(n) &&
            n > 0 &&
            n !== parentId
        )
    ),
  ].slice(0, 12);

  const existingProducts = await db.product.findMany({
    where: { id: { in: ids } },
    select: { id: true },
  });

  const existingLinks = await db.productPart.findMany({
    where: { parentId },
    select: {
      partId: true,
      imageDescriptions: true,
    },
  });

  const ok = new Set(existingProducts.map((e) => e.id));

  const oldDescriptions = new Map(
    existingLinks.map((link) => {
      let descriptions: string[] = [];

      try {
        descriptions = JSON.parse(
          link.imageDescriptions || "[]"
        );
      } catch {
        descriptions = [];
      }

      return [link.partId, descriptions] as const;
    })
  );

  const rows = ids
    .filter((id) => ok.has(id))
    .map((partId, index) => {
      const raw = String(
        formData.get(`partSort_${partId}`) ?? ""
      ).trim();

      const sort =
        raw !== "" && Number.isFinite(Number(raw))
          ? Number(raw)
          : index;

      const rawImages = formData
        .getAll(`partImages_${partId}`)
        .map(String);

      const rawDescriptions = formData
        .getAll(`partImageDescriptions_${partId}`)
        .map(String);

      const pairs = rawImages
        .map((image, i) => ({
          image,
          description: rawDescriptions[i] ?? "",
        }))
        .filter((item) => validPath(item.image))
        .slice(0, 4);

      const selectedImages = pairs.map((item) => item.image);

      const imageDescriptions = formData.has(
        `partImageDescriptions_${partId}`
      )
        ? pairs.map((item) => item.description)
        : oldDescriptions.get(partId) ?? [];

      return {
        parentId,
        partId,
        sort,
        image: selectedImages[0] ?? null,
        images: JSON.stringify(selectedImages),
        imageDescriptions: JSON.stringify(imageDescriptions),
      };
    });

  await db.$transaction([
    db.productPart.deleteMany({
      where: { parentId },
    }),
    ...(rows.length
      ? [db.productPart.createMany({ data: rows })]
      : []),
  ]);
}

export async function duplicateProduct(formData: FormData) {
  if (!(await isAdmin())) {
    throw new Error("دسترسی ندارید.");
  }

  const sourceId = Number(formData.get("id"));

  if (!Number.isInteger(sourceId) || sourceId <= 0) return;

  const source = await db.product.findUnique({
    where: { id: sourceId },
  });

  if (!source) return;

  const {
    id: _id,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    slug: _slug,
    ...rest
  } = source;

  const copy = await db.product.create({
    data: {
      ...rest,
      title: `${source.title} (کپی)`,
      active: false,
      featured: false,
      code: null,
      slug: tmp(),
    },
  });

  await db.product.update({
    where: { id: copy.id },
    data: { slug: `p-${copy.id}` },
  });

  refresh();
  redirect(`/admin/products/${copy.id}`);
}
export async function toggleFeatured(formData: FormData) {
  if (!(await isAdmin())) {
    throw new Error("دسترسی ندارید.");
  }

  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) return;

  const product = await db.product.findUnique({
    where: { id },
    select: { id: true, featured: true },
  });

  if (!product) return;

  await db.product.update({
    where: { id },
    data: { featured: !product.featured },
  });

  refresh();
}