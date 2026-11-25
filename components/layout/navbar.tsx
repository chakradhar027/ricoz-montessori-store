"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BRAND_CONFIG } from "@/config/brand.config";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { AGE_GROUPS, CATEGORIES } from "@/data/categories-and-ages";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
  Sparkles,
} from "lucide-react";

export function Navbar() {
  const router = useRouter();
  const { totalItems, openCart } = useCart();
  const { totalWishlistItems } = useWishlist();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [ageMenuOpen, setAgeMenuOpen] = useState(false);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-cream-300 transition-shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 -ml-2 text-charcoal-900 rounded-md hover:bg-cream-200 transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {/* Brand Logo */}
          <div className="flex-1 lg:flex-none flex justify-center lg:justify-start">
            <Link href="/" className="flex flex-col items-center lg:items-start group">
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-charcoal-900 group-hover:text-sage-600 transition-colors">
                {BRAND_CONFIG.name}
              </span>
              <span className="text-[10px] font-sans tracking-widest uppercase text-sage-600 font-semibold -mt-1 hidden sm:block">
                Montessori Wooden Toys
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-charcoal-900 hover:text-sage-600 transition-colors"
            >
              Home
            </Link>

            {/* Shop All */}
            <Link
              href="/shop"
              className="text-sm font-medium text-charcoal-900 hover:text-sage-600 transition-colors"
            >
              Shop All
            </Link>

            {/* Shop By Age Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setAgeMenuOpen(true)}
              onMouseLeave={() => setAgeMenuOpen(false)}
            >
              <button
                className="flex items-center gap-1 text-sm font-medium text-charcoal-900 hover:text-sage-600 transition-colors py-2"
                onClick={() => setAgeMenuOpen(!ageMenuOpen)}
              >
                <span>Shop by Age</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform" />
              </button>

              {ageMenuOpen && (
                <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-xl border border-cream-300 py-3 px-2 transition-all">
                  <div className="text-[11px] font-semibold text-charcoal-900/40 uppercase tracking-wider px-3 pb-2">
                    Developmental Milestones
                  </div>
                  {AGE_GROUPS.map((age) => (
                    <Link
                      key={age.id}
                      href={`/shop?age=${age.id}`}
                      onClick={() => setAgeMenuOpen(false)}
                      className="block px-3 py-2 rounded-xl text-sm font-medium text-charcoal-900 hover:bg-cream-100 hover:text-sage-600 transition-colors"
                    >
                      <div className="flex justify-between items-center">
                        <span>{age.label}</span>
                        <span className="text-[11px] text-charcoal-900/50 font-normal">
                          {age.tagline.split("&")[0]}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Shop By Category Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCategoryMenuOpen(true)}
              onMouseLeave={() => setCategoryMenuOpen(false)}
            >
              <button
                className="flex items-center gap-1 text-sm font-medium text-charcoal-900 hover:text-sage-600 transition-colors py-2"
                onClick={() => setCategoryMenuOpen(!categoryMenuOpen)}
              >
                <span>Categories</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform" />
              </button>

              {categoryMenuOpen && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-cream-300 py-3 px-2 transition-all">
                  <div className="text-[11px] font-semibold text-charcoal-900/40 uppercase tracking-wider px-3 pb-2">
                    Toy Categories
                  </div>
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/shop?category=${cat.id}`}
                      onClick={() => setCategoryMenuOpen(false)}
                      className="block px-3 py-2 rounded-xl text-sm font-medium text-charcoal-900 hover:bg-cream-100 hover:text-sage-600 transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* About & Subscription */}
            <Link
              href="/#about"
              className="text-sm font-medium text-charcoal-900 hover:text-sage-600 transition-colors"
            >
              About
            </Link>
            <Link
              href="/#subscriptions"
              className="text-sm font-medium text-sage-600 hover:text-sage-700 flex items-center gap-1 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Play Kits</span>
            </Link>
          </nav>

          {/* Action Icons (Search, Wishlist, Cart, Account) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-full text-charcoal-900 hover:bg-cream-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
              aria-label="Search toys"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Icon */}
            <Link
              href="/wishlist"
              className="relative p-2 rounded-full text-charcoal-900 hover:bg-cream-200 transition-colors hidden sm:flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
              aria-label="View wishlist"
            >
              <Heart className="w-5 h-5" />
              {totalWishlistItems > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-terracotta-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalWishlistItems}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <button
              onClick={openCart}
              className="relative p-2 rounded-full text-charcoal-900 hover:bg-cream-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
              aria-label="Open shopping cart"
            >
              <ShoppingBag className="w-5 h-5 text-charcoal-900" />
              {totalItems > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-sage-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Customer Account */}
            <Link
              href="/account"
              className="p-2 rounded-full text-charcoal-900 hover:bg-cream-200 transition-colors hidden md:flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
              aria-label="Customer account"
              title="Customer Account"
            >
              <User className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Expandable Search Input Bar */}
        {searchOpen && (
          <div className="py-3 px-2 border-t border-cream-300 animate-fadeIn">
            <form onSubmit={handleSearchSubmit} className="relative max-w-xl mx-auto flex items-center">
              <Search className="absolute left-4 w-4 h-4 text-charcoal-900/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search wooden puzzles, stackers, neem shape sorter..."
                className="w-full pl-11 pr-24 py-2.5 rounded-full bg-white border border-cream-300 text-sm text-charcoal-900 placeholder:text-charcoal-900/40 focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500"
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-1.5 bg-sage-500 hover:bg-sage-600 text-white text-xs font-medium px-4 py-1.5 rounded-full transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-charcoal-900/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="fixed inset-y-0 left-0 w-4/5 max-w-xs bg-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-cream-300">
                <span className="font-serif text-xl font-bold text-charcoal-900">
                  {BRAND_CONFIG.name}
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-full text-charcoal-900/60 hover:text-charcoal-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Links */}
              <div className="py-4 space-y-3">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-base font-medium text-charcoal-900 hover:text-sage-600"
                >
                  Home
                </Link>
                <Link
                  href="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-base font-medium text-charcoal-900 hover:text-sage-600"
                >
                  All Wooden Toys
                </Link>

                <div className="pt-2 pb-1 text-xs font-semibold uppercase text-charcoal-900/40 tracking-wider">
                  Browse by Age
                </div>
                {AGE_GROUPS.map((age) => (
                  <Link
                    key={age.id}
                    href={`/shop?age=${age.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 pl-2 text-sm text-charcoal-800 hover:text-sage-600"
                  >
                    {age.label} ({age.tagline})
                  </Link>
                ))}

                <div className="pt-4 pb-1 text-xs font-semibold uppercase text-charcoal-900/40 tracking-wider">
                  Browse Categories
                </div>
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/shop?category=${cat.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 pl-2 text-sm text-charcoal-800 hover:text-sage-600"
                  >
                    {cat.name}
                  </Link>
                ))}

                <div className="pt-4 border-t border-cream-300">
                  <Link
                    href="/wishlist"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 py-2 text-sm font-medium text-charcoal-900"
                  >
                    <Heart className="w-4 h-4 text-terracotta-500" />
                    <span>Wishlist ({totalWishlistItems})</span>
                  </Link>
                  <Link
                    href="/#about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-sm font-medium text-charcoal-900"
                  >
                    About Brand & Wood
                  </Link>
                  <Link
                    href="/account"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 py-2 text-sm font-medium text-charcoal-900"
                  >
                    <User className="w-4 h-4 text-sage-600" />
                    <span>My Account</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-cream-300 text-xs text-charcoal-900/60">
              <p>{BRAND_CONFIG.disclaimer}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
