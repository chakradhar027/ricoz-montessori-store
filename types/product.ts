export type AgeBracketId =
  | "0-6m"
  | "6-12m"
  | "1-2y"
  | "2-3y"
  | "3-4y"
  | "4-6y";

export type CategoryId =
  | "building-stacking"
  | "montessori-learning"
  | "shape-sorters"
  | "wooden-puzzles"
  | "fine-motor"
  | "pretend-play"
  | "sensory-grasping";

export interface AgeGroup {
  id: AgeBracketId;
  label: string;
  tagline: string;
  recommendedDescription: string;
  iconName?: string;
  accentBg: string;
}

export interface Category {
  id: CategoryId;
  name: string;
  slug: string;
  description: string;
  itemCount: number;
  imageUrl: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  isPrimary?: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  detailedDescription: string;
  price: number;        // Selling price in INR
  mrp: number;          // Maximum Retail Price in INR
  category: CategoryId;
  categoryName: string;
  ageGroup: AgeBracketId;
  ageLabel: string;
  images: ProductImage[];
  features: string[];
  learningBenefits: string[];
  materials: {
    woodSpecies: string;
    finishType: string;
    safetyCompliance: string;
  };
  dimensions: {
    lengthCm: number;
    widthCm: number;
    heightCm: number;
    weightGrams: number;
  };
  stockStatus: "in_stock" | "low_stock" | "out_of_stock";
  stockCount: number;
  rating: number;
  reviewCount: number;
  isFeatured?: boolean;
  isBestseller?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedBuyer: boolean;
  childAge?: string;
}

export interface FilterState {
  searchQuery: string;
  selectedCategories: CategoryId[];
  selectedAges: AgeBracketId[];
  priceRange: [number, number];
  inStockOnly: boolean;
  sortBy: "featured" | "price-asc" | "price-desc" | "newest" | "popularity";
}
