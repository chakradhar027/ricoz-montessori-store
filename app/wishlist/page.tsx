"use client";

import React from "react";
import Link from "next/link";
import { useWishlist } from "@/context/wishlist-context";
import { useCart } from "@/context/cart-context";
import { SAMPLE_PRODUCTS } from "@/data/sample-products";
import { ProductCard } from "@/components/products/product-card";
import { Heart, ShoppingBag, ArrowRight } from "lucide-react";

export default function WishlistPage() {
  const { wishlistIds, removeFromWishlist } = useWishlist();
  const { addItem } = useCart();

  const savedProducts = SAMPLE_PRODUCTS.filter((p) =>
    wishlistIds.includes(p.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div>
        <div className="text-xs text-charcoal-900/50 mb-1">
          <span>Home</span> &nbsp;/&nbsp; <strong className="text-charcoal-900">Wishlist</strong>
        </div>
        <div className="flex justify-between items-baseline border-b border-cream-300 pb-4">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-900">
            My Saved Wooden Toys ({savedProducts.length})
          </h1>
          {savedProducts.length > 0 && (
            <button
              onClick={() => {
                savedProducts.forEach((p) => addItem(p, 1));
              }}
              className="text-xs font-semibold text-sage-600 hover:text-sage-700 transition-colors"
            >
              Move All to Cart
            </button>
          )}
        </div>
      </div>

      {savedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        /* Empty Wishlist State */
        <div className="bg-white rounded-3xl border border-cream-300 p-12 text-center space-y-4 shadow-subtle max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-cream-100 flex items-center justify-center mx-auto text-terracotta-500">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-charcoal-900">
            Your Wishlist is Empty
          </h2>
          <p className="text-sm text-charcoal-900/70">
            Save your favorite handcrafted Montessori toys here while you curate the perfect developmental play space.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-sage-500 hover:bg-sage-600 text-white font-medium px-7 py-3 rounded-full text-xs transition-colors shadow-sm"
          >
            <span>Explore Wooden Toys</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
