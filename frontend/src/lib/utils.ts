/**
 * Utility to conditionally merge class names.
 * Replaces the need for clsx + tailwind-merge in simple, responsive layouts.
 */
export function cn(...classes: (string | undefined | null | boolean | Record<string, boolean>)[]) {
  const result: string[] = [];
  classes.forEach((c) => {
    if (!c) return;
    if (typeof c === "string") {
      result.push(c);
    } else if (typeof c === "object") {
      Object.keys(c).forEach((key) => {
        if (c[key]) result.push(key);
      });
    }
  });
  return result.join(" ");
}

/**
 * Formats a currency number with commas.
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
