"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/utils";
import { BRAND_CONFIG } from "@/config/brand.config";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Truck,
  ShieldCheck,
  RotateCcw,
  Tag,
  Check,
} from "lucide-react";

export default function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    subtotal,
    isFreeShipping,
    remainingForFreeShipping,
    freeShippingProgress,
    shippingFee,
    totalPayable,
    totalItems,
  } = useCart();

  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoError, setPromoError] = useState("");

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === "WOODEN10") {
      const discount = Math.round(subtotal * 0.1);
      setPromoDiscount(discount);
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError("Invalid coupon code. Try 'WOODEN10' for 10% off.");
    }
  };

  const finalTotal = Math.max(0, totalPayable - promoDiscount);

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-cream-200 flex items-center justify-center mx-auto text-sage-600">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-charcoal-900">
          Your Shopping Cart is Empty
        </h1>
        <p className="text-sm text-charcoal-900/70 max-w-md mx-auto">
          You haven&apos;t added any Montessori wooden toys to your cart yet. Explore our handcrafted collections to nurture mindful play.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-sage-500 hover:bg-sage-600 text-white font-medium px-8 py-3.5 rounded-full text-sm transition-colors shadow-sm"
        >
          <span>Explore All Wooden Toys</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <div className="text-xs text-charcoal-900/50 mb-1">
          <span>Home</span> &nbsp;/&nbsp; <strong className="text-charcoal-900">Cart</strong>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-900">
          Your Shopping Cart ({totalItems} {totalItems === 1 ? "Item" : "Items"})
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* LEFT: CART ITEMS LIST (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Free Shipping Alert Bar */}
          <div className="bg-white p-4 rounded-2xl border border-cream-300 shadow-subtle">
            <div className="flex items-center gap-2 text-xs font-medium text-charcoal-800 mb-2">
              <Truck className="w-4 h-4 text-sage-600 shrink-0" />
              {isFreeShipping ? (
                <span className="text-sage-700 font-semibold flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-sage-600 shrink-0" />
                  <span>Congratulations! Your order qualifies for FREE Express Delivery!</span>
                </span>
              ) : (
                <span>
                  Add <strong className="text-sage-700">{formatPrice(remainingForFreeShipping)}</strong> more to get{" "}
                  <strong>Free Express Delivery</strong>
                </span>
              )}
            </div>
            <div className="w-full bg-cream-200 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-sage-500 h-full transition-all duration-300 rounded-full"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Items Table */}
          <div className="bg-white rounded-3xl border border-cream-300 shadow-subtle divide-y divide-cream-300 overflow-hidden">
            {items.map((item) => (
              <div key={item.product.id} className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between">
                <div className="flex gap-4 items-center">
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-cream-100 border border-cream-300 shrink-0">
                    <img
                      src={item.product.images[0]?.url || "/placeholder-toy.jpg"}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sage-600">
                      Age: {item.product.ageLabel}
                    </span>
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="font-serif text-base font-bold text-charcoal-900 hover:text-sage-600 transition-colors block"
                    >
                      {item.product.name}
                    </Link>
                    <span className="text-xs text-charcoal-900/60 block mt-0.5">
                      Unit Price: {formatPrice(item.product.price)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-cream-200">
                  {/* Quantity Stepper */}
                  <div className="flex items-center border border-cream-300 rounded-full bg-cream-50 px-2 py-1">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="p-1 hover:text-sage-600 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-semibold text-charcoal-900">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="p-1 hover:text-sage-600 transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Subtotal */}
                  <div className="text-right min-w-[80px]">
                    <span className="font-serif text-base font-bold text-charcoal-900">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="p-1.5 text-charcoal-900/40 hover:text-terracotta-500 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center text-sm pt-2">
            <Link
              href="/shop"
              className="text-sage-600 hover:text-sage-700 font-medium flex items-center gap-1.5"
            >
              <span>← Continue Shopping</span>
            </Link>
          </div>
        </div>

        {/* RIGHT: ORDER SUMMARY (4 Cols) */}
        <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-3xl border border-cream-300 shadow-subtle space-y-6 sticky top-28">
          <h2 className="font-serif text-xl font-bold text-charcoal-900 pb-3 border-b border-cream-300">
            Order Summary
          </h2>

          {/* Promo Code Input */}
          <div>
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-charcoal-900/40" />
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Promo Code (WOODEN10)"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl text-charcoal-900 focus:outline-none focus:border-sage-500 uppercase font-semibold"
                />
              </div>
              <button
                type="submit"
                className="bg-cream-200 hover:bg-cream-300 text-charcoal-900 text-xs font-semibold px-4 py-2 rounded-xl transition-colors"
              >
                Apply
              </button>
            </form>
            {promoApplied && (
              <p className="text-xs text-sage-600 font-semibold mt-1.5 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                <span>Coupon &lsquo;WOODEN10&rsquo; applied (-10%)</span>
              </p>
            )}
            {promoError && (
              <p className="text-xs text-terracotta-500 font-medium mt-1.5">{promoError}</p>
            )}
          </div>

          {/* Calculations */}
          <div className="space-y-3 text-sm pt-2 border-t border-cream-300">
            <div className="flex justify-between text-charcoal-900/70">
              <span>Items Subtotal</span>
              <span className="font-semibold text-charcoal-900">{formatPrice(subtotal)}</span>
            </div>

            {promoDiscount > 0 && (
              <div className="flex justify-between text-sage-600 font-medium">
                <span>Promotional Discount</span>
                <span>-{formatPrice(promoDiscount)}</span>
              </div>
            )}

            <div className="flex justify-between text-charcoal-900/70">
              <span>Estimated Delivery</span>
              <span>
                {isFreeShipping ? (
                  <strong className="text-sage-600">FREE</strong>
                ) : (
                  formatPrice(shippingFee)
                )}
              </span>
            </div>

            <div className="flex justify-between text-charcoal-900/70 text-xs">
              <span>Estimated Taxes (Included)</span>
              <span>₹{Math.round(subtotal * 0.12)}</span>
            </div>

            <div className="pt-3 border-t border-cream-300 flex justify-between items-baseline">
              <span className="font-serif text-lg font-bold text-charcoal-900">
                Total Payable
              </span>
              <span className="font-serif text-2xl font-bold text-charcoal-900">
                {formatPrice(finalTotal)}
              </span>
            </div>
          </div>

          {/* Checkout CTA */}
          <div className="space-y-3 pt-2">
            <Link
              href="/checkout"
              className="w-full bg-sage-500 hover:bg-sage-600 text-white font-medium py-3.5 rounded-full flex items-center justify-center gap-2 transition-all shadow-md text-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="text-[11px] text-center text-charcoal-900/60 space-y-1">
              <p className="flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-sage-600" />
                <span>256-Bit SSL Encrypted &amp; Non-Toxic Safe Guarantee</span>
              </p>
              <p className="flex items-center justify-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-sage-600" />
                <span>Ships within 24-48 hours via Blue Dart Express</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
