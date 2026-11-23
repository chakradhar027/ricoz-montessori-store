import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { BRAND_CONFIG } from "@/config/brand.config";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number into Indian Rupee format (e.g. ₹1,499)
 */
export function formatPrice(amount: number): string {
  return `${BRAND_CONFIG.currency.symbol}${amount.toLocaleString("en-IN")}`;
}

/**
 * Calculate discount percentage from MRP and Selling Price
 */
export function calculateDiscount(price: number, mrp: number): number {
  if (mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}
