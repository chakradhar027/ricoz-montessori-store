import React from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand.config";
import { AGE_GROUPS, CATEGORIES } from "@/data/categories-and-ages";
import { Heart, ShieldCheck, Sparkles, Trees, Truck, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#292D29] text-[#FAF7F0] mt-auto border-t border-charcoal-800">
      {/* Trust Badges Strip */}
      <div className="border-b border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
              <Trees className="w-6 h-6 text-sage-200 mb-2" />
              <h4 className="text-sm font-semibold">100% Solid Wood</h4>
              <p className="text-xs text-white/60 mt-0.5">Sustainably harvested Neem & Beech</p>
            </div>
            <div className="flex flex-col items-center">
              <ShieldCheck className="w-6 h-6 text-sage-200 mb-2" />
              <h4 className="text-sm font-semibold">Non-Toxic Dyes</h4>
              <p className="text-xs text-white/60 mt-0.5">Natural vegetable pigments & wax</p>
            </div>
            <div className="flex flex-col items-center">
              <Truck className="w-6 h-6 text-sage-200 mb-2" />
              <h4 className="text-sm font-semibold">Free Express Shipping</h4>
              <p className="text-xs text-white/60 mt-0.5">On all orders over ₹999 in India</p>
            </div>
            <div className="flex flex-col items-center">
              <Sparkles className="w-6 h-6 text-sage-200 mb-2" />
              <h4 className="text-sm font-semibold">Montessori Certified</h4>
              <p className="text-xs text-white/60 mt-0.5">Designed for natural child exploration</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <span className="font-serif text-2xl font-bold tracking-tight text-white block">
              {BRAND_CONFIG.name}
            </span>
            <p className="text-sm text-white/70 max-w-sm leading-relaxed">
              {BRAND_CONFIG.shortDescription}
            </p>
            <div className="text-xs text-white/60 pt-2 space-y-1.5">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-sage-300 shrink-0" />
                <span>{BRAND_CONFIG.contact.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sage-300 shrink-0" />
                <span>{BRAND_CONFIG.contact.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sage-300 shrink-0" />
                <span>{BRAND_CONFIG.contact.phone}</span>
              </p>
            </div>
          </div>

          {/* Shop by Age */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-sage-200 mb-4">
              Shop by Age
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              {AGE_GROUPS.map((age) => (
                <li key={age.id}>
                  <Link
                    href={`/shop?age=${age.id}`}
                    className="hover:text-white transition-colors"
                  >
                    {age.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-sage-200 mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/shop?category=${cat.id}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care & Policies */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-sage-200 mb-4">
              Care & Policies
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">
                  Our Wooden Heritage
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-white transition-colors">
                  Common FAQs
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition-colors">
                  View Cart
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-white transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors text-xs text-white/40">
                  Staff / Admin Access
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.</p>
          <p className="text-center sm:text-right max-w-md">
            {BRAND_CONFIG.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
