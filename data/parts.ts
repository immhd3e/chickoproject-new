// اجزای هر محصول (فعلاً دستی؛ بعداً از پنل مدیریت پر می‌شود).
//
// کلید:  آدرس محصول اصلی، یعنی قسمت آخر آدرس صفحه  (مثلاً /products/baby-set-full  ←  "baby-set-full")
// مقدار: آدرس محصول‌هایی که جزئی از این طرح هستند
//
// اگر محصولی با آن آدرس در سایت نباشد (حذف یا مخفی شده)، همان جزء نشان داده نمی‌شود.
export const PRODUCT_PARTS: Record<string, string[]> = {
  "baby-set-full": ["kids-bed", "dresser"],
  "sliding-wardrobe-3door": ["shoe-cabinet"],
  "modern-bed": ["dresser"],
  "built-in-wardrobe-2door": ["full-length-mirror", "wall-coat-rack"],
  "bedroom-wardrobe": ["full-length-mirror", "wall-coat-rack"],
};