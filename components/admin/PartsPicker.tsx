
"use client";

import { useState } from "react";
import ImageUploader from "./ImageUploader";
import { formatPrice, toFa, normalizeDigits } from "@/lib/format";

export type CustomPartInput = {
  id?: number;
  title: string;
  price: number;
  oldPrice: number | null;
  sort: number;
  images: string[];
  imageDescriptions: string[];
};

function numberValue(value: string) {
  const normalized = normalizeDigits(value).replace(/[,،\s]/g, "");
  const number = Number(normalized);
  return Number.isFinite(number) && number > 0 ? number : 0;
}

function discountPercent(price: string, oldPrice: string) {
  const current = numberValue(price);
  const previous = numberValue(oldPrice);

  if (!current || previous <= current) return 0;

  return Math.round(((previous - current) / previous) * 100);
}

export default function PartsPicker({
  initial = [],
}: {
  initial?: CustomPartInput[];
}) {
  const [parts, setParts] = useState<CustomPartInput[]>(() =>
    [...initial]
      .sort((a, b) => a.sort - b.sort)
      .map((part, index) => ({
        ...part,
        sort: index,
        images: part.images ?? [],
        imageDescriptions: part.imageDescriptions ?? [],
      }))
  );

  function addPart() {
    if (parts.length >= 12) return;

    setParts((current) => [
      ...current,
      {
        title: "",
        price: 0,
        oldPrice: null,
        sort: current.length,
        images: [],
        imageDescriptions: [],
      },
    ]);
  }

  function removePart(index: number) {
    setParts((current) =>
      current
        .filter((_, i) => i !== index)
        .map((part, i) => ({ ...part, sort: i }))
    );
  }

  return (
    <div className="space-y-4">
      <input type="hidden" name="customParts_present" value="1" />
      <input type="hidden" name="customPartCount" value={parts.length} />

      {parts.length === 0 && (
        <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50 px-4 py-8 text-center">
          <p className="font-medium text-stone-700">
            هنوز جزئی برای این طرح ثبت نشده است.
          </p>
          <p className="mt-2 text-sm text-stone-500">
            می‌توانی اجزای طرح را جداگانه اضافه کنی.
          </p>
        </div>
      )}

      {parts.map((part, index) => {
        const currentPrice = String(part.price || "");
        const previousPrice = String(part.oldPrice ?? "");

        const discount = discountPercent(
          currentPrice,
          previousPrice
        );

        return (
          <section
            key={part.id ?? `new-${index}`}
            className="space-y-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-5"
          >
            <input
              type="hidden"
              name="customPartSort"
              value={index}
            />

            <div className="flex items-center justify-between gap-3">
              <h3 className="font-bold text-stone-900">
                جزء شماره {toFa(index + 1)}
              </h3>

              <button
                type="button"
                onClick={() => removePart(index)}
                className="rounded-lg px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
              >
                حذف این جزء
              </button>
            </div>

            <div>
              <label
                htmlFor={`customPartTitle-${index}`}
                className="mb-2 block text-sm font-medium text-stone-700"
              >
                نام جزء
              </label>

              <input
                id={`customPartTitle-${index}`}
                name="customPartTitle"
                required
                maxLength={100}
                defaultValue={part.title}
                placeholder="مثلاً تخت کودک"
                className="h-11 w-full rounded-xl border border-stone-200 bg-white px-4 text-sm outline-none focus:border-amber-600"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-stone-700">
                  قیمت فعلی (تومان)
                </label>

                <input
                  name="customPartPrice"
                  required
                  inputMode="numeric"
                  dir="ltr"
                  defaultValue={currentPrice}
                  placeholder="8500000"
                  className="h-11 w-full rounded-xl border border-stone-200 bg-white px-4 text-left text-sm outline-none focus:border-amber-600"
                  onChange={(event) => {
                    const value = event.target.value;
                    setParts((current) =>
                      current.map((item, i) =>
                        i === index
                          ? { ...item, price: numberValue(value) }
                          : item
                      )
                    );
                  }}
                />

                {part.price > 0 && (
                  <p className="mt-1 text-xs text-amber-700">
                    {formatPrice(part.price)}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-stone-700">
                  قیمت قبل از تخفیف
                  <span className="mr-1 text-stone-400">(اختیاری)</span>
                </label>

                <input
                  name="customPartOldPrice"
                  inputMode="numeric"
                  dir="ltr"
                  defaultValue={previousPrice}
                  placeholder="10000000"
                  className="h-11 w-full rounded-xl border border-stone-200 bg-white px-4 text-left text-sm outline-none focus:border-amber-600"
                  onChange={(event) => {
                    const value = event.target.value;
                    setParts((current) =>
                      current.map((item, i) =>
                        i === index
                          ? {
                              ...item,
                              oldPrice: numberValue(value) || null,
                            }
                          : item
                      )
                    );
                  }}
                />

                {part.oldPrice && (
                  <p className="mt-1 text-xs text-stone-500">
                    {formatPrice(part.oldPrice)}
                  </p>
                )}
              </div>
            </div>

            {discount > 0 && (
              <p className="rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-700">
                تخفیف این جزء: {toFa(discount)} درصد
              </p>
            )}

            <div>
              <p className="mb-2 text-sm font-medium text-stone-700">
                عکس‌های این جزء
              </p>

              <div className="rounded-xl border border-stone-200 bg-white p-3">
                <ImageUploader
                  name={`customPartImages_${index}`}
                  multiple
                  max={8}
                  label="انتخاب عکس‌های جزء"
                  initial={part.images}
                  initialDescriptions={part.imageDescriptions}
                  descriptionName={`customPartImageDescriptions_${index}`}
                />
              </div>
            </div>
          </section>
        );
      })}

      <button
        type="button"
        onClick={addPart}
        disabled={parts.length >= 12}
        className="w-full rounded-xl border border-dashed border-amber-500 bg-amber-50 px-4 py-4 text-sm font-semibold text-amber-800 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-50"
      >
        + افزودن جزء جدید
      </button>

      <p className="text-xs leading-6 text-stone-500">
        حداکثر ۱۲ جزء می‌توانی اضافه کنی. قیمت و تصاویر هر جزء مستقل از محصول اصلی ذخیره می‌شوند.
      </p>
    </div>
  );
}
