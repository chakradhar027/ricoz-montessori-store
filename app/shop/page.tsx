"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SAMPLE_PRODUCTS } from "@/data/sample-products";
import { CATEGORIES, AGE_GROUPS } from "@/data/categories-and-ages";
import { ProductCard } from "@/components/products/product-card";
import { CategoryId, AgeBracketId } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import {
  Filter,
  SlidersHorizontal,
  X,
  RotateCcw,
  Search,
  ChevronDown,
  ShoppingBag,
} from "lucide-react";

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Read initial query params
  const initialSearch = searchParams.get("q") || "";
  const initialCategory = (searchParams.get("category") as CategoryId) || null;
  const initialAge = (searchParams.get("age") as AgeBracketId) || null;
  const initialSort = searchParams.get("sort") || "featured";

  // Filter States
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategories, setSelectedCategories] = useState<CategoryId[]>(
    initialCategory ? [initialCategory] : []
  );
  const [selectedAges, setSelectedAges] = useState<AgeBracketId[]>(
    initialAge ? [initialAge] : []
  );
  const [maxPrice, setMaxPrice] = useState<number>(3500);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>(initialSort);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  // Sync state if URL query params change
  useEffect(() => {
    const q = searchParams.get("q");
    if (q !== null) setSearchQuery(q);

    const cat = searchParams.get("category") as CategoryId;
    if (cat && !selectedCategories.includes(cat)) {
      setSelectedCategories([cat]);
    }

    const age = searchParams.get("age") as AgeBracketId;
    if (age && !selectedAges.includes(age)) {
      setSelectedAges([age]);
    }

    const sort = searchParams.get("sort");
    if (sort) setSortBy(sort);
  }, [searchParams]);

  // Category Toggle
  const toggleCategory = (catId: CategoryId) => {
    setSelectedCategories((prev) =>
      prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
    );
  };

  // Age Toggle
  const toggleAge = (ageId: AgeBracketId) => {
    setSelectedAges((prev) =>
      prev.includes(ageId) ? prev.filter((id) => id !== ageId) : [...prev, ageId]
    );
  };

  // Clear all filters
  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedAges([]);
    setMaxPrice(3500);
    setInStockOnly(false);
    setSortBy("featured");
    router.push("/shop");
  };

  // Filter and Sort Engine
  const filteredProducts = useMemo(() => {
    return SAMPLE_PRODUCTS.filter((product) => {
      // Search matching (Title, Description, Category, Keywords)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesDesc = product.shortDescription.toLowerCase().includes(query);
        const matchesCategory = product.categoryName.toLowerCase().includes(query);
        const matchesWood = product.materials.woodSpecies.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesCategory && !matchesWood) {
          return false;
        }
      }

      // Category matching
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.category)
      ) {
        return false;
      }

      // Age matching
      if (selectedAges.length > 0 && !selectedAges.includes(product.ageGroup)) {
        return false;
      }

      // Price matching
      if (product.price > maxPrice) {
        return false;
      }

      // In stock toggle
      if (inStockOnly && product.stockStatus === "out_of_stock") {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "popularity") return b.reviewCount - a.reviewCount;
      if (sortBy === "newest") return b.id.localeCompare(a.id);
      // default: featured
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [
    searchQuery,
    selectedCategories,
    selectedAges,
    maxPrice,
    inStockOnly,
    sortBy,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategories.length > 0 ||
    selectedAges.length > 0 ||
    maxPrice < 3500 ||
    inStockOnly;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb Header */}
      <div className="mb-6">
        <div className="text-xs text-charcoal-900/50 mb-2">
          <span>Home</span> &nbsp;/&nbsp; <strong className="text-charcoal-900">Shop Wooden Toys</strong>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-cream-300 pb-6">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-900">
              Montessori Wooden Toys
            </h1>
            <p className="text-sm text-charcoal-900/70 mt-1">
              Explore self-correcting, non-toxic educational toys crafted for open-ended child discovery.
            </p>
          </div>

          {/* Top Sort & Filter Trigger Bar */}
          <div className="flex items-center gap-3">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-white border border-cream-300 text-charcoal-900 px-4 py-2.5 rounded-full text-xs font-semibold shadow-sm"
            >
              <SlidersHorizontal className="w-4 h-4 text-sage-600" />
              <span>Filters {hasActiveFilters && "• Active"}</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-charcoal-900/60 hidden sm:inline">Sort by:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-cream-300 rounded-full px-4 py-2 pr-9 text-xs font-medium text-charcoal-900 focus:outline-none focus:border-sage-500 shadow-sm cursor-pointer"
                >
                  <option value="featured">Featured / Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="popularity">Most Popular / Reviews</option>
                  <option value="newest">Newest Arrivals</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-charcoal-900/50 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid & Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* DESKTOP FILTER SIDEBAR */}
        <aside className="hidden lg:block bg-white p-6 rounded-2xl border border-cream-300 shadow-subtle space-y-6 sticky top-28">
          <div className="flex items-center justify-between pb-3 border-b border-cream-300">
            <div className="flex items-center gap-2 font-serif font-bold text-lg text-charcoal-900">
              <SlidersHorizontal className="w-4 h-4 text-sage-600" />
              <span>Filter Catalog</span>
            </div>
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-xs text-sage-600 hover:text-sage-700 font-semibold flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Search within catalog */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/60 block mb-2">
              Keyword Search
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-charcoal-900/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Neem, sorter, puzzle..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl text-charcoal-900 focus:outline-none focus:border-sage-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-charcoal-900/40 hover:text-charcoal-900"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Filter by Age Group */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/60 block mb-2.5">
              Age Range
            </label>
            <div className="space-y-1.5">
              {AGE_GROUPS.map((age) => (
                <label
                  key={age.id}
                  className="flex items-center justify-between text-xs text-charcoal-900 hover:text-sage-600 cursor-pointer select-none py-1"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedAges.includes(age.id)}
                      onChange={() => toggleAge(age.id)}
                      className="rounded border-cream-300 text-sage-600 focus:ring-sage-500 cursor-pointer"
                    />
                    <span>{age.label}</span>
                  </div>
                  <span className="text-[10px] text-charcoal-900/40">
                    {SAMPLE_PRODUCTS.filter((p) => p.ageGroup === age.id).length}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Filter by Category */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/60 block mb-2.5">
              Categories
            </label>
            <div className="space-y-1.5">
              {CATEGORIES.map((cat) => (
                <label
                  key={cat.id}
                  className="flex items-center justify-between text-xs text-charcoal-900 hover:text-sage-600 cursor-pointer select-none py-1"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat.id)}
                      onChange={() => toggleCategory(cat.id)}
                      className="rounded border-cream-300 text-sage-600 focus:ring-sage-500 cursor-pointer"
                    />
                    <span>{cat.name}</span>
                  </div>
                  <span className="text-[10px] text-charcoal-900/40">
                    {SAMPLE_PRODUCTS.filter((p) => p.category === cat.id).length}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Filter by Max Price */}
          <div>
            <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-charcoal-900/60 mb-2">
              <span>Max Price</span>
              <span className="text-charcoal-900 font-bold">{formatPrice(maxPrice)}</span>
            </div>
            <input
              type="range"
              min="700"
              max="3500"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-sage-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-charcoal-900/40 mt-1">
              <span>₹700</span>
              <span>₹3,500</span>
            </div>
          </div>

          {/* In Stock Only Toggle */}
          <div className="pt-2 border-t border-cream-300">
            <label className="flex items-center justify-between text-xs font-medium text-charcoal-900 cursor-pointer">
              <span>In-Stock Only</span>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded border-cream-300 text-sage-600 focus:ring-sage-500 cursor-pointer"
              />
            </label>
          </div>
        </aside>

        {/* PRODUCT GRID CONTAINER */}
        <div className="lg:col-span-3 space-y-6">
          {/* Active Filter Chips */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-charcoal-900/50">Active Filters:</span>
              {searchQuery && (
                <span className="inline-flex items-center gap-1 bg-cream-200 text-charcoal-900 px-3 py-1 rounded-full font-medium">
                  Search: &ldquo;{searchQuery}&rdquo;
                  <button onClick={() => setSearchQuery("")}>
                    <X className="w-3 h-3 hover:text-terracotta-500" />
                  </button>
                </span>
              )}
              {selectedAges.map((ageId) => (
                <span
                  key={ageId}
                  className="inline-flex items-center gap-1 bg-sage-100 text-sage-800 px-3 py-1 rounded-full font-medium"
                >
                  Age: {AGE_GROUPS.find((a) => a.id === ageId)?.label}
                  <button onClick={() => toggleAge(ageId)}>
                    <X className="w-3 h-3 hover:text-terracotta-500" />
                  </button>
                </span>
              ))}
              {selectedCategories.map((catId) => (
                <span
                  key={catId}
                  className="inline-flex items-center gap-1 bg-cream-200 text-charcoal-900 px-3 py-1 rounded-full font-medium"
                >
                  {CATEGORIES.find((c) => c.id === catId)?.name}
                  <button onClick={() => toggleCategory(catId)}>
                    <X className="w-3 h-3 hover:text-terracotta-500" />
                  </button>
                </span>
              ))}
              {maxPrice < 3500 && (
                <span className="inline-flex items-center gap-1 bg-cream-200 text-charcoal-900 px-3 py-1 rounded-full font-medium">
                  Under {formatPrice(maxPrice)}
                  <button onClick={() => setMaxPrice(3500)}>
                    <X className="w-3 h-3 hover:text-terracotta-500" />
                  </button>
                </span>
              )}
              {inStockOnly && (
                <span className="inline-flex items-center gap-1 bg-cream-200 text-charcoal-900 px-3 py-1 rounded-full font-medium">
                  In-Stock Only
                  <button onClick={() => setInStockOnly(false)}>
                    <X className="w-3 h-3 hover:text-terracotta-500" />
                  </button>
                </span>
              )}
              <button
                onClick={resetFilters}
                className="text-sage-600 hover:text-sage-700 underline ml-2 font-medium"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Results Count Banner */}
          <div className="flex items-center justify-between text-xs text-charcoal-900/60">
            <span>
              Showing <strong className="text-charcoal-900">{filteredProducts.length}</strong> of{" "}
              {SAMPLE_PRODUCTS.length} wooden toys
            </span>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="bg-white rounded-3xl border border-cream-300 p-12 text-center space-y-4 shadow-subtle">
              <div className="w-16 h-16 rounded-full bg-cream-100 flex items-center justify-center mx-auto text-sage-600">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-xl font-bold text-charcoal-900">
                No wooden toys found
              </h3>
              <p className="text-sm text-charcoal-900/70 max-w-sm mx-auto">
                We couldn&apos;t find any toys matching your active filter criteria. Try resetting or adjusting your search term.
              </p>
              <button
                onClick={resetFilters}
                className="bg-sage-500 hover:bg-sage-600 text-white font-medium px-6 py-2.5 rounded-full text-xs transition-colors shadow-sm inline-flex items-center gap-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE FILTER MODAL / DRAWER */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-charcoal-900/40 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-cream-300">
                <h3 className="font-serif text-lg font-bold text-charcoal-900">
                  Filters & Sorting
                </h3>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 rounded-full text-charcoal-900/60"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Filter Sections */}
              <div className="py-4 space-y-6">
                {/* Age */}
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/60 mb-2">
                    Age Group
                  </h4>
                  <div className="space-y-2">
                    {AGE_GROUPS.map((age) => (
                      <label key={age.id} className="flex items-center gap-2 text-sm text-charcoal-900">
                        <input
                          type="checkbox"
                          checked={selectedAges.includes(age.id)}
                          onChange={() => toggleAge(age.id)}
                          className="rounded text-sage-600"
                        />
                        <span>{age.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Categories */}
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/60 mb-2">
                    Categories
                  </h4>
                  <div className="space-y-2">
                    {CATEGORIES.map((cat) => (
                      <label key={cat.id} className="flex items-center gap-2 text-sm text-charcoal-900">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat.id)}
                          onChange={() => toggleCategory(cat.id)}
                          className="rounded text-sage-600"
                        />
                        <span>{cat.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Slider */}
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/60 mb-2">
                    Max Price: {formatPrice(maxPrice)}
                  </h4>
                  <input
                    type="range"
                    min="700"
                    max="3500"
                    step="100"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-sage-500"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-cream-300 space-y-2">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full bg-sage-500 hover:bg-sage-600 text-white font-medium py-3 rounded-full text-sm transition-colors"
              >
                Apply Filters ({filteredProducts.length} Toys)
              </button>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="w-full bg-cream-100 hover:bg-cream-200 text-charcoal-900 py-2.5 rounded-full text-xs font-medium transition-colors"
                >
                  Reset All Filters
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading catalog...</div>}>
      <ShopContent />
    </Suspense>
  );
}
