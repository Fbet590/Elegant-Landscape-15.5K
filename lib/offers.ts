export const VARIANT_KEYS = ["control", "b", "c", "d", "e"] as const

export type VariantKey = (typeof VARIANT_KEYS)[number]
export type Offer = "elegant-15-5k" | "elegant-discovery"

export const VARIANT_OFFERS: Record<VariantKey, Offer> = {
  control: "elegant-15-5k",
  b: "elegant-15-5k",
  c: "elegant-15-5k",
  d: "elegant-15-5k",
  e: "elegant-discovery",
}

export function isVariantKey(value: unknown): value is VariantKey {
  return typeof value === "string" && (VARIANT_KEYS as readonly string[]).includes(value)
}
