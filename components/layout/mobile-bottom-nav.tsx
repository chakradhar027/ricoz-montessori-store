"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { Home, Sparkles, ShoppingBag, Heart, User, Compass } from "lucide-react";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();
  const { totalWishlistItems } = useWishlist();

  const isHome = pathname === "/";
  const isShop = pathname.startsWith("/shop");
  const isWishlist = pathname.startsWith("/wishlist");
  const isAccount = pathname.startsWith("/account");

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-cream-300 shadow-lg px-2 py-1.5 flex items-center justify-around text-xs">
      {/* Home */}
      <Link
        href="/"
        className={`flex flex-col items-center py-1 px-3 rounded-xl transition-colors ${
          isHome ? "text-sage-600 font-semibold" : "text-charcoal-900/70"
        }`}
      >
        <Home className="w-5 h-5 mb-0.5" />
        <span>Home</span>
      </Link>

      {/* Shop */}
      <Link
        href="/shop"
        className={`flex flex-col items-center py-1 px-3 rounded-xl transition-colors ${
          isShop ? "text-sage-600 font-semibold" : "text-charcoal-900/70"
        }`}
      >
        <Compass className="w-5 h-5 mb-0.5" />
        <span>Shop</span>
      </Link>

      {/* Play Kits Subscription link */}
      <Link
        href="/#subscriptions"
        className="flex flex-col items-center py-1 px-3 rounded-xl text-charcoal-900/70 hover:text-sage-600 transition-colors"
      >
        <Sparkles className="w-5 h-5 mb-0.5 text-sage-500" />
        <span>Kits</span>
      </Link>

      {/* Wishlist */}
      <Link
        href="/wishlist"
        className={`relative flex flex-col items-center py-1 px-3 rounded-xl transition-colors ${
          isWishlist ? "text-terracotta-500 font-semibold" : "text-charcoal-900/70"
        }`}
      >
        <Heart className="w-5 h-5 mb-0.5" />
        {totalWishlistItems > 0 && (
          <span className="absolute top-1 right-2.5 w-3.5 h-3.5 bg-terracotta-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
            {totalWishlistItems}
          </span>
        )}
        <span>Wishlist</span>
      </Link>

      {/* Cart Trigger */}
      <button
        onClick={openCart}
        className="relative flex flex-col items-center py-1 px-3 rounded-xl text-charcoal-900/70 hover:text-sage-600 transition-colors"
      >
        <ShoppingBag className="w-5 h-5 mb-0.5" />
        {totalItems > 0 && (
          <span className="absolute top-1 right-2.5 w-3.5 h-3.5 bg-sage-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
            {totalItems}
          </span>
        )}
        <span>Cart</span>
      </button>
    </div>
  );
}
