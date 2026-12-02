
// import Image from "next/image";
// import Link from "next/link";

// import FavoriteButton from "@/components/favorites/FavoriteButton";
// import AddToCart from "@/components/shop/AddToCart";
// import type { ProductPartView } from "@/lib/catalog";
// import { formatPrice, toFa } from "@/lib/format";

// export default function PartsSection({
//   parts,
// }: {
//   parts: ProductPartView[];
// }) {
//   if (!parts.length) return null;

//   return (
//     <section id="parts" className="mt-16 scroll-mt-32">
//       <h2 className="text-2xl font-bold text-stone-950">
//         اجزای این طرح
//       </h2>

//       <p className="mt-2 max-w-2xl text-sm leading-7 text-stone-500">
//         تصاویر اجزای تشکیل‌دهندهٔ طرح را ببینید و در ادامه مشخصات و قیمت هر جزء را جداگانه بررسی کنید.
//       </p>

//       {/* تصاویر اجزا */}
//       <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
//         {parts.map((part) => (
//           <div
//             key={`${part.kind}-${part.id}`}
//             className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
//           >
//             <div className="grid grid-cols-2 gap-1 bg-stone-100">
//               {(part.images.length ? part.images : [part.image])
//                 .filter(Boolean)
//                 .map((src, index) => (
//                   <div
//                     key={`${src}-${index}`}
//                     className="relative aspect-[4/3] bg-white"
//                   >
//                     <Image
//                       src={src}
//                       alt={`${part.title} - عکس ${index + 1}`}
//                       fill
//                       sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
//                       className="object-contain"
//                     />
//                   </div>
//                 ))}
//             </div>

//             <div className="p-4">
//               <h3 className="font-semibold text-stone-900">
//                 {part.title}
//               </h3>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* اطلاعات و قیمت مستقل اجزا */}
//       <div className="mt-10 space-y-5">
//         {parts.map((part) => {
//           const discount =
//             part.oldPrice && part.oldPrice > part.price
//               ? Math.round(
//                   (1 - part.price / part.oldPrice) * 100
//                 )
//               : 0;

//           const href =
//             part.kind === "legacy"
//               ? `/products/${part.slug}`
//               : undefined;

//           return (
//             <article
//               key={`${part.kind}-${part.id}`}
//               className="flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-5 md:flex-row md:items-center md:p-6"
//             >
//               <div className="min-w-0 flex-1">
//                 <h3 className="text-lg font-bold text-stone-950">
//                   {href ? (
//                     <Link
//                       href={href}
//                       className="transition hover:text-amber-700"
//                     >
//                       {part.title}
//                     </Link>
//                   ) : (
//                     part.title
//                   )}
//                 </h3>

//                 {part.description && (
//                   <p className="mt-3 leading-8 text-stone-600">
//                     {part.description}
//                   </p>
//                 )}

//                 {part.features.length > 0 && (
//                   <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-stone-600">
//                     {part.features.map((feature) => (
//                       <li
//                         key={feature}
//                         className="flex items-center gap-2"
//                       >
//                         <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
//                         {feature}
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>

//               <div className="flex flex-col gap-3 border-t border-stone-100 pt-4 md:min-w-56 md:border-r md:border-t-0 md:pr-6 md:pt-0">
//                 <div>
//                   <p className="text-xs text-stone-500">
//                     قیمت این جزء
//                   </p>

//                   <div className="mt-1 flex flex-wrap items-center gap-2">
//                     <p className="text-xl font-bold text-amber-700">
//                       {formatPrice(part.price)}
//                     </p>

//                     {discount > 0 && part.oldPrice && (
//                       <>
//                         <span className="text-sm text-stone-400 line-through">
//                           {formatPrice(part.oldPrice)}
//                         </span>
//                         <span className="rounded-full bg-red-50 px-2 py-1 text-xs font-bold text-red-700">
//                           {toFa(discount)}٪ تخفیف
//                         </span>
//                       </>
//                     )}
//                   </div>
//                 </div>

