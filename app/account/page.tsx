"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/utils";
import {
  User,
  Package,
  Heart,
  MapPin,
  Lock,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function AccountPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div>
        <div className="text-xs text-charcoal-900/50 mb-1">
          <span>Home</span> &nbsp;/&nbsp; <strong className="text-charcoal-900">Account</strong>
        </div>
        <div className="flex justify-between items-baseline border-b border-cream-300 pb-4">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-900">
              Customer Account
            </h1>
            <p className="text-xs text-charcoal-900/60 mt-1">
              Welcome back, Priya Sharma • Member since 2026
            </p>
          </div>
          <span className="text-xs bg-sage-100 text-sage-800 font-bold px-3 py-1 rounded-full">
            Active Member
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="bg-white p-5 rounded-2xl border border-cream-300 shadow-subtle space-y-2 text-sm font-medium">
          <button className="w-full text-left px-3 py-2 rounded-xl bg-sage-50 text-sage-700 font-semibold flex items-center gap-2">
            <Package className="w-4 h-4" />
            <span>Order History</span>
          </button>
          <button className="w-full text-left px-3 py-2 rounded-xl text-charcoal-900/70 hover:bg-cream-100 flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>Personal Profile</span>
          </button>
          <Link
            href="/wishlist"
            className="w-full text-left px-3 py-2 rounded-xl text-charcoal-900/70 hover:bg-cream-100 flex items-center gap-2"
          >
            <Heart className="w-4 h-4" />
            <span>Saved Wishlist</span>
          </Link>
          <button className="w-full text-left px-3 py-2 rounded-xl text-charcoal-900/70 hover:bg-cream-100 flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>Addresses</span>
          </button>
          <button className="w-full text-left px-3 py-2 rounded-xl text-charcoal-900/70 hover:bg-cream-100 flex items-center gap-2">
            <Lock className="w-4 h-4" />
            <span>Password & Security</span>
          </button>
        </div>

        {/* Orders Content */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-cream-300 shadow-subtle space-y-6">
            <h2 className="font-serif text-xl font-bold text-charcoal-900 pb-2 border-b border-cream-300">
              Recent Orders
            </h2>

            {/* Sample Order Card 1 */}
            <div className="p-5 rounded-2xl bg-cream-50 border border-cream-300 space-y-4">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 text-xs border-b border-cream-300 pb-3">
                <div>
                  <span className="text-charcoal-900/60 block">Order Number</span>
                  <strong className="text-sm font-bold text-charcoal-900">#SPROUT-84920</strong>
                </div>
                <div>
                  <span className="text-charcoal-900/60 block">Order Date</span>
                  <span className="font-semibold text-charcoal-900">14 October 2026</span>
                </div>
                <div>
                  <span className="text-charcoal-900/60 block">Total Amount</span>
                  <span className="font-bold text-charcoal-900">₹2,398</span>
                </div>
                <div>
                  <span className="text-charcoal-900/60 block">Status</span>
                  <span className="inline-block bg-sage-100 text-sage-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    🚚 In Transit (Blue Dart)
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white border border-cream-300 overflow-hidden shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=400&q=80"
                    alt="Neem Shape Sorter"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 text-xs">
                  <strong className="font-semibold text-charcoal-900 block">Solid Neem Geometric Shape Sorter</strong>
                  <span className="text-charcoal-900/50">Quantity: 1 • Age: 1-2y</span>
                </div>
                <span className="text-xs font-bold text-charcoal-900">₹1,499</span>
              </div>
            </div>

            {/* Sample Order Card 2 */}
            <div className="p-5 rounded-2xl bg-cream-50 border border-cream-300 space-y-4">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 text-xs border-b border-cream-300 pb-3">
                <div>
                  <span className="text-charcoal-900/60 block">Order Number</span>
                  <strong className="text-sm font-bold text-charcoal-900">#SPROUT-71042</strong>
                </div>
                <div>
                  <span className="text-charcoal-900/60 block">Order Date</span>
                  <span className="font-semibold text-charcoal-900">02 September 2026</span>
                </div>
                <div>
                  <span className="text-charcoal-900/60 block">Total Amount</span>
                  <span className="font-bold text-charcoal-900">₹899</span>
                </div>
                <div>
                  <span className="text-charcoal-900/60 block">Status</span>
                  <span className="inline-block bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    ✓ Delivered
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white border border-cream-300 overflow-hidden shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=400&q=80"
                    alt="Sensory Teething Rattle"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 text-xs">
                  <strong className="font-semibold text-charcoal-900 block">Sensory Teething Rattle Trio</strong>
                  <span className="text-charcoal-900/50">Quantity: 1 • Age: 0-6m</span>
                </div>
                <span className="text-xs font-bold text-charcoal-900">₹899</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
