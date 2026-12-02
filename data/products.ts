export type Product = {
  id: number;
  slug: string;
  title: string;
  price: number; // تومان
  image: string;
  images?: string[];
imageDescriptions?: string[];
  category: string; // slug دسته
  type: string; // slug مدل
  description: string;
  features: string[];
  code?: string;
  oldPrice?: number;
  shortDescription?: string;
  specs?: { label: string; value: string }[];
  colors?: { name: string; hex: string }[];
  featured?: boolean;
  parentId?: number; // اگه پر باشه یعنی زیرمجموعه‌ی یک سرویس اصلیه
};

export const products: Product[] = [
  {
    id: 1,
    slug: "built-in-wardrobe-2door",
    title: "کمد دیواری دو درب",
    price: 18500000,
    image: "/images/categories/komod.jpg",
    category: "wardrobe",
    type: "built-in-wardrobe",
    description: "کمد دیواری دو درب با فضای داخلی قابل‌تنظیم برای آویز، کشو و طبقه. ابعاد و رنگ را مطابق دیوار خانهٔ شما می‌سازیم.",
    features: ["ساخت با ابعاد دلخواه", "ریل و لولای بی‌صدا", "رنگ و روکش به انتخاب شما"],
  },
  {
    id: 2,
    slug: "sliding-wardrobe-3door",
    title: "کمد ریلی سه درب",
    price: 22000000,
    image: "/images/categories/servis.jpg",
    category: "wardrobe",
    type: "sliding-wardrobe",
    description: "کمد ریلی سه درب با درهای کشویی که فضای جلوی کمد را اشغال نمی‌کنند؛ مناسب اتاق‌های کوچک.",
    features: ["درهای کشویی صرفه‌جو در فضا", "ریل مقاوم و بی‌صدا", "داخل کمد قابل طراحی"],
  },
  {
    id: 3,
    slug: "bedroom-wardrobe",
    title: "کمد اتاق خواب",
    price: 16800000,
    image: "/images/categories/kol-kid/آرکانا/Artboard 1.jpg",
    category: "wardrobe",
    type: "bedroom-wardrobe",
    description: "کمد اتاق خواب با طراحی مدرن و تقسیم‌بندی داخلی کامل برای لباس، کیف و اکسسوری.",
    features: ["طبقه، آویز و کشو", "امکان آینه‌کاری", "نصب توسط تیم کارخانه"],
  },
  {
    id: 4,
    slug: "baby-set-full",
    title: "سرویس کامل نوزاد",
    price: 24000000,
    image: "/images/categories/kiiid.jpg",
    category: "kids-room",
    type: "baby-set",
    description: "سرویس کامل نوزاد شامل تخت، کمد و دراور با لبه‌های گرد و رنگ‌های ملایم.",
    features: ["لبه‌های گرد", "رنگ‌های ملایم", "هماهنگ با فضای اتاق"],
  },
  {
    id: 5,
    slug: "kids-bed",
    title: "تخت کودک",
    price: 9800000,
    image: "/images/categories/kol-kid/کلاسیک/اسلاید 1.jpg",
    category: "kids-room",
    type: "kids-bed",
    description: "تخت کودک با ساختار محکم و طراحی ساده که با اتاق کودک هماهنگ می‌شود.",
    features: ["بدنهٔ محکم", "ابعاد سفارشی", "رنگ به انتخاب شما"],
  },
  {
    id: 6,
    slug: "modern-bed",
    title: "تخت خواب مدرن",
    price: 32000000,
    image: "/images/categories/kol-kid/رز/اسلاید 1.jpg",
    category: "bedroom-set",
    type: "bed",
    description: "تخت خواب مدرن با سرتختی ساده و بدنهٔ مقاوم؛ قابل ساخت در اندازه‌های مختلف.",
    features: ["اندازه‌های یک‌نفره تا دونفره", "سرتختی طراحی‌شده", "هماهنگ با سرویس خواب"],
  },
  {
    id: 7,
    slug: "dresser",
    title: "دراور",
    price: 7200000,
    image: "/images/categories/kol-kid/رز/اسلاید 2.jpg",
    category: "bedroom-set",
    type: "dresser",
    description: "دراور با کشوهای روان برای نگهداری لباس و وسایل شخصی، هماهنگ با تخت و پاتختی.",
    features: ["کشوهای روان", "جای کافی برای لباس", "هماهنگ با سرویس خواب"],
  },
  {
    id: 8,
    slug: "tv-stand",
    title: "تخت خواب",
    price: 6500000,
    image: "/images/categories/kol-kid/مارتیس/اسلاید 1.jpg",
    category: "desk-bookcase",
    type: "tv-stand",
    description: "تخت خواب  با فضای کافی برای دستگاه‌ها و وسایل، با طراحی ساده و مدرن.",
    features: ["جای دستگاه‌ها و کابل‌ها", "ابعاد سفارشی", "طراحی مدرن"],
  },
  // {
  //   id: 9,
  //   slug: "full-length-mirror",
  //   title: "آینه قدی",
  //   price: 3200000,
  //   image: "/images/categories/wardrobe.jpg",
  //   category: "wardrobe",
  //   type: "built-in-wardrobe",
  //   description: "آینه قدی با قاب MDF که روی کمد یا دیوار نصب می‌شود.",
  //   features: ["قاب MDF مقاوم", "نصب روی کمد یا دیوار", "ابعاد سفارشی"],
  // },
  {
    id: 10,
    slug: "wall-coat-rack",
    title: "تخت خاب",
    price: 2400000,
    image: "/images/categories/kol-kid/آرکانا/Artboard 1.jpg",
    category: "wardrobe",
    type: "built-in-wardrobe",
    description: "تخت خواب  ساده و مقاوم برای و اتاق خواب.",
    features: ["نصب آسان", "مقاوم در برابر وزن", "رنگ به انتخاب شما"],
  },
  {
    id: 11,
    slug: "shoe-cabinet",
    title: "جاکفشی",
    price: 4100000,
    image: "/images/categories/wardrobe.jpg",
    category: "wardrobe",
    type: "sliding-wardrobe",
    description: "جاکفشی با درهای کشویی و طبقه‌های قابل‌تنظیم.",
    features: ["درهای کشویی", "طبقه‌های قابل‌تنظیم", "هماهنگ با کمد ریلی"],
  },
  {
    id: 12,
    slug: "wall-bookcase",
    title: "کتابخانهٔ دیواری",
    price: 8900000,
    image: "/images/categories/kol-kid/مارتیس/اسلاید 2.jpg",
    category: "desk-bookcase",
    type: "bookcase",
    description: "کتابخانهٔ دیواری با طبقه‌های محکم، مناسب کتاب و وسایل دکوری.",
    features: ["طبقه‌های محکم", "طراحی مدرن", "ابعاد سفارشی"],
  },
];