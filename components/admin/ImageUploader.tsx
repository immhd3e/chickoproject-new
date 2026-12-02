
"use client";

import { useState } from "react";
import { Trash2, Upload } from "lucide-react";

export default function ImageUploader({
  name,
  label,
  initial,
  multiple = false,
  max = 10,
  initialDescriptions = [],
  descriptionName,
}: {
  name: string;
  label: string;
  initial: string[];
  multiple?: boolean;
  max?: number;
  initialDescriptions?: string[];
  descriptionName?: string;
}) {
  const [urls, setUrls] = useState<string[]>(initial);
  const [descriptions, setDescriptions] = useState<string[]>(
    initial.map((_, i) => initialDescriptions[i] ?? "")
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;

    setError("");
    setBusy(true);

    const added: string[] = [];
    const available = multiple ? Math.max(0, max - urls.length) : 1;

    for (const file of Array.from(files).slice(0, available)) {
      const fd = new FormData();
      fd.append("file", file);

      try {
        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: fd,
        });

        const json = await res.json().catch(() => ({}));

        if (!res.ok) {
          setError(json.error ?? "آپلود انجام نشد.");
          break;
        }

        if (typeof json.url === "string") {
          added.push(json.url);
        }
      } catch {
        setError("ارتباط با سرور برقرار نشد.");
        break;
      }
    }

    setBusy(false);

    if (added.length) {
      if (multiple) {
        setUrls((prev) => [...prev, ...added]);
        setDescriptions((prev) => [
          ...prev,
          ...added.map(() => ""),
        ]);
      } else {
        setUrls([added[added.length - 1]]);
        setDescriptions([""]);
      }
    }
  }

  function removeImage(index: number) {
    setUrls((prev) => prev.filter((_, i) => i !== index));
    setDescriptions((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div>
      <p className="mb-2 block text-sm font-medium text-stone-700">
        {label}
      </p>

      {urls.length > 0 && (
        <div className="space-y-4">
          {urls.map((u, index) => (
            <div
              key={`${u}-${index}`}
              className="rounded-xl border border-stone-200 p-3"
            >
              <div className="relative mb-3 aspect-[4/3] max-w-xs overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={u}
                  alt=""
                  className="h-full w-full object-cover"
                />

                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  aria-label="حذف عکس"
                  className="absolute left-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-red-600 shadow transition hover:bg-red-50"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              {descriptionName && (
                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-600">
                    توضیحات عکس {index + 1}
                  </label>

                  <textarea
                    name={descriptionName}
                    value={descriptions[index] ?? ""}
                    onChange={(e) =>
                      setDescriptions((prev) =>
                        prev.map((value, i) =>
                          i === index ? e.target.value : value
                        )
                      )
                    }
                    rows={2}
                    placeholder="توضیحات مربوط به این عکس..."
                    className="w-full rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>
              )}

              <input type="hidden" name={name} value={u} />
            </div>
          ))}
        </div>
      )}

      <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-stone-300 px-4 py-2.5 text-sm text-stone-600 transition hover:border-amber-600 hover:text-amber-700">
        <Upload size={16} />

        {busy
          ? "در حال آپلود..."
          : multiple
            ? "افزودن عکس"
            : urls.length
              ? "تغییر عکس"
              : "انتخاب عکس"}

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple={multiple}
          disabled={busy}
          className="hidden"
          onChange={(e) => {
            onFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </label>

      <p role="alert" className="mt-1 min-h-5 text-xs text-red-600">
        {error}
      </p>
    </div>
  );
}
