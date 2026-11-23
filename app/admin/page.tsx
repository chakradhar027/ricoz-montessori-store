"use client";

import React from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { SAMPLE_PRODUCTS } from "@/data/sample-products";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  AlertTriangle,
  ArrowUpRight,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";

export default function AdminOverviewPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Admin Header */}
      <div className="bg-[#292D29] text-white p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sage-300">
            <LayoutDashboard className="w-4 h-4" />
            <span>Store Operations Portal (Preview)</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
            Admin Management Dashboard
          </h1>
          <p className="text-xs text-white/70 mt-1">
            45% Development Milestone Preview • Role: Super Admin (Chakri)
          </p>
        </div>

        <Link
          href="/"
          className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors flex items-center gap-1.5"
        >
          <span>Return to Storefront</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-2xl border border-cream-300 shadow-subtle space-y-2">
          <span className="text-xs font-semibold text-charcoal-900/60 uppercase tracking-wider">
            Gross Sales (MTD)
          </span>
          <div className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
            ₹4,82,900
          </div>
          <span className="text-[11px] font-bold text-sage-600">
            +14% vs previous month
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-cream-300 shadow-subtle space-y-2">
          <span className="text-xs font-semibold text-charcoal-900/60 uppercase tracking-wider">
            Total Orders
          </span>
          <div className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
            312 Orders
          </div>
          <span className="text-[11px] font-bold text-sage-600">
            98.4% fulfillment rate
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-cream-300 shadow-subtle space-y-2">
          <span className="text-xs font-semibold text-charcoal-900/60 uppercase tracking-wider">
            Average Order Value
          </span>
          <div className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
            ₹1,547
          </div>
          <span className="text-[11px] font-medium text-charcoal-900/60">
            Free shipping target: ₹999
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-cream-300 shadow-subtle space-y-2">
          <span className="text-xs font-semibold text-charcoal-900/60 uppercase tracking-wider">
            Active Subscriptions
          </span>
          <div className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
            89 Kits
          </div>
          <span className="text-[11px] font-bold text-sage-600">
            Bi-monthly dispatch active
          </span>
        </div>
      </div>

      {/* Inventory & Low Stock Alerts */}
      <div className="bg-white rounded-3xl border border-cream-300 p-6 sm:p-8 shadow-subtle space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-cream-300">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <h2 className="font-serif text-lg font-bold text-charcoal-900">
              Low Stock & Reorder Alerts (&lt; 5 Units)
            </h2>
          </div>
          <span className="text-xs text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full font-bold">
            1 Item Critical
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-cream-200 text-charcoal-900/60 font-semibold uppercase">
                <th className="py-2.5">Product Name</th>
                <th className="py-2.5">Category</th>
                <th className="py-2.5">Current Stock</th>
                <th className="py-2.5">Price</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200 text-charcoal-900">
              {SAMPLE_PRODUCTS.filter((p) => p.stockStatus === "low_stock").map((p) => (
                <tr key={p.id}>
                  <td className="py-3 font-semibold">{p.name}</td>
                  <td className="py-3 text-charcoal-900/60">{p.categoryName}</td>
                  <td className="py-3 font-bold text-amber-600">{p.stockCount} units remaining</td>
                  <td className="py-3 font-medium">{formatPrice(p.price)}</td>
                  <td className="py-3">
                    <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold">
                      Reorder Triggered
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-cream-50 border border-cream-300 text-xs text-charcoal-900/70">
        📌 <strong>Full Admin CRUD & MongoDB Backend:</strong> Backend API endpoints for adding products, bulk updating inventory, exporting tax CSVs, and issuing Razorpay refunds will be implemented in subsequent milestones following mentor sign-off.
      </div>
    </div>
  );
}
