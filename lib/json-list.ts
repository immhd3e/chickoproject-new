
export function parseList(value: string): string[] {
  try {
    const parsed: unknown = JSON.parse(value);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is string => typeof item === "string"
    );
  } catch {
    return [];
  }
}

export type ProductSpec = {
  label: string;
  value: string;
};

export type ProductColor = {
  name: string;
  hex: string;
};

export function parseSpecs(value: string): ProductSpec[] {
  try {
    const parsed: unknown = JSON.parse(value);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is ProductSpec =>
        typeof item === "object" &&
        item !== null &&
        "label" in item &&
        "value" in item &&
        typeof item.label === "string" &&
        typeof item.value === "string"
    );
  } catch {
    return [];
  }
}

export function parseColors(value: string): ProductColor[] {
  try {
    const parsed: unknown = JSON.parse(value);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is ProductColor =>
        typeof item === "object" &&
        item !== null &&
        "name" in item &&
        "hex" in item &&
        typeof item.name === "string" &&
        typeof item.hex === "string"
    );
  } catch {
    return [];
  }
}