//                 {part.kind === "legacy" && (
//                   <>
//                     <div className="flex items-center gap-3">
//                       <FavoriteButton
//                         productId={part.id}
//                         title={part.title}
//                       />

//                       <Link
//                         href={href!}
//                         className="text-sm font-semibold text-stone-700 underline underline-offset-4 hover:text-amber-700"
//                       >
//                         مشاهده جزئیات
//                       </Link>
//                     </div>

//                     <AddToCart
//                       item={{
//                         id: part.id,
//                         slug: part.slug,
//                         title: part.title,
//                         price: part.price,
//                         image: part.image,
//                       }}
//                     />
//                   </>
//                 )}
//               </div>
//             </article>
//           );
//         })}
//       </div>
//     </section>
//   );
// }



// // "use client";

// // import { useState } from "react";
// // import Image from "next/image";
// // import FavoriteButton from "@/components/favorites/FavoriteButton";
// // import AddToCart from "@/components/shop/AddToCart";
// // import type { ProductPartView } from "@/lib/catalog";
// // import { formatPrice, toFa } from "@/lib/format";

// // export default function PartsSection({
// //   parts,
// // }: {
// //   parts: ProductPartView[];
// //   parentSlug: string;
// // }) {
// //   const [selectedPart, setSelectedPart] =
// //     useState<ProductPartView | null>(null);

// //   if (!parts.length) return null;

// //   const discount = (price: number, oldPrice?: number) =>
// //     oldPrice && oldPrice > price
// //       ? Math.round((1 - price / oldPrice) * 100)
// //       : 0;

// //   return (
// //     <section id="parts" className="mt-16 scroll-mt-32">
// //       <div className="mb-8">
// //         <h2 className="text-2xl font-bold text-stone-950">
// //           اجزای این طرح
// //         </h2>
// //         <p className="mt-2 max-w-2xl text-sm leading-7 text-stone-500">
// //           اجزای تشکیل‌دهنده طرح را ببینید و مشخصات و قیمت هر جزء را جداگانه بررسی کنید.
// //         </p>
// //       </div>

// //       <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
// //         {parts.map((part) => {
// //           const images = (
// //             part.images.length ? part.images : [part.image]
// //           ).filter(Boolean);

// //           const percent = discount(part.price, part.oldPrice);

// //           return (
// //             <article
// //               key={`${part.kind}-${part.id}`}
// //               className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
// //             >
// //               <div className="relative bg-stone-100">
// //                 <div className="relative aspect-[4/3] bg-white">
// //                   {images.length > 0 ? (
// //                     <Image
// //                       src={images[0]}
// //                       alt={part.title}
// //                       fill
// //                       sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
// //                       className="object-contain p-3 transition duration-500 group-hover:scale-105"
// //                     />
// //                   ) : (
// //                     <div className="flex h-full items-center justify-center text-sm text-stone-400">
// //                       تصویر محصول موجود نیست
// //                     </div>
// //                   )}
// //                 </div>

// //                 {percent > 0 && (
// //                   <span className="absolute right-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
// //                     {toFa(percent)}٪ تخفیف
// //                   </span>
// //                 )}
// //               </div>

// //               <div className="flex flex-1 flex-col p-5">
// //                 <h3 className="text-lg font-bold text-stone-950">
// //                   {part.title}
// //                 </h3>

// //                 {part.description && (
// //                   <p className="mt-3 min-h-16 text-sm leading-7 text-stone-600">
// //                     {part.description}
// //                   </p>
// //                 )}

// //                 {part.features.length > 0 && (
// //                   <ul className="mt-3 space-y-2 text-sm text-stone-600">
// //                     {part.features.map((feature) => (
// //                       <li key={feature} className="flex items-center gap-2">
// //                         <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
// //                         {feature}
// //                       </li>
// //                     ))}
// //                   </ul>
// //                 )}

