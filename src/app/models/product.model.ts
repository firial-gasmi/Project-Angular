export interface Product {
  id: number;
  name: string;
  image: string;
  character: string;
  characterAr: string;
  price: number;
  originalPrice?: number;
  description: string;
  sizes: string[];
  colors: string[];
  emoji: string;
  badge?: string;
  inStock: boolean;
  rating: number;
  reviews: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}
