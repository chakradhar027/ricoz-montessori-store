"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand.config";
import { SAMPLE_PRODUCTS } from "@/data/sample-products";
import { AGE_GROUPS, CATEGORIES } from "@/data/categories-and-ages";
import { ProductCard } from "@/components/products/product-card";
import {
  ArrowRight,
  ShieldCheck,
  Trees,
  Sparkles,
  Heart,
  Baby,
  Star,
  CheckCircle2,
  PackageCheck,
  BookOpen,
  Send,
} from "lucide-react";

export default function HomePage() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  const featuredProducts = SAMPLE_PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  const bestsellers = SAMPLE_PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes("@")) {
      setNewsletterError("Please enter a valid email address");
      return;
    }
    setNewsletterError("");
    setNewsletterSubmitted(true);
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F0] to-[#FAF7F0] pt-8 sm:pt-16 pb-12 sm:pb-20 border-b border-cream-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-sage-100 border border-sage-200 text-sage-700 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Heirloom Quality Montessori Toys</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-charcoal-900 tracking-tight leading-[1.15]">
                Calm Minds. Curious Hands.{" "}
                <span className="text-sage-600 block mt-1">100% Pure Wood.</span>
              </h1>

              <p className="text-base sm:text-lg text-charcoal-900/80 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Handcrafted from sustainable Indian neem and beechwood. Thoughtfully designed
                to nurture self-directed discovery, fine motor precision, and creative focus
                without noisy plastic distractions.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  href="/shop"
                  className="w-full sm:w-auto bg-sage-500 hover:bg-sage-600 text-white font-medium px-8 py-3.5 rounded-full flex items-center justify-center gap-2 transition-all duration-200 shadow-md hover:shadow-lg text-sm sm:text-base"
                >
                  <span>Explore All Wooden Toys</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="#subscriptions"
                  className="w-full sm:w-auto bg-white hover:bg-cream-200 text-charcoal-900 border border-cream-300 font-medium px-7 py-3.5 rounded-full flex items-center justify-center gap-2 transition-colors text-sm sm:text-base shadow-sm"
                >
                  <span>Montessori Play Kits</span>
                </Link>
              </div>

              {/* Quick Trust Badges */}
              <div className="pt-6 border-t border-cream-300/80 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-left">
                <div>
                  <span className="font-bold text-charcoal-900 text-sm block">100% Solid</span>
                  <span className="text-xs text-charcoal-900/60">Neem & Beech</span>
                </div>
                <div>
                  <span className="font-bold text-charcoal-900 text-sm block">Non-Toxic</span>
                  <span className="text-xs text-charcoal-900/60">Food-Safe Dyes</span>
                </div>
                <div>
                  <span className="font-bold text-charcoal-900 text-sm block">BIS Tested</span>
                  <span className="text-xs text-charcoal-900/60">Child Safety IS-9873</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] bg-cream-200">
                <img
                  src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1000&q=80"
                  alt="Child playing with wooden rainbow stacker on organic rug"
                  className="w-full h-full object-cover"
                />

                {/* Floating Highlight Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-cream-300 shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center text-sage-600 shrink-0">
                    <Baby className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-charcoal-900">
                      Calibrated for Milestones
                    </h4>
                    <p className="text-xs text-charcoal-900/70">
                      Zero flashing lights, zero batteries. Pure active learning.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY AGE SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-sage-600 block mb-2">
            Targeted Development
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-charcoal-900">
            Shop by Developmental Stage
          </h2>
          <p className="text-sm sm:text-base text-charcoal-900/70 mt-2">
            Every age group presents unique neurological milestones. Explore toys crafted specifically for your child&apos;s current developmental phase.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {AGE_GROUPS.map((age) => (
            <Link
              key={age.id}
              href={`/shop?age=${age.id}`}
              className="group p-4 sm:p-5 rounded-2xl bg-white border border-cream-300 hover:border-sage-500 shadow-subtle hover:shadow-hover transition-all duration-300 flex flex-col justify-between text-center"
            >
              <div>
                <span className="inline-block px-2.5 py-1 rounded-full text-xs font-bold text-sage-700 bg-sage-50 mb-3 group-hover:bg-sage-500 group-hover:text-white transition-colors">
                  {age.label}
                </span>
                <h3 className="font-serif text-sm sm:text-base font-bold text-charcoal-900 group-hover:text-sage-600 transition-colors">
                  {age.tagline.split("&")[0]}
                </h3>
              </div>
              <p className="text-[11px] text-charcoal-900/60 line-clamp-2 mt-2">
                {age.recommendedDescription}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 sm:mb-10 gap-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-sage-600 block mb-1">
              Curated Collections
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
              Explore Toys by Category
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs sm:text-sm font-semibold text-sage-600 hover:text-sage-700 flex items-center gap-1 transition-colors"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES.slice(0, 4).map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.id}`}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-cream-200 border border-cream-300 shadow-subtle hover:shadow-hover transition-all"
            >
              <img
                src={cat.imageUrl}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-900/20 to-transparent flex flex-col justify-end p-5 text-white">
                <span className="text-[11px] font-medium text-sage-200 uppercase tracking-wider">
                  {cat.itemCount} Handcrafted Toys
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-bold mt-0.5 group-hover:text-sage-200 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-white/80 line-clamp-1 mt-1">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 sm:mb-10 gap-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-sage-600 block mb-1">
              Handpicked by Educators
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
              Featured Montessori Toys
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs sm:text-sm font-semibold text-sage-600 hover:text-sage-700 flex items-center gap-1 transition-colors"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. WHY MONTESSORI & BENEFITS OF WOODEN TOYS */}
      <section id="about" className="bg-[#FAF4EB] py-16 sm:py-20 border-y border-cream-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-sage-600 block">
                The Science of Play
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-charcoal-900">
                Why Mindful Parents Choose Wooden Toys
              </h2>
              <p className="text-sm sm:text-base text-charcoal-900/80 leading-relaxed">
                Modern electronic toys do the playing *for* the child with flashing lights and loud sounds, often causing sensory overload. Montessori wooden toys are passive toys that require an **active mind**.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sage-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-charcoal-900">Self-Correcting Problem Solving</h4>
                    <p className="text-xs text-charcoal-900/70">Children observe their own errors without adult correction, instilling resilience and cognitive confidence.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sage-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-charcoal-900">Natural Sensory Tactility</h4>
                    <p className="text-xs text-charcoal-900/70">Solid wood offers organic weight, natural temperature, and rich grain textures that plastic can never replicate.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sage-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-charcoal-900">Safe, Organic & Heirloom Longevity</h4>
                    <p className="text-xs text-charcoal-900/70">Free of BPA, phthalates, and harsh heavy metals. Built to be passed down through generations.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-2xl border border-cream-300 shadow-subtle space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sage-50 flex items-center justify-center text-sage-600">
                  <Trees className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-charcoal-900">Solid Neem Wood</h3>
                <p className="text-xs text-charcoal-900/70 leading-relaxed">
                  Naturally antibacterial and highly durable. Perfectly safe for teething babies and toddlers.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-cream-300 shadow-subtle space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sage-50 flex items-center justify-center text-sage-600">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-charcoal-900">Organic Lacquers</h3>
                <p className="text-xs text-charcoal-900/70 leading-relaxed">
                  Dyed with natural vegetable extracts and sealed with pure food-grade cold-pressed beeswax.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-cream-300 shadow-subtle space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sage-50 flex items-center justify-center text-sage-600">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-charcoal-900">Milestone Guides</h3>
                <p className="text-xs text-charcoal-900/70 leading-relaxed">
                  Each set includes parent play guides explaining how to introduce the materials step-by-step.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BESTSELLERS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 sm:mb-10 gap-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-sage-600 block mb-1">
              Parent Favorites
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
              Most Loved Heirloom Toys
            </h2>
          </div>
          <Link
            href="/shop?sort=popularity"
            className="text-xs sm:text-sm font-semibold text-sage-600 hover:text-sage-700 flex items-center gap-1 transition-colors"
          >
            <span>View All Bestsellers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 7. SUBSCRIPTION PLAY KITS SPOTLIGHT */}
      <section id="subscriptions" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-cream-300 shadow-hover overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-12 lg:p-16">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-sage-100 text-sage-700 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Smarter Way to Play</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-charcoal-900 leading-tight">
                Montessori Developmental Play Kits, Delivered Every 2 Months
              </h2>

              <p className="text-sm sm:text-base text-charcoal-900/80 leading-relaxed">
                Take the guesswork out of child development. Receive a stage-matched box of 5 to 6 certified wooden toys precisely when your child is ready for their next developmental leap.
              </p>

              <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="flex items-center gap-2 font-medium text-charcoal-900">
                  <CheckCircle2 className="w-4 h-4 text-sage-600" />
                  <span>5-6 Handcrafted Toys per Box</span>
                </div>
                <div className="flex items-center gap-2 font-medium text-charcoal-900">
                  <CheckCircle2 className="w-4 h-4 text-sage-600" />
                  <span>Milestone Play Guide Included</span>
                </div>
                <div className="flex items-center gap-2 font-medium text-charcoal-900">
                  <CheckCircle2 className="w-4 h-4 text-sage-600" />
                  <span>Pause, Skip or Cancel Anytime</span>
                </div>
                <div className="flex items-center gap-2 font-medium text-charcoal-900">
                  <CheckCircle2 className="w-4 h-4 text-sage-600" />
                  <span>Free Express Delivery Always</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-baseline gap-4">
                <div>
                  <span className="text-xs text-charcoal-900/60 block">Plans starting at</span>
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
                    ₹2,499{" "}
                    <span className="text-xs font-normal text-charcoal-900/60">/ box</span>
                  </span>
                </div>
                <Link
                  href="/shop?category=montessori-learning"
                  className="bg-sage-500 hover:bg-sage-600 text-white font-medium px-8 py-3 rounded-full flex items-center justify-center gap-2 transition-colors text-sm shadow-sm"
                >
                  <span>Explore Play Kit Collections</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-cream-100 border border-cream-300">
                <img
                  src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=80"
                  alt="Montessori Play Kit Box with wooden shapes and puzzle"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PARENT TESTIMONIALS (Sample Content) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-sage-600 block mb-2">
            Trusted by Modern Families
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
            What Parents Say About Our Wooden Toys
          </h2>
          <p className="text-xs text-charcoal-900/50 mt-1">
            *Illustrative sample customer feedback for the Ricoz internship demonstration
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-cream-300 shadow-subtle flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                ))}
              </div>
              <p className="text-sm text-charcoal-900/80 leading-relaxed italic">
                &ldquo;The Solid Neem Sorter is exceptional. The wood feels smooth as silk, and my 18-month-old daughter spent 40 minutes quietly figuring out the shapes. You immediately notice the craftsmanship.&rdquo;
              </p>
            </div>
            <div className="pt-4 border-t border-cream-300 mt-4 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-charcoal-900">Priya S.</h4>
                <span className="text-[11px] text-charcoal-900/50">Mother to Reyansh (18m) • Bangalore</span>
              </div>
              <span className="text-[10px] bg-sage-50 text-sage-700 px-2 py-0.5 rounded font-semibold">
                Verified
              </span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-cream-300 shadow-subtle flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                ))}
              </div>
              <p className="text-sm text-charcoal-900/80 leading-relaxed italic">
                &ldquo;We replaced all flashing battery toys with the Rainbow Stacking Arch and Unit Blocks. Our playroom is so much calmer, and his imaginative creations get more intricate every single week.&rdquo;
              </p>
            </div>
            <div className="pt-4 border-t border-cream-300 mt-4 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-charcoal-900">Arjun M.</h4>
                <span className="text-[11px] text-charcoal-900/50">Father to Kabir (3y) • Mumbai</span>
              </div>
              <span className="text-[10px] bg-sage-50 text-sage-700 px-2 py-0.5 rounded font-semibold">
                Verified
              </span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-cream-300 shadow-subtle flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                ))}
              </div>
              <p className="text-sm text-charcoal-900/80 leading-relaxed italic">
                &ldquo;The Sensory Rattle Trio was the best gift for my niece. Knowing it is made from organic neem with food-grade beeswax meant her parents had zero worries when she teethed on it.&rdquo;
              </p>
            </div>
            <div className="pt-4 border-t border-cream-300 mt-4 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-charcoal-900">Ananya D.</h4>
                <span className="text-[11px] text-charcoal-900/50">Aunt to Maya (6m) • Hyderabad</span>
              </div>
              <span className="text-[10px] bg-sage-50 text-sage-700 px-2 py-0.5 rounded font-semibold">
                Verified
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER SUBSCRIPTION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#EFE8DD] rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto border border-cream-300">
          <div className="max-w-xl mx-auto space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-sage-700 block">
              Conscious Parenting Circle
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
              Join Our Montessori Circle & Get 10% Off
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-900/70">
              Subscribe for evidence-based developmental milestones, mindful play tips, and exclusive early access to heirloom wooden toy batches.
            </p>

            {newsletterSubmitted ? (
              <div className="bg-white p-4 rounded-2xl border border-sage-200 text-sage-700 text-sm font-semibold flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Thank you for subscribing! Your 10% welcome coupon is on its way.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="flex-1 px-4 py-3 rounded-full text-sm bg-white border border-cream-300 text-charcoal-900 placeholder:text-charcoal-900/40 focus:outline-none focus:border-sage-500"
                  />
                  <button
                    type="submit"
                    className="bg-sage-500 hover:bg-sage-600 text-white font-medium px-6 py-3 rounded-full text-sm transition-colors shadow-sm flex items-center justify-center gap-2 shrink-0"
                  >
                    <span>Subscribe</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
                {newsletterError && (
                  <p className="text-xs text-terracotta-500 font-medium">{newsletterError}</p>
                )}
              </form>
            )}

            <p className="text-[11px] text-charcoal-900/50 pt-1">
              No spam, ever. Unsubscribe with one click anytime.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