// //                 <div className="mt-auto border-t border-stone-100 pt-4">
// //                   <p className="text-xs text-stone-500">قیمت این جزء</p>
// //                   <div className="mt-2 flex flex-wrap items-center gap-2">
// //                     <span className="text-xl font-bold text-amber-700">
// //                       {formatPrice(part.price)}
// //                     </span>
// //                     {percent > 0 && part.oldPrice && (
// //                       <span className="text-sm text-stone-400 line-through">
// //                         {formatPrice(part.oldPrice)}
// //                       </span>
// //                     )}
// //                   </div>
// //                 </div>

// //                 <div className="mt-5 space-y-3">
// //                   {part.kind === "legacy" && (
// //                     <div className="flex items-center gap-3">
// //                       <FavoriteButton
// //                         productId={part.id}
// //                         title={part.title}
// //                       />
// //                     </div>
// //                   )}

// //                   <button
// //                     type="button"
// //                     onClick={() => setSelectedPart(part)}
// //                     className="flex w-full items-center justify-center rounded-xl bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-700"
// //                   >
// //                     مشاهده جزئیات
// //                   </button>

// //                   {part.kind === "legacy" && (
// //                     <AddToCart
// //                       item={{
// //                         id: part.id,
// //                         slug: part.slug,
// //                         title: part.title,
// //                         price: part.price,
// //                         image: part.image,
// //                       }}
// //                     />
// //                   )}
// //                 </div>
// //               </div>
// //             </article>
// //           );
// //         })}
// //       </div>

// //       {selectedPart && (
// //         <div
// //           className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
// //           onClick={() => setSelectedPart(null)}
// //         >
// //           <div
// //             role="dialog"
// //             aria-modal="true"
// //             aria-labelledby="part-modal-title"
// //             className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-7"
// //             onClick={(event) => event.stopPropagation()}
// //           >
// //             <button
// //               type="button"
// //               onClick={() => setSelectedPart(null)}
// //               aria-label="بستن پنجره"
// //               className="absolute left-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 text-xl text-stone-700 transition hover:bg-stone-200"
// //             >
// //               ×
// //             </button>

// //             <div className="grid gap-6 sm:grid-cols-2">
// //               <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-100">
// //                 <Image
// //                   src={
// //                     selectedPart.images.filter(Boolean)[0] ||
// //                     selectedPart.image
// //                   }
// //                   alt={selectedPart.title}
// //                   fill
// //                   sizes="(min-width: 640px) 50vw, 100vw"
// //                   className="object-contain p-3"
// //                 />
// //               </div>

// //               <div className="flex flex-col">
// //                 <h2
// //                   id="part-modal-title"
// //                   className="mt-8 text-xl font-bold text-stone-950"
// //                 >
// //                   {selectedPart.title}
// //                 </h2>

// //                 {selectedPart.description && (
// //                   <p className="mt-4 text-sm leading-8 text-stone-600">
// //                     {selectedPart.description}
// //                   </p>
// //                 )}

// //                 {selectedPart.features.length > 0 && (
// //                   <div className="mt-4">
// //                     <h3 className="font-semibold text-stone-800">
// //                       ویژگی‌های این جزء
// //                     </h3>
// //                     <ul className="mt-3 space-y-2 text-sm text-stone-600">
// //                       {selectedPart.features.map((feature) => (
// //                         <li key={feature}>• {feature}</li>
// //                       ))}
// //                     </ul>
// //                   </div>
// //                 )}

// //                 <div className="mt-auto border-t border-stone-100 pt-5">
// //                   <p className="text-sm text-stone-500">
// //                     قیمت این جزء
// //                   </p>
// //                   <p className="mt-2 text-2xl font-bold text-amber-700">
// //                     {formatPrice(selectedPart.price)}
// //                   </p>

