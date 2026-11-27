import Image from "next/image";
import Link from "next/link";

import FavoriteButton from "@/components/favorites/FavoriteButton";
import AddToCart from "@/components/shop/AddToCart";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";

// همان طرح تکه‌تکه: هر جزء جدا، با عکس، توضیحات و قیمت خودش
export default function PartsSection({ parts }: { parts: Product[] }) {
  if (!parts.length) return null;

  return (
    <section id="parts" className="mt-16 scroll-mt-32">
      <h2 className="text-2xl font-bold text-stone-950">اجزای این طرح</h2>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-stone-500">
        اگر کل طرح را نمی‌خواهید، هر جزء را جداگانه ببینید و فقط همان را سفارش دهید.
      </p>

      <div className="mt-8 space-y-5">
        {parts.map((p) => {
          const href = `/products/${p.slug}`;

          return (
            <article
              key={p.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white md:flex-row"
            >
              <div className="relative aspect-[4/3] bg-stone-100 md:aspect-auto md:min-h-[240px] md:w-80 md:shrink-0 lg:w-96">
                <Link href={href} className="absolute inset-0" aria-label={p.title}>
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width: 1024px) 384px, (min-width: 768px) 320px, 100vw"
                    className="object-cover"
                  />
                </Link>
                <FavoriteButton productId={p.id} title={p.title} />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <Link href={href} className="text-lg font-bold text-stone-950 transition hover:text-amber-700">
                  {p.title}
                </Link>

                <p className="mt-3 leading-8 text-stone-600">{p.description}</p>

                {p.features.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-stone-600">
                    {p.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
                  <div>
                    <p className="text-xs text-stone-500">قیمت این جزء</p>
                    <p className="text-xl font-bold text-amber-700">{formatPrice(p.price)}</p>
                  </div>

                  <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
                    <div className="sm:w-48">
                      <AddToCart
                        item={{ id: p.id, slug: p.slug, title: p.title, price: p.price, image: p.image }}
                      />
                    </div>
                    <Link
                      href={href}
                      className="flex h-11 items-center justify-center rounded-xl border border-stone-300 px-5 text-sm font-semibold text-stone-800 transition hover:border-amber-600 hover:text-amber-700"
                    >
                      مشاهدهٔ جزئیات
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}