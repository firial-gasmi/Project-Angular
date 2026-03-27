import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { HighlightDirective } from '../../directives/highlight.directive';
import { BadgeDirective } from '../../directives/badge.directive';
import { TndPipe } from '../../pipes/tnd.pipe';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule, HighlightDirective, BadgeDirective, TndPipe],
  template: `
    <div class="shop-page">
      <div class="shop-header">
        <h1>The Collection</h1>
        <p class="subtitle">{{ filteredProducts.length }} hoodies · Free shipping on orders over 150 TND</p>

        <div class="filters">
          <input
            type="text"
            placeholder="Search characters..."
            [(ngModel)]="searchQuery"
            (ngModelChange)="applyFilters()"
            class="search-input"
          />
          <div class="sort-wrap">
            <select [(ngModel)]="sortBy" (ngModelChange)="applyFilters()" class="sort-select">
              <option value="default">Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      <div class="products-grid" *ngIf="filteredProducts.length > 0; else noResults">
        <div
          *ngFor="let product of filteredProducts"
          class="product-card"
          [appHighlight]="'#e8b86d'"
          [routerLink]="['/product', product.id]"
        >
          <div class="card-img">
            <img [src]="product.image" [alt]="product.name" class="product-img" />
            <span *ngIf="product.badge" [appBadge]="product.badge">{{ product.badge }}</span>
            <div class="discount-tag" *ngIf="product.originalPrice">
              -{{ getDiscount(product) }}%
            </div>
          </div>
          <div class="card-body">
            <p class="char-name-ar">{{ product.characterAr }}</p>
            <h3>{{ product.name }}</h3>
            <p class="desc-preview">{{ product.description | slice:0:70 }}...</p>
            <div class="card-meta">
              <div class="card-pricing">
                <span class="price">{{ product.price | tnd }}</span>
                <span class="original" *ngIf="product.originalPrice">{{ product.originalPrice | tnd }}</span>
              </div>
              <div class="card-rating">
                <span class="stars">★ {{ product.rating }}</span>
                <span class="rev">({{ product.reviews }})</span>
              </div>
            </div>
            <div class="sizes-preview">
              <span *ngFor="let s of product.sizes.slice(0,4)" class="size-pill">{{ s }}</span>
              <span *ngIf="product.sizes.length > 4" class="size-pill more">+{{ product.sizes.length - 4 }}</span>
            </div>
          </div>
        </div>
      </div>

      <ng-template #noResults>
        <div class="no-results">
          <p>No hoodies found for "{{ searchQuery }}"</p>
          <button (click)="searchQuery = ''; applyFilters()">Clear search</button>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .shop-page {
      background: #f0f4ff;
      min-height: 100vh;
      padding: 100px 6% 5rem;
    }
    .shop-header {
      max-width: 1100px;
      margin: 0 auto 3rem;
    }
    .shop-header h1 {
      font-size: 3rem;
      font-weight: 900;
      color:#1a2340;
      letter-spacing: -1px;
      margin-bottom: 0.3rem;
    }
    .subtitle {
      color: #6070a0;
      font-size: 0.9rem;
      margin-bottom: 2rem;
    }
    .filters {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }
    .product-img {
      width: 160px;
      height: 160px;
      object-fit: cover;
      border-radius: 12px;
      display: block;
      margin: 0 auto;
    }
    .search-input {
      flex: 1;
      min-width: 200px;
      background: #ffffff;
      border: 1px solid #d0daf5;
      color: #2a52be;
      padding: 12px 18px;
      border-radius: 6px;
      font-size: 0.9rem;
      outline: none;
      transition: border-color 0.2s;
    }
    .search-input::placeholder { color: #555; }
    .search-input:focus { border-color: #2a52be; }
    .sort-select {
      background: #ffffff;
      border: 1px solid #d0daf5;
      color: #ccc;
      padding: 12px 18px;
      border-radius: 6px;
      font-size: 0.9rem;
      outline: none;
      cursor: pointer;
    }
    .sort-select:focus { border-color: #2a52be; }
    .products-grid {
      max-width: 1100px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }
    .product-card {
      background: #131007;
      border: 1px solid #d0daf5;
      border-radius: 12px;
      overflow: hidden;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    .card-img {
      background: #e8f0ff;
      padding: 2.5rem;
      text-align: center;
      position: relative;
    }
    .emoji-display {
      font-size: 5.5rem;
      line-height: 1;
      filter: drop-shadow(0 4px 20px #0008);
    }
    .card-img > span { position: absolute; top: 12px; left: 12px; }
    .discount-tag {
      position: absolute;
      top: 12px; right: 12px;
      background: #c0392b;
      color:  #fff;
      font-size: 11px;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 4px;
    }
    .card-body { padding: 1.4rem; }
    .char-name-ar {
      font-family: 'Amiri', serif;
      color: #2a52be;
      font-size: 1rem;
      margin: 0 0 2px;
      direction: rtl;
    }
    .card-body h3 {
      color:  #1a2340;
      font-size: 1rem;
      font-weight: 600;
      margin: 0 0 8px;
    }
    .desc-preview {
      color: #6070a0;
      font-size: 0.8rem;
      line-height: 1.5;
      margin-bottom: 12px;
    }
    .card-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }
    .price { font-size: 1.1rem; font-weight: 700; color: #2a52be; }
    .original { font-size: 0.8rem; color: #555; text-decoration: line-through; margin-left: 6px; }
    .stars { color: #2a52be; font-size: 0.8rem; }
    .rev { color: #555; font-size: 0.75rem; }
    .sizes-preview {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .size-pill {
      background: #eef2ff;
      border:  1px solid #c0cff0;
      color: #999;
      font-size: 10px;
      padding: 2px 8px;
      border-radius: 3px;
    }
    .size-pill.more {
      border-color: #e8b86d44;
      color: #2a52be;
    }
    .no-results {
      text-align: center;
      padding: 4rem;
      color: #6070a0;
    }
    .no-results button {
      margin-top: 1rem;
      background: #e8b86d;
      color: #0f0c08;
      border: none;
      padding: 10px 24px;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 600;
    }
    @media (max-width: 600px) {
      .shop-header h1 { font-size: 2rem; }
    }
  `]
})
export class ShopComponent implements OnInit {
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  searchQuery = '';
  sortBy = 'default';

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.allProducts = this.productService.getProducts();
    this.filteredProducts = [...this.allProducts];
  }

  applyFilters() {
    let result = [...this.allProducts];
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.character.toLowerCase().includes(q) ||
        p.characterAr.includes(this.searchQuery)
      );
    }
    switch (this.sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
    }
    this.filteredProducts = result;
  }

  getDiscount(product: Product): number {
    if (!product.originalPrice) return 0;
    return Math.round((1 - product.price / product.originalPrice) * 100);
  }
}
