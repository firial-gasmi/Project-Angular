import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { BadgeDirective } from '../../directives/badge.directive';
import { TndPipe } from '../../pipes/tnd.pipe';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule, BadgeDirective, TndPipe],
  template: `
    <div class="detail-page" *ngIf="product; else notFound">
      <div class="breadcrumb">
        <a routerLink="/">Home</a>
        <span>/</span>
        <a routerLink="/shop">Shop</a>
        <span>/</span>
        <span>{{ product.name }}</span>
      </div>

      <div class="detail-grid">
        <!-- LEFT: visual -->
        <div class="product-visual">
          <div class="main-img">
            <img [src]="product.image" [alt]="product.name" class="product-img" />
          </div>
          <div class="color-swatches">
            <button
              *ngFor="let color of product.colors"
              class="color-btn"
              [class.selected]="selectedColor === color"
              (click)="selectedColor = color"
            >{{ color }}</button>
          </div>
        </div>

        <!-- RIGHT: info -->
        <div class="product-info">
          <span *ngIf="product.badge" [appBadge]="product.badge">{{ product.badge }}</span>

          <p class="char-ar">{{ product.characterAr }}</p>
          <h1>{{ product.name }}</h1>

          <div class="rating-row">
            <span class="stars">★★★★★</span>
            <span class="rating-num">{{ product.rating }}</span>
            <span class="reviews">({{ product.reviews }} reviews)</span>
          </div>

          <div class="price-row">
            <span class="price">{{ product.price | tnd }}</span>
            <span class="original" *ngIf="product.originalPrice">{{ product.originalPrice | tnd }}</span>
            <span class="discount-badge" *ngIf="product.originalPrice">Save {{ getDiscount() }}%</span>
          </div>

          <p class="description">{{ product.description }}</p>

          <!-- Size selector -->
          <div class="selector-group">
            <label>Size <span class="required">*</span></label>
            <div class="size-grid">
              <button
                *ngFor="let size of product.sizes"
                class="size-btn"
                [class.selected]="selectedSize === size"
                (click)="selectedSize = size"
              >{{ size }}</button>
            </div>
            <span class="error" *ngIf="showError && !selectedSize">Please select a size</span>
          </div>

          <!-- Quantity -->
          <div class="selector-group">
            <label>Quantity</label>
            <div class="qty-control">
              <button (click)="quantity > 1 && quantity ">−</button>
              <span>{{ quantity }}</span>
              <button (click)="quantity">+</button>
            </div>
          </div>

          <!-- Add to cart -->
          <button class="add-to-cart" (click)="addToCart()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            Add to Cart
          </button>
          <div class="added-msg" *ngIf="addedToCart">✓ Added to cart!</div>

          <div class="product-meta">
            <div class="meta-item">
              <span class="meta-icon">🇹🇳</span>
              <span>Made in Tunisia</span>
            </div>
            <div class="meta-item">
              <span class="meta-icon">🚚</span>
              <span>Free shipping over 150 TND</span>
            </div>
            <div class="meta-item">
              <span class="meta-icon">↩️</span>
              <span>30-day returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <ng-template #notFound>
      <div class="not-found">
        <p>Product not found.</p>
        <a routerLink="/shop" class="btn-primary">Back to Shop</a>
      </div>
    </ng-template>
  `,
  styles: [`
    .detail-page {
      background: #f0f4ff;
      min-height: 100vh;
      padding: 90px 6% 5rem;
    }
    .breadcrumb {
      display: flex;
      gap: 8px;
      align-items: center;
      font-size: 0.8rem;
      color: #555;
      margin-bottom: 2.5rem;
      max-width: 1100px;
      margin-left: auto;
      margin-right: auto;
    }
    .breadcrumb a { color: #888; text-decoration: none; }
    .breadcrumb a:hover { color: #2a52be; }
    .detail-grid {
      max-width: 1100px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: start;
    }
    .product-visual { position: sticky; top: 90px; }
    .main-img {
      background: #e8f0ff;
      border: 1px solid #d0daf5;
      border-radius: 16px;
      padding: 3rem;
      text-align: center;
      margin-bottom: 1.5rem;
    }
    .emoji-bg {
      font-size: 10rem;
      line-height: 1;
      filter: drop-shadow(0 8px 40px #e8b86d22);
      animation: pulse 3s ease-in-out infinite;
    }
    @keyframes pulse {
      0%, 100% { filter: drop-shadow(0 8px 40px #e8b86d22); }
      50% { filter: drop-shadow(0 8px 60px #e8b86d44); }
    }
    .color-swatches {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .color-btn {
      background: #ffffff;
      border: 1px solid #c0cff0;
      color: #5a6a90;
      padding: 8px 14px;
      border-radius: 6px;
      font-size: 0.8rem;
      cursor: pointer;
      transition: all 0.2s;
    }
    .product-img {
      width: 100%;
      height: 380px;
      object-fit: cover;
      border-radius: 16px;
    }
    .color-btn:hover { border-color: #e8b86d; color: #2a52be; }
    .color-btn.selected { border-color: #e8b86d; color: #2a52be; background: #eef2ff; }
    .product-info { padding-top: 0.5rem; }
    .char-ar {
      font-family: 'Amiri', serif;
      font-size: 1.4rem;
      color: #2a52be;
      direction: rtl;
      margin: 0.8rem 0 0.3rem;
    }
    .product-info h1 {
      font-size: 2.2rem;
      font-weight: 900;
      color: #1a2340;
      letter-spacing: -0.5px;
      margin: 0 0 1rem;
    }
    .rating-row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 1.2rem;
    }
    .stars { color: #2a52be; font-size: 1rem; }
    .rating-num { color: #1a2340; font-weight: 600; font-size: 0.9rem; }
    .reviews { color: #555; font-size: 0.85rem; }
    .price-row {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 1.5rem;
    }
    .price { font-size: 2rem; font-weight: 800; color: #2a52be; }
    .original { color: #555; text-decoration: line-through; font-size: 1rem; }
    .discount-badge {
      background: #c0392b;
      color: #1a2340;
      font-size: 11px;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: 20px;
    }
    .description {
      color: #5a6a90;
      font-size: 0.95rem;
      line-height: 1.75;
      margin-bottom: 2rem;
    }
    .selector-group {
      margin-bottom: 1.5rem;
    }
    .selector-group label {
      display: block;
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: #ccc;
      margin-bottom: 0.75rem;
    }
    .required { color: #c0392b; }
    .size-grid {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .size-btn {
      background: #ffffff;
      border: 1px solid #c0cff0;
      color: #ccc;
      width: 52px;
      height: 52px;
      border-radius: 6px;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }
    .size-btn:hover { border-color: #e8b86d; color: #2a52be; }
    .size-btn.selected { background: #2a52be; color: #ffffff; border-color: #e8b86d; }
    .error { color: #c0392b; font-size: 0.8rem; margin-top: 6px; display: block; }
    .qty-control {
      display: flex;
      align-items: center;
      gap: 0;
      border: 1px solid #c0cff0;
      border-radius: 6px;
      overflow: hidden;
      width: fit-content;
    }
    .qty-control button {
      background: #ffffff;
      border: none;
      color: #ccc;
      width: 44px;
      height: 44px;
      font-size: 1.2rem;
      cursor: pointer;
      transition: background 0.2s;
    }
    .qty-control button:hover { background: #eef2ff; color: #2a52be; }
    .qty-control span {
      width: 52px;
      text-align: center;
      color: #1a2340;
      font-weight: 600;
      font-size: 1rem;
      border-left: 1px solid #c0cff0;
      border-right: 1px solid #c0cff0;
      line-height: 44px;
    }
    .add-to-cart {
      width: 100%;
      background: #2a52be;
      color: #ffffff;
      border: none;
      padding: 16px;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 700;
      letter-spacing: 1px;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin-bottom: 12px;
    }
    .add-to-cart:hover { background: #f0ca88; transform: translateY(-2px); }
    .added-msg {
      text-align: center;
      color: #27ae60;
      font-size: 0.9rem;
      font-weight: 600;
      animation: fadeIn 0.3s ease;
    }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(-5px); } to { opacity: 1; transform: translateY(0); } }
    .product-meta {
      margin-top: 2rem;
      border-top: 1px solid #d0daf5;
      padding-top: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .meta-item {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 0.85rem;
      color: #888;
    }
    .not-found { text-align: center; padding: 6rem 2rem; color: #666; }
    .btn-primary {
      display: inline-block;
      background: #2a52be;
      color:  #ffffff;
      padding: 12px 24px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 700;
      margin-top: 1rem;
    }
    @media (max-width: 800px) {
      .detail-grid { grid-template-columns: 1fr; gap: 2rem; }
      .product-visual { position: static; }
      .emoji-bg { font-size: 6rem; }
      .product-info h1 { font-size: 1.6rem; }
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  product: Product | undefined;
  selectedSize = '';
  selectedColor = '';
  quantity = 1;
  showError = false;
  addedToCart = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.product = this.productService.getProductById(id);
      if (this.product) {
        this.selectedColor = this.product.colors[0];
      }
    });
  }

  getDiscount(): number {
    if (!this.product?.originalPrice) return 0;
    return Math.round((1 - this.product.price / this.product.originalPrice) * 100);
  }

  addToCart() {
    if (!this.selectedSize) {
      this.showError = true;
      return;
    }
    this.showError = false;
    this.productService.addToCart({
      product: this.product!,
      quantity: this.quantity,
      selectedSize: this.selectedSize,
      selectedColor: this.selectedColor
    });
    this.addedToCart = true;
    setTimeout(() => this.addedToCart = false, 2500);
  }
}
