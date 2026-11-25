"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/utils";
import { BRAND_CONFIG } from "@/config/brand.config";
import {
  ShieldAlert,
  CheckCircle2,
  Lock,
  ArrowRight,
  ShoppingBag,
  CreditCard,
  Building,
} from "lucide-react";

export default function CheckoutPage() {
  const { items, subtotal, shippingFee, totalPayable, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "Priya Sharma",
    email: "priya.sharma@example.com",
    phone: "9876543210",
    address: "Flat 402, Green Acre Apartments, Indiranagar",
    pincode: "560038",
    city: "Bangalore",
    state: "Karnataka",
    paymentMethod: "razorpay_test",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate order placement for milestone demonstration
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-sage-100 flex items-center justify-center mx-auto text-sage-600">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-sage-600">
            Development Milestone Placeholder
          </span>
          <h1 className="font-serif text-3xl font-bold text-charcoal-900">
            Order Demonstration Confirmed!
          </h1>
          <p className="text-sm text-charcoal-900/70">
            Thank you, {formData.fullName}. This completes the 45% frontend shopping demonstration.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-cream-50 border border-cream-300 text-left text-xs space-y-2">
          <div className="flex justify-between">
            <span className="text-charcoal-900/60">Demo Order ID:</span>
            <strong className="text-charcoal-900">#SPROUT-DEMO-98214</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-charcoal-900/60">Deliver to:</span>
            <span className="text-charcoal-900">{formData.address}, {formData.city} - {formData.pincode}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-charcoal-900/60">Total Value:</span>
            <strong className="text-charcoal-900">{formatPrice(totalPayable)}</strong>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 text-left flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong>Mentor Note:</strong> Live Razorpay payment gateway, transactional SMS/email dispatch, and real inventory decrementing are scheduled for Phase 6 after mentor review.
          </div>
        </div>

        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-sage-500 hover:bg-sage-600 text-white font-medium px-8 py-3 rounded-full text-sm transition-colors shadow-sm"
        >
          <span>Continue Exploring Toys</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-2xl font-bold text-charcoal-900">
          Your cart is empty
        </h1>
        <p className="text-sm text-charcoal-900/70">
          Please add products to your cart before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-sage-500 text-white px-6 py-2.5 rounded-full text-xs font-medium"
        >
          <span>Go to Shop</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Notice Banner */}
      <div className="mb-8 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
        <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <strong className="font-semibold">Milestone 45% Checkout Preview:</strong> Real payments and live courier APIs are disabled until company mentor approval. This checkout flow validates form behavior, pricing calculations, and order creation UI.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Form (7 Cols) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-cream-300 shadow-subtle space-y-6">
          <div className="border-b border-cream-300 pb-4">
            <h1 className="font-serif text-2xl font-bold text-charcoal-900">
              Delivery & Payment Details
            </h1>
            <p className="text-xs text-charcoal-900/60 mt-1">
              Please enter your delivery address in India.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 text-sm text-charcoal-900 bg-cream-50 focus:bg-white focus:outline-none focus:border-sage-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-1">
                  Mobile Number (+91)
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 text-sm text-charcoal-900 bg-cream-50 focus:bg-white focus:outline-none focus:border-sage-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-1">
                Email Address (For Tax Invoice & Tracking)
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 text-sm text-charcoal-900 bg-cream-50 focus:bg-white focus:outline-none focus:border-sage-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-1">
                Street Address, Flat, Apartment
              </label>
              <input
                type="text"
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 text-sm text-charcoal-900 bg-cream-50 focus:bg-white focus:outline-none focus:border-sage-500"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-1">
                  Pincode
                </label>
                <input
                  type="text"
                  required
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 text-sm text-charcoal-900 bg-cream-50 focus:bg-white focus:outline-none focus:border-sage-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-1">
                  City
                </label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 text-sm text-charcoal-900 bg-cream-50 focus:bg-white focus:outline-none focus:border-sage-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-1">
                  State
                </label>
                <input
                  type="text"
                  required
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 text-sm text-charcoal-900 bg-cream-50 focus:bg-white focus:outline-none focus:border-sage-500"
                />
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="pt-4 border-t border-cream-300">
              <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-2">
                Payment Option
              </label>
              <div className="p-4 rounded-2xl bg-cream-50 border border-sage-300 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-sage-600" />
                  <div>
                    <strong className="text-sm text-charcoal-900 block">Razorpay Payment Gateway (Test Mode)</strong>
                    <span className="text-xs text-charcoal-900/60">UPI (GPay/PhonePe), Credit/Debit Cards, NetBanking</span>
                  </div>
                </div>
                <span className="text-[10px] bg-sage-100 text-sage-800 px-2 py-0.5 rounded font-bold">
                  Proposed
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-sage-500 hover:bg-sage-600 text-white font-medium py-3.5 rounded-full text-sm sm:text-base transition-colors shadow-md flex items-center justify-center gap-2 mt-4"
            >
              <Lock className="w-4 h-4" />
              <span>Complete Milestone Order Demo • {formatPrice(totalPayable)}</span>
            </button>
          </form>
        </div>

        {/* Order Review (5 Cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-cream-300 shadow-subtle space-y-4 sticky top-28">
          <h2 className="font-serif text-lg font-bold text-charcoal-900 pb-2 border-b border-cream-300">
            Order Items ({items.length})
          </h2>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1 divide-y divide-cream-200">
            {items.map((item) => (
              <div key={item.product.id} className="pt-2 flex justify-between items-center gap-2 text-xs">
                <div className="flex items-center gap-2.5">
                  <img
                    src={item.product.images[0]?.url || "/placeholder-toy.jpg"}
                    alt={item.product.name}
                    className="w-10 h-10 rounded-lg object-cover bg-cream-100 border border-cream-300"
                  />
                  <div>
                    <span className="font-medium text-charcoal-900 line-clamp-1">
                      {item.product.name}
                    </span>
                    <span className="text-charcoal-900/50">Qty: {item.quantity}</span>
                  </div>
                </div>
                <span className="font-bold text-charcoal-900">
                  {formatPrice(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-cream-300 space-y-2 text-xs">
            <div className="flex justify-between text-charcoal-900/70">
              <span>Subtotal</span>
              <span className="font-semibold text-charcoal-900">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-charcoal-900/70">
              <span>Delivery</span>
              <span className="text-sage-600 font-semibold">{shippingFee === 0 ? "FREE" : formatPrice(shippingFee)}</span>
            </div>
            <div className="pt-2 border-t border-cream-300 flex justify-between text-base font-bold text-charcoal-900">
              <span>Total Payable</span>
              <span>{formatPrice(totalPayable)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
