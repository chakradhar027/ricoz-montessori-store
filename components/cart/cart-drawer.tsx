"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/utils";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Truck, Sparkles, ShieldCheck } from "lucide-react";

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    removeItem,
    updateQuantity,
    subtotal,
    isFreeShipping,
    remainingForFreeShipping,
    freeShippingProgress,
    totalItems,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-charcoal-900/40 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out">
          {/* Header */}
          <div className="p-5 border-b border-cream-300 flex items-center justify-between bg-cream-50">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-sage-600" />
              <h2 className="font-serif text-xl font-semibold text-charcoal-900">
                Shopping Cart
              </h2>
              <span className="bg-sage-100 text-sage-700 text-xs px-2.5 py-0.5 rounded-full font-medium">
                {totalItems}
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-1 rounded-full text-charcoal-900/60 hover:text-charcoal-900 hover:bg-cream-200 transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="bg-[#F6F8F5] p-3.5 border-b border-cream-300">
            <div className="flex items-center gap-2 text-xs font-medium text-charcoal-800 mb-1.5">
              <Truck className="w-4 h-4 text-sage-600 shrink-0" />
              {isFreeShipping ? (
                <span className="text-sage-700 font-semibold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-sage-600 shrink-0" />
                  <span>Congratulations! You unlocked FREE shipping!</span>
                </span>
              ) : (
                <span>
                  Add <strong className="text-sage-700">{formatPrice(remainingForFreeShipping)}</strong> more to get{" "}
                  <strong>Free Express Delivery</strong>
                </span>
              )}
            </div>
            <div className="w-full bg-cream-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-sage-500 h-full transition-all duration-300 rounded-full"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 divide-y divide-cream-300">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-charcoal-900/60">
                <div className="w-16 h-16 rounded-full bg-cream-200 flex items-center justify-center mb-4">
                  <ShoppingBag className="w-8 h-8 text-sage-500" />
                </div>
                <h3 className="font-serif text-lg font-medium text-charcoal-900 mb-1">
                  Your cart is empty
                </h3>
                <p className="text-sm text-charcoal-900/70 max-w-xs mb-6">
                  Discover heirloom Montessori wooden toys to nurture your child&apos;s natural milestones.
                </p>
                <button
                  onClick={closeCart}
                  className="bg-sage-500 hover:bg-sage-600 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors shadow-sm"
                >
                  Explore Wooden Toys
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.product.id} className="py-4 flex gap-4">
                  {/* Thumbnail */}
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-cream-100 shrink-0 border border-cream-300">
                    <img
                      src={item.product.images[0]?.url || "/placeholder-toy.jpg"}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.product.slug}`}
                          onClick={closeCart}
                          className="text-sm font-medium text-charcoal-900 hover:text-sage-600 line-clamp-1 transition-colors"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-charcoal-900/40 hover:text-terracotta-500 p-1 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="text-xs text-charcoal-900/60 block mt-0.5">
                        Age: {item.product.ageLabel}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-cream-300 rounded-lg bg-cream-50">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1.5 hover:bg-cream-200 text-charcoal-900 transition-colors rounded-l-lg"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-semibold text-charcoal-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1.5 hover:bg-cream-200 text-charcoal-900 transition-colors rounded-r-lg"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Line Item Price */}
                      <div className="text-right">
                        <span className="text-sm font-semibold text-charcoal-900">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Subtotal & Checkout */}
          {items.length > 0 && (
            <div className="p-5 border-t border-cream-300 bg-cream-50 space-y-3">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-charcoal-900/70">
                  <span>Subtotal</span>
                  <span className="font-semibold text-charcoal-900">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-charcoal-900/70">
                  <span>Shipping</span>
                  <span>
                    {isFreeShipping ? (
                      <strong className="text-sage-600">FREE</strong>
                    ) : (
                      "Calculated at checkout"
                    )}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-cream-300 flex justify-between items-baseline">
                <span className="font-serif text-lg font-bold text-charcoal-900">
                  Total
                </span>
                <span className="font-serif text-xl font-bold text-charcoal-900">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <div className="space-y-2 pt-2">
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full bg-sage-500 hover:bg-sage-600 text-white font-medium py-3 rounded-full flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="w-full bg-white hover:bg-cream-200 text-charcoal-900 border border-cream-300 font-medium py-2.5 rounded-full flex items-center justify-center text-xs transition-colors"
                >
                  View Full Cart Details
                </Link>
              </div>

              <p className="text-[11px] text-center text-charcoal-900/60 pt-1 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-sage-600" />
                <span>Guaranteed 100% Non-Toxic Solid Wood &amp; Free 7-Day Returns</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
