"use client";

import React, { useState } from "react";
import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import { SAMPLE_PRODUCTS } from "@/data/sample-products";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { ProductCard } from "@/components/products/product-card";
import {
  Heart,
  ShoppingBag,
  Star,
  Check,
  ShieldCheck,
  Truck,
  RotateCcw,
  Plus,
  Minus,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Trees,
} from "lucide-react";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const product = SAMPLE_PRODUCTS.find((p) => p.slug === slug);

  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"benefits" | "materials" | "specs">("benefits");
  const [addedToast, setAddedToast] = useState(false);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-bold text-charcoal-900">
          Wooden Toy Not Found
        </h1>
        <p className="text-sm text-charcoal-900/70">
          The requested product could not be located in our catalog.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-sage-500 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-sage-600 transition-colors"
        >
          <span>Return to Shop</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const discount = calculateDiscount(product.price, product.mrp);

  // Related products (same category or age group, excluding current)
  const relatedProducts = SAMPLE_PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.ageGroup === product.ageGroup)
  ).slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    router.push("/checkout");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      {/* Breadcrumbs */}
      <nav className="text-xs text-charcoal-900/60 flex items-center gap-1.5 flex-wrap">
        <Link href="/" className="hover:text-sage-600 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-charcoal-900/30" />
        <Link href="/shop" className="hover:text-sage-600 transition-colors">
          Shop
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-charcoal-900/30" />
        <Link
          href={`/shop?category=${product.category}`}
          className="hover:text-sage-600 transition-colors"
        >
          {product.categoryName}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-charcoal-900/30" />
        <span className="text-charcoal-900 font-medium truncate max-w-xs">
          {product.name}
        </span>
      </nav>

      {/* Main Product Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* LEFT: IMAGE GALLERY (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible shrink-0 pb-2 sm:pb-0">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all bg-cream-100 shrink-0 ${
                    selectedImageIndex === idx
                      ? "border-sage-500 ring-2 ring-sage-200"
                      : "border-cream-300 opacity-70 hover:opacity-100"
                  }`}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img
                    src={img.url}
                    alt={img.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Main Hero Image */}
          <div className="flex-1 relative aspect-square rounded-3xl overflow-hidden bg-white border border-cream-300 shadow-subtle group">
            <img
              src={product.images[selectedImageIndex]?.url || product.images[0]?.url}
              alt={product.images[selectedImageIndex]?.alt || product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.isBestseller && (
                <span className="bg-[#292D29] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                  Bestseller
                </span>
              )}
              {discount > 0 && (
                <span className="bg-terracotta-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                  Save {discount}%
                </span>
              )}
            </div>

            {/* Wishlist Heart on PDP */}
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all ${
                inWishlist
                  ? "bg-white text-terracotta-500 shadow-md"
                  : "bg-white/80 text-charcoal-900/60 hover:text-terracotta-500 hover:bg-white"
              }`}
              aria-label={inWishlist ? "Remove from wishlist" : "Save to wishlist"}
            >
              <Heart
                className={`w-5 h-5 ${
                  inWishlist ? "fill-terracotta-500 stroke-terracotta-500" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* RIGHT: PRODUCT INFO & PURCHASE PANEL (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            {/* Age Tag & Category */}
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-sage-100 text-sage-700 text-xs font-bold px-3 py-1 rounded-full">
                Age: {product.ageLabel}
              </span>
              <span className="text-xs uppercase tracking-wider text-charcoal-900/50 font-semibold">
                {product.categoryName}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-charcoal-900 leading-tight">
              {product.name}
            </h1>

            {/* Reviews summary */}
            <div className="flex items-center gap-2 mt-2.5">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-charcoal-900">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-xs text-charcoal-900/50">
                ({product.reviewCount} verified parent reviews)
              </span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="p-4 rounded-2xl bg-cream-50 border border-cream-300 space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-3xl font-bold text-charcoal-900">
                {formatPrice(product.price)}
              </span>
              {product.mrp > product.price && (
                <span className="text-sm text-charcoal-900/40 line-through">
                  MRP {formatPrice(product.mrp)}
                </span>
              )}
            </div>
            <p className="text-xs text-sage-700 font-medium flex items-center gap-1.5">
              <span>Inclusive of all taxes</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-sage-600" />
                <span>Free Express Delivery on orders over ₹999</span>
              </span>
            </p>
          </div>

          {/* Short Description */}
          <p className="text-sm text-charcoal-900/80 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Quantity & Action Controls */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold text-charcoal-900 uppercase tracking-wider">
                Quantity:
              </span>
              <div className="flex items-center border border-cream-300 rounded-full bg-white px-2 py-1 shadow-sm">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-1 hover:text-sage-600 text-charcoal-900 transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-semibold text-charcoal-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))}
                  className="p-1 hover:text-sage-600 text-charcoal-900 transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Stock Indicator */}
              <div className="text-xs font-medium">
                {product.stockStatus === "in_stock" ? (
                  <span className="text-sage-600 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-sage-500 animate-pulse" />
                    In Stock ({product.stockCount} available)
                  </span>
                ) : product.stockStatus === "low_stock" ? (
                  <span className="text-amber-600 font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                    Only {product.stockCount} left in stock!
                  </span>
                ) : (
                  <span className="text-terracotta-500 font-semibold">Out of Stock</span>
                )}
              </div>
            </div>

            {/* Buttons */}
            <div className="space-y-2.5">
              <button
                onClick={handleAddToCart}
                disabled={product.stockStatus === "out_of_stock"}
                className={`w-full py-3.5 rounded-full font-medium text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-md ${
                  addedToast
                    ? "bg-sage-600 text-white"
                    : "bg-sage-500 hover:bg-sage-600 text-white"
                }`}
              >
                {addedToast ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add to Shopping Cart • {formatPrice(product.price * quantity)}</span>
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stockStatus === "out_of_stock"}
                className="w-full bg-white hover:bg-cream-100 text-charcoal-900 border border-cream-300 font-medium py-3 rounded-full text-sm transition-colors shadow-sm"
              >
                Buy Now (Instant Checkout)
              </button>
            </div>
          </div>

          {/* Quick Value Props */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-cream-300 text-center text-xs text-charcoal-900/70">
            <div className="p-2.5 rounded-xl bg-white border border-cream-300">
              <Trees className="w-4 h-4 text-sage-600 mx-auto mb-1" />
              <span>100% Solid Neem</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-cream-300">
              <ShieldCheck className="w-4 h-4 text-sage-600 mx-auto mb-1" />
              <span>BIS Certified</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-cream-300">
              <RotateCcw className="w-4 h-4 text-sage-600 mx-auto mb-1" />
              <span>Free 7-Day Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* DETAILED SPECIFICATIONS & PEDAGOGY TABS */}
      <div className="bg-white rounded-3xl border border-cream-300 shadow-subtle p-6 sm:p-10">
        <div className="flex border-b border-cream-300 gap-4 sm:gap-8 overflow-x-auto pb-1 text-sm font-semibold">
          <button
            onClick={() => setActiveTab("benefits")}
            className={`pb-3 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === "benefits"
                ? "border-sage-500 text-sage-600"
                : "border-transparent text-charcoal-900/60 hover:text-charcoal-900"
            }`}
          >
            Montessori Purpose & Learning
          </button>
          <button
            onClick={() => setActiveTab("materials")}
            className={`pb-3 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === "materials"
                ? "border-sage-500 text-sage-600"
                : "border-transparent text-charcoal-900/60 hover:text-charcoal-900"
            }`}
          >
            Sustainable Materials & Safety
          </button>
          <button
            onClick={() => setActiveTab("specs")}
            className={`pb-3 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === "specs"
                ? "border-sage-500 text-sage-600"
                : "border-transparent text-charcoal-900/60 hover:text-charcoal-900"
            }`}
          >
            Dimensions & Care
          </button>
        </div>

        <div className="pt-6">
          {activeTab === "benefits" && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <h3 className="font-serif text-lg font-bold text-charcoal-900 mb-2">
                  Pedagogical Intent
                </h3>
                <p className="text-sm text-charcoal-900/80 leading-relaxed">
                  {product.detailedDescription}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-sage-700 mb-3">
                  Developmental Milestones Nurtured:
                </h4>
                <ul className="space-y-2">
                  {product.learningBenefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-charcoal-900">
                      <Sparkles className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-sage-700 mb-3">
                  Design Features:
                </h4>
                <ul className="space-y-2">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-charcoal-900">
                      <Check className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === "materials" && (
            <div className="space-y-4 max-w-2xl text-sm">
              <div className="p-4 rounded-2xl bg-cream-50 border border-cream-300 space-y-1">
                <span className="text-xs font-bold text-charcoal-900/60 uppercase">Hardwood Origin</span>
                <p className="font-semibold text-charcoal-900">{product.materials.woodSpecies}</p>
                <p className="text-xs text-charcoal-900/70">
                  Harvested responsibly from pruned local agricultural groves. Naturally antimicrobial and splinter-resistant.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-cream-50 border border-cream-300 space-y-1">
                <span className="text-xs font-bold text-charcoal-900/60 uppercase">Paints & Sealant</span>
                <p className="font-semibold text-charcoal-900">{product.materials.finishType}</p>
                <p className="text-xs text-charcoal-900/70">
                  100% water-based organic plant dyes sealed with cold-pressed unbleached beeswax. Free of lead, cadmium, and VOCs.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-cream-50 border border-cream-300 space-y-1">
                <span className="text-xs font-bold text-charcoal-900/60 uppercase">Certified Safety Standards</span>
                <p className="font-semibold text-charcoal-900">{product.materials.safetyCompliance}</p>
              </div>
            </div>
          )}

          {activeTab === "specs" && (
            <div className="space-y-4 max-w-md text-sm">
              <div className="grid grid-cols-2 gap-4 py-2 border-b border-cream-300">
                <span className="text-charcoal-900/60">Dimensions:</span>
                <span className="font-semibold text-charcoal-900">
                  {product.dimensions.lengthCm} × {product.dimensions.widthCm} × {product.dimensions.heightCm} cm
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 py-2 border-b border-cream-300">
                <span className="text-charcoal-900/60">Product Weight:</span>
                <span className="font-semibold text-charcoal-900">{product.dimensions.weightGrams} grams</span>
              </div>
              <div className="grid grid-cols-2 gap-4 py-2 border-b border-cream-300">
                <span className="text-charcoal-900/60">Cleaning & Care:</span>
                <span className="text-xs text-charcoal-900/80">
                  Wipe gently with a clean, slightly damp cotton cloth. Never submerge in water or use bleach. Replenish natural sheen with a drop of coconut or olive oil once a year.
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6">
          <div className="flex justify-between items-baseline">
            <h2 className="font-serif text-2xl font-bold text-charcoal-900">
              Related Montessori Toys for This Stage
            </h2>
            <Link
              href="/shop"
              className="text-xs font-semibold text-sage-600 hover:text-sage-700 flex items-center gap-1"
            >
              <span>Explore All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
