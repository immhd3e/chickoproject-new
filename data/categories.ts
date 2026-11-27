
export type Category = {
  slug: string;
  title: string;
  description: string;
  image: string;
  items: {
    slug: string;
    title: string;
  }[];
};

export const categories: Category[] = [
  {
    slug: "sleep-service",
    title: "سرویس خواب",
    description: "انواع سرویس خواب کلاسیک، مدرن و سلطنتی",
    image: "/images/sleep/classic.jpg",
    items: [
      { slug: "classic", title: "سرویس خواب کلاسیک" },
      { slug: "modern", title: "سرویس خواب مدرن" },
      { slug: "royal", title: "سرویس خواب سلطنتی" },
    ],
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getSubcategory(categorySlug: string, subSlug: string) {
  return getCategory(categorySlug)?.items.find(
    (item) => item.slug === subSlug
  );
}
