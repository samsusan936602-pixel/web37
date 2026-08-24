export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
  sku: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  variants: ProductVariant[];
  features: string[];
  sourceUrl?: string;
}

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface Category {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
}
