"use client";

import React, { useState } from "react";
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
  Plus,
  Search,
  Download,
  CheckCircle2,
  Info,
} from "lucide-react";

export default function AdminOverviewPage() {
  const [products, setProducts] = useState(SAMPLE_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [stockFilter, setStockFilter] = useState<"all" | "low_stock" | "in_stock">("low_stock");
  const [actionToast, setActionToast] = useState<string | null>(null);

  const handleRestock = (productId: string, productName: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const newCount = p.stockCount + 10;
          return {
            ...p,
            stockCount: newCount,
            stockStatus: newCount > 5 ? "in_stock" : "low_stock",
          };
        }
        return p;
      })
    );
    setActionToast(`Restocked +10 units of "${productName}". Inventory updated.`);
    setTimeout(() => setActionToast(null), 3000);
  };

  const handleExportCSV = () => {
    setActionToast("Exporting inventory catalog report (CSV simulation)...");
    setTimeout(() => {
      setActionToast("Catalog report generated and ready for download.");
      setTimeout(() => setActionToast(null), 3000);
    }, 800);
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.categoryName.toLowerCase().includes(searchTerm.toLowerCase());
    if (!matchesSearch) return false;

    if (stockFilter === "low_stock") return p.stockCount < 10;
    if (stockFilter === "in_stock") return p.stockCount >= 10;
    return true;
  });

  const lowStockCount = products.filter((p) => p.stockCount < 10).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Toast Notification */}
      {actionToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#292D29] text-white px-5 py-3 rounded-2xl shadow-xl border border-cream-300 flex items-center gap-2.5 text-xs animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-sage-400 shrink-0" />
          <span>{actionToast}</span>
        </div>
      )}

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

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <Link
            href="/"
            className="bg-white text-charcoal-900 hover:bg-cream-100 text-xs font-semibold px-4 py-2.5 rounded-full transition-colors flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
          >
            <span>Return to Storefront</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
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

      {/* Inventory & Low Stock Management Panel */}
      <div className="bg-white rounded-3xl border border-cream-300 p-6 sm:p-8 shadow-subtle space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream-300">
          <div>
            <div className="flex items-center gap-2">
              <Package className="w-5 h-5 text-sage-600" />
              <h2 className="font-serif text-lg font-bold text-charcoal-900">
                Inventory &amp; Stock Levels
              </h2>
            </div>
            <p className="text-xs text-charcoal-900/60 mt-0.5">
              Live monitor across all 12 handcrafted wooden toy SKUs. Click Restock to simulate inventory replenishment.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className={`text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1.5 ${
              lowStockCount > 0 ? "text-amber-800 bg-amber-50 border border-amber-200" : "text-emerald-800 bg-emerald-50"
            }`}>
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              <span>{lowStockCount} Items Low Stock</span>
            </span>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-center">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-charcoal-900/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search product or category..."
              className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-cream-50 border border-cream-300 focus:bg-white focus:outline-none focus:border-sage-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
            <button
              onClick={() => setStockFilter("low_stock")}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                stockFilter === "low_stock"
                  ? "bg-amber-100 text-amber-900 border border-amber-300"
                  : "bg-cream-100 text-charcoal-900/70 hover:bg-cream-200"
              }`}
            >
              Low Stock (&lt; 10 Units)
            </button>
            <button
              onClick={() => setStockFilter("all")}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                stockFilter === "all"
                  ? "bg-sage-100 text-sage-900 border border-sage-300"
                  : "bg-cream-100 text-charcoal-900/70 hover:bg-cream-200"
              }`}
            >
              All Products ({products.length})
            </button>
            <button
              onClick={() => setStockFilter("in_stock")}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                stockFilter === "in_stock"
                  ? "bg-emerald-100 text-emerald-900 border border-emerald-300"
                  : "bg-cream-100 text-charcoal-900/70 hover:bg-cream-200"
              }`}
            >
              Healthy Stock (&gt;= 10)
            </button>
          </div>
        </div>

        {/* Inventory Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-cream-200 text-charcoal-900/60 font-semibold uppercase">
                <th className="py-2.5">Product Name</th>
                <th className="py-2.5">Category</th>
                <th className="py-2.5">Current Stock</th>
                <th className="py-2.5">Price</th>
                <th className="py-2.5">Status</th>
                <th className="py-2.5 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200 text-charcoal-900">
              {filteredProducts.map((p) => {
                const isCritical = p.stockCount < 5;
                const isLow = p.stockCount < 10;
                return (
                  <tr key={p.id} className="hover:bg-cream-50/50 transition-colors">
                    <td className="py-3 font-semibold text-charcoal-900">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={p.images[0]?.url || "/placeholder-toy.jpg"}
                          alt={p.name}
                          className="w-8 h-8 rounded-lg object-cover bg-cream-100 border border-cream-200"
                        />
                        <span>{p.name}</span>
                      </div>
                    </td>
                    <td className="py-3 text-charcoal-900/60">{p.categoryName}</td>
                    <td className="py-3">
                      <span className={`font-bold ${isCritical ? "text-amber-600" : isLow ? "text-amber-700" : "text-emerald-700"}`}>
                        {p.stockCount} units
                      </span>
                    </td>
                    <td className="py-3 font-medium">{formatPrice(p.price)}</td>
                    <td className="py-3">
                      {isCritical ? (
                        <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold text-[10px]">
                          Critical Reorder
                        </span>
                      ) : isLow ? (
                        <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full font-bold text-[10px]">
                          Low Reserve
                        </span>
                      ) : (
                        <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-bold text-[10px]">
                          Healthy
                        </span>
                      )}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => handleRestock(p.id, p.name)}
                        className="inline-flex items-center gap-1 bg-sage-50 hover:bg-sage-100 text-sage-700 border border-sage-200 font-semibold px-2.5 py-1 rounded-lg text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Restock +10</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Card */}
      <div className="p-4 rounded-2xl bg-cream-50 border border-cream-300 text-xs text-charcoal-900/70 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-sage-700 shrink-0 mt-0.5" />
        <div>
          <strong>Full Admin CRUD &amp; MongoDB Backend:</strong> Backend API endpoints for adding products, bulk updating inventory, exporting tax CSVs, and issuing Razorpay refunds will be implemented in subsequent milestones following mentor sign-off.
        </div>
      </div>
    </div>
  );
}
