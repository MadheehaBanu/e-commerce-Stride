export interface ProductColor {
  name: string;
  hex: string;
  images: string[];
}

export interface ProductSize {
  value: string;
  available: boolean;
}

export interface ProductSpecifications {
  material: string;
  weight: string;
  soleType: string;
  closure: string;
  style: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  gender: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  description: string;
  colors: ProductColor[];
  sizes: ProductSize[];
  features: string[];
  specifications: ProductSpecifications;
  badges: string[];
  isNew: boolean;
  onSale: boolean;
}

export interface Review {
  id: string;
  author: string;
  verified: boolean;
  rating: number;
  date: string;
  title: string;
  text: string;
  helpful: number;
  images: string[];
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  color: string;
  size: string;
  quantity: number;
  slug: string;
}

export interface FilterState {
  categories: string[];
  priceRange: [number, number];
  colors: string[];
  sizes: string[];
  minRating: number;
  sortBy: string;
}
