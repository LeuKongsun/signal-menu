function parseDiscountPercent(raw: string | undefined): number {
  if (raw === undefined || raw.trim() === "") return 0;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed <= 0) return 0;
  return Math.min(100, parsed);
}

export const MINIAPP_DISCOUNT_PERCENT = parseDiscountPercent(
  process.env.NEXT_PUBLIC_MINIAPP_DISCOUNT_PERCENT
);

export function calculateMiniAppTotals(subtotalRiel: number, subtotalUsd: number) {
  const discountRiel =
    MINIAPP_DISCOUNT_PERCENT > 0
      ? Math.round((subtotalRiel * MINIAPP_DISCOUNT_PERCENT) / 100 / 100) * 100
      : 0;
  const totalRiel = Math.max(0, subtotalRiel - discountRiel);
  const discountUsd =
    MINIAPP_DISCOUNT_PERCENT > 0
      ? Math.round(subtotalUsd * (MINIAPP_DISCOUNT_PERCENT / 100) * 100) / 100
      : 0;
  const totalUsd = Math.max(0, Math.round((subtotalUsd - discountUsd) * 100) / 100);
  return { subtotalRiel, discountRiel, totalRiel, subtotalUsd, discountUsd, totalUsd };
}
