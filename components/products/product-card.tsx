"use client";

import React from "react";
import Link from "next/link";
import { Product } from "@/types/product";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { Heart, ShoppingBag, Star, Check } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);
  const discount = calculateDiscount(product.price, product.mrp);

  const [addedRecently, setAddedRecently] = React.useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.stockStatus === "out_of_stock") return;
    addItem(product, 1);
    setAddedRecently(true);
    setTimeout(() => setAddedRecently(false), 1500);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div className="group relative bg-white rounded-2xl border border-cream-300 overflow-hidden shadow-subtle hover:shadow-hover transition-all duration-300 flex flex-col justify-between">
      {/* Top Image Container */}
      <div className="relative aspect-square w-full bg-[#FAF7F0] overflow-hidden">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
          {product.isBestseller && (
            <span className="bg-[#292D29] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
              Bestseller
            </span>
          )}
          {discount > 0 && (
            <span className="bg-terracotta-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
              Save {discount}%
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 ${
            inWishlist
              ? "bg-white text-terracotta-500 shadow-sm"
              : "bg-white/80 text-charcoal-900/60 hover:text-terracotta-500 hover:bg-white"
          }`}
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
          title={inWishlist ? "Saved in wishlist" : "Save to wishlist"}
        >
          <Heart
            className={`w-4 h-4 transition-transform group-hover:scale-105 ${
              inWishlist ? "fill-terracotta-500 stroke-terracotta-500" : ""
            }`}
          />
        </button>

        {/* Product Image Link */}
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]?.url || "/placeholder-toy.jpg"}
            alt={product.images[0]?.alt || product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </Link>

        {/* Age Indicator Pill */}
        <div className="absolute bottom-3 left-3 z-10 bg-white/90 backdrop-blur-md text-charcoal-900 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-cream-300">
          Age: {product.ageLabel}
        </div>
      </div>

      {/* Details Container */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-charcoal-900/60 mb-1.5">
            <span className="uppercase tracking-wider font-semibold text-[10px] text-sage-600">
              {product.categoryName}
            </span>
            <div className="flex items-center gap-1 font-medium">
              <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-charcoal-900/40">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <Link href={`/product/${product.slug}`} className="block group-hover:text-sage-600 transition-colors">
            <h3 className="font-serif text-base font-bold text-charcoal-900 line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* Short Description */}
          <p className="text-xs text-charcoal-900/70 line-clamp-2 mt-1 mb-3">
            {product.shortDescription}
          </p>
        </div>

        {/* Price & Action Row */}
        <div className="pt-3 border-t border-cream-300 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base sm:text-lg font-bold text-charcoal-900">
                {formatPrice(product.price)}
              </span>
              {product.mrp > product.price && (
                <span className="text-xs text-charcoal-900/40 line-through">
                  {formatPrice(product.mrp)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-charcoal-900/50 block">
              Incl. all taxes
            </span>
          </div>

          {/* Add to Cart Button */}
          {product.stockStatus === "out_of_stock" ? (
            <button
              disabled
              className="text-xs font-semibold px-3 py-2 rounded-full bg-cream-200 text-charcoal-900/40 cursor-not-allowed"
            >
              Out of stock
            </button>
          ) : (
            <button
              onClick={handleQuickAdd}
              className={`text-xs font-medium px-3.5 py-2 rounded-full flex items-center gap-1.5 transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 ${
                addedRecently
                  ? "bg-sage-600 text-white"
                  : "bg-sage-500 hover:bg-sage-600 text-white"
              }`}
              title="Add to shopping cart"
              aria-label={`Add ${product.name} to cart`}
            >
              {addedRecently ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Quick Add</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