// //                   {selectedPart.oldPrice &&
// //                     selectedPart.oldPrice > selectedPart.price && (
// //                       <p className="mt-1 text-sm text-stone-400 line-through">
// //                         {formatPrice(selectedPart.oldPrice)}
// //                       </p>
// //                     )}
// //                 </div>
// //               </div>
// //             </div>

// //             {selectedPart.kind === "legacy" && (
// //               <div className="mt-6 border-t border-stone-100 pt-5">
// //                 <AddToCart
// //                   item={{
// //                     id: selectedPart.id,
// //                     slug: selectedPart.slug,
// //                     title: selectedPart.title,
// //                     price: selectedPart.price,
// //                     image: selectedPart.image,
// //                   }}
// //                 />
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       )}
// //     </section>
// //   );
// // }



import Image from "next/image";
import Link from "next/link";

import FavoriteButton from "@/components/favorites/FavoriteButton";
import AddToCart from "@/components/shop/AddToCart";
import type { ProductPartView } from "@/lib/catalog";
import { formatPrice, toFa } from "@/lib/format";

export default function PartsSection({
  parts,
}: {
  parts: ProductPartView[];
}) {
  if (!parts.length) return null;

  return (
    <section id="parts" className="mt-16 scroll-mt-32">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-stone-950">
          اجزای این طرح
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-7 text-stone-500">
          تصاویر اجزای تشکیل‌دهندهٔ طرح را ببینید و مشخصات و قیمت هر جزء را جداگانه بررسی کنید.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {parts.map((part) => {
          const images = (
            part.images.length ? part.images : [part.image]
          ).filter(Boolean);

          const discount =
            part.oldPrice && part.oldPrice > part.price
              ? Math.round((1 - part.price / part.oldPrice) * 100)
              : 0;

          const href =
            part.kind === "legacy"
              ? `/products/${part.slug}`
              : undefined;

          return (
            <article
              key={`${part.kind}-${part.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative bg-stone-100">
                <div className="relative aspect-[4/3] bg-white">
                  {images.length > 0 ? (
                    <Image
                      src={images[0]}
                      alt={part.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-contain p-3 transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-stone-400">
                      تصویر محصول موجود نیست
                    </div>
                  )}
                </div>

                {discount > 0 && (
                  <span className="absolute right-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
                    {toFa(discount)}٪ تخفیف
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-stone-950">
                  {href ? (
                    <Link href={href} className="transition hover:text-amber-700">
                      {part.title}
                    </Link>
                  ) : (
                    part.title
                  )}
                </h3>

                {part.description && (
                  <p className="mt-3 min-h-16 text-sm leading-7 text-stone-600">
                    {part.description}
                  </p>
                )}

                {part.features.length > 0 && (
                  <ul className="mt-3 space-y-2 text-sm text-stone-600">
                    {part.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto border-t border-stone-100 pt-4">
                  <p className="text-xs text-stone-500">
                    قیمت این جزء
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="text-xl font-bold text-amber-700">
                      {formatPrice(part.price)}
                    </span>

                    {discount > 0 && part.oldPrice && (
                      <span className="text-sm text-stone-400 line-through">
                        {formatPrice(part.oldPrice)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {part.kind === "legacy" && (
                    <div className="flex items-center justify-between">
                      <FavoriteButton
                        productId={part.id}
                        title={part.title}
                      />
                    </div>
                  )}

                  {href ? (
                    <Link
                      href={href}
                      className="flex w-full items-center justify-center rounded-xl bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-700"
                    >
                      مشاهده جزئیات
                    </Link>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="w-full cursor-not-allowed rounded-xl bg-stone-200 px-5 py-3 text-sm font-semibold text-stone-500"
                    >
                      صفحه جزئیات در دسترس نیست
                    </button>
                  )}

                  {part.kind === "legacy" && (
                    <AddToCart
                      item={{
                        id: part.id,
                        slug: part.slug,
                        title: part.title,
                        price: part.price,
                        image: part.image,
                      }}
                    />
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
