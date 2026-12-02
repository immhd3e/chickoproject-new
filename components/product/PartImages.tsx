
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";

export default function PartImages({
  images,
  imageDescriptions = [],
  title,
  href,
  children,
}: {
  images: string[];
  imageDescriptions?: string[];
  title: string;
  href: string;
  children?: ReactNode;
}) {
  const [i, setI] = useState(0);
  const currentDescription = imageDescriptions[i]?.trim();

  return (
    <div className="bg-stone-100 md:w-80 md:shrink-0 lg:w-96">
      <div className="relative aspect-[4/3] md:aspect-auto md:h-[240px]">
        <Link href={href} className="absolute inset-0" aria-label={title}>
          <Image
            src={images[i] ?? images[0]}
            alt={title}
            fill
            sizes="(min-width: 1024px) 384px, (min-width: 768px) 320px, 100vw"
            className="object-contain"
          />
        </Link>
        {children}
      </div>

      {currentDescription && (
        <p className="bg-white px-4 py-3 text-sm leading-7 text-stone-600">
          {currentDescription}
        </p>
      )}

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2 p-2">
          {images.map((src, k) => (
            <button
              key={`${src}-${k}`}
              type="button"
              onClick={() => setI(k)}
              aria-label={`عکس ${k + 1}`}
              aria-pressed={i === k}
              className={`relative aspect-[4/3] overflow-hidden rounded-lg border-2 bg-white transition ${
                k === i ? "border-amber-600" : "border-transparent hover:border-stone-300"
              }`}
            >
              <Image src={src} alt="" fill sizes="96px" className="object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
