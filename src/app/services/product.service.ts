import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product, CartItem } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Ommi Fadhila Hoodie',
      character: 'Ommi Fadhila',
      characterAr: 'أمي فضيلة',
      price: 89,
      originalPrice: 110,
      description: 'The iconic matriarch of Choufli Hall! This cozy hoodie features Ommi Saloua\'s legendary portrait with her signature headscarf and warm smile. Perfect for fans of her timeless wisdom and hilarious one-liners.',
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Olive Green', 'Sand Beige', 'Burnt Orange'],
      image: 'assets/images/omi-fadhila.png',
      emoji:'',
      badge: 'Best Seller',
      inStock: true,
      rating: 4.9,
      reviews: 312
    },
    {
      id: 2,
      name: 'Sbouai Hoodie',
      character: 'Sbouai',
      characterAr: 'سبوعي',
      price: 85,
      description: 'Show your love for the mischievous youngest son! Bold graphic print with Sghayyar\'s cheeky grin and catchphrases embroidered on the sleeve. A fan favorite for the playful spirit.',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['Navy Blue', 'Charcoal', 'Red'],
      image: 'assets/images/sbouai.png',
      emoji:'',
      badge: 'New',
      inStock: true,
      rating: 4.7,
      reviews: 198
    },
    {
      id: 3,
      name: 'Jannet Hoodie',
      character: 'Jannet',
      characterAr: 'جنات',
      price: 85,
      description: 'The lovable neighbor Bchir deserves his own hoodie! Featuring his classic surprised expression and iconic dialogue quotes. Wear the spirit of the most memorable secondary character.',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Dusty Rose', 'Cream', 'Forest Green'],
      image: 'assets/images/jannet.png',
      emoji:'',
      inStock: true,
      rating: 4.6,
      reviews: 145
    },
    {
      id: 4,
      name: 'Azza Hoodie',
      character: 'Azza',
      characterAr: 'عزة',
      price: 89,
      originalPrice: 99,
      description: 'Elegant and bold just like Kmar! This premium hoodie captures her dramatic flair with an artistic portrait and gold accent embroidery. For fans of her iconic fashion and unforgettable scenes.',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['Deep Purple', 'Gold', 'Black'],
      image: 'assets/images/azza.png',
      emoji:'',
      badge: 'Limited',
      inStock: true,
      rating: 4.8,
      reviews: 227
    },
    {
      id: 5,
      name: 'Slimen Hoodie',
      character: 'Slimen',
      characterAr: 'سليمان',
      price: 85,
      description: 'The responsible eldest son gets his tribute! Clean minimalist design with Hedi\'s portrait and his signature serious look. A hoodie for those who appreciate calm wisdom in a chaotic household.',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Slate Blue', 'Off-White', 'Taupe'],
      image: 'assets/images/slimen.png',
      emoji:'',
      inStock: true,
      rating: 4.5,
      reviews: 132
    },
    {
      id: 6,
      name: 'Full Cast Hoodie',
      character: 'All Characters',
      characterAr: 'كل الشخصيات',
      price: 99,
      originalPrice: 129,
      description: 'The ultimate Choufli Hall collector piece! All beloved characters together on one epic oversized hoodie. Ommi Saloua, Sghayyar, Bchir, Kmar, Hedi — the whole family! Perfect for the ultimate fan.',
      sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
      colors: ['Black', 'Dark Navy', 'Graphite'],
      image:'assets/images/full-cast.png',
      emoji:'',
      badge: 'Fan Favorite',
      inStock: true,
      rating: 5.0,
      reviews: 489
    }
  ];

  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cartSubject.asObservable();

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  addToCart(item: CartItem): void {
    const current = this.cartSubject.getValue();
    const existing = current.find(
      i => i.product.id === item.product.id &&
           i.selectedSize === item.selectedSize &&
           i.selectedColor === item.selectedColor
    );
    if (existing) {
      existing.quantity += item.quantity;
      this.cartSubject.next([...current]);
    } else {
      this.cartSubject.next([...current, { ...item }]);
    }
  }

  removeFromCart(index: number): void {
    const current = this.cartSubject.getValue();
    current.splice(index, 1);
    this.cartSubject.next([...current]);
  }

  updateQuantity(index: number, quantity: number): void {
    const current = this.cartSubject.getValue();
    if (quantity <= 0) {
      this.removeFromCart(index);
    } else {
      current[index].quantity = quantity;
      this.cartSubject.next([...current]);
    }
  }

  getCartTotal(): number {
    return this.cartSubject.getValue().reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  getCartCount(): number {
    return this.cartSubject.getValue().reduce((sum, item) => sum + item.quantity, 0);
  }

  clearCart(): void {
    this.cartSubject.next([]);
  }
}
