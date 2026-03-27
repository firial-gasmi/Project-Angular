import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { HighlightDirective } from '../../directives/highlight.directive';
import { BadgeDirective } from '../../directives/badge.directive';
import { TndPipe } from '../../pipes/tnd.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule, HighlightDirective, BadgeDirective, TndPipe],
  template: `
    <section class="hero">
      <div class="hero-bg">
        <div class="grain"></div>
        <div class="arabesque"></div>
      </div>
      <div class="hero-content">
        <p class="hero-eyebrow">The Official Collection</p>
        <h1 class="hero-title">
          <span class="ar">شوفلي حل</span>
          <span class="en">Choufli Hall</span>
        </h1>
        <p class="hero-subtitle">Wear your favorite characters from Tunisia's most beloved TV show. Premium hoodies. Limited drops. Iconic prints.</p>
        <div class="hero-actions">
          <a routerLink="/shop" class="btn-primary">Shop the Collection</a>
          <a routerLink="/about" class="btn-ghost">The Story</a>
        </div>
        <div class="hero-stats">
          <div class="stat"><span class="num">6</span><span class="lbl">Characters</span></div>
          <div class="stat"><span class="num">2K+</span><span class="lbl">Fans Own One</span></div>
          <div class="stat"><span class="num">100%</span><span class="lbl">Made in Tunisia</span></div>
        </div>
      </div>
      <div class="hero-visual">
        <div class="hoodie-preview">
          <div class="hoodie-card floating">
            <img [src]="'assets/images/members.jpg'" alt="Full Cast" class="hero-img" />
            <div class="hoodie-label">Full Cast Drop</div>
          </div>
        </div>
      </div>
    </section>

    <section class="featured">
      <div class="section-header">
        <h2>Fan Favorites</h2>
        <a routerLink="/shop" class="see-all">See all hoodies →</a>
      </div>
      <div class="products-grid">
        <div
          *ngFor="let product of featured"
          class="product-card"
          [appHighlight]="'#e8b86d'"
          [routerLink]="['/product', product.id]"
        >
          <div class="card-img">
            <img [src]="product.image" [alt]="product.name" class="product-img" />
            <span *ngIf="product.badge" [appBadge]="product.badge">{{ product.badge }}</span>
          </div>
          <div class="card-body">
            <p class="char-name-ar">{{ product.characterAr }}</p>
            <h3>{{ product.name }}</h3>
            <div class="card-pricing">
              <span class="price">{{ product.price | tnd }}</span>
              <span class="original" *ngIf="product.originalPrice">{{ product.originalPrice | tnd }}</span>
            </div>
            <div class="card-rating">
              <span class="stars">★★★★★</span>
              <span class="rev">({{ product.reviews }})</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="banner">
      <div class="banner-inner">
        <div class="banner-text">
          <h2>كل الحلقات، كل الشخصيات</h2>
          <p>Every episode. Every laugh. Every memory — now on a hoodie.</p>
          <a routerLink="/shop" class="btn-primary">Browse Collection</a>
        </div>
        <div class="banner-decoration">
          <span class="big-emoji">🧥</span>
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* HERO */
    .hero {
      min-height: 100vh;
      background: #1a2340;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 100px 8% 60px;
      position: relative;
      overflow: hidden;
    }
    .hero-bg {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .grain {
      position: absolute; inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
      opacity: 0.4;
    }
    .arabesque {
      position: absolute;
      top: -100px; right: -100px;
      width: 600px; height: 600px;
      border-radius: 50%;
      background: radial-gradient(circle, #e8b86d08 0%, transparent 70%);
    }
    .hero-content {
      position: relative;
      z-index: 1;
      max-width: 580px;
      animation: fadeUp 0.8s ease both;
    }
    .hero-eyebrow {
      color: #7aaaf5;
      font-size: 0.75rem;
      letter-spacing: 3px;
      text-transform: uppercase;
      margin-bottom: 1rem;
    }
    .hero-title {
      margin: 0 0 1.5rem;
    }
    .hero-title .ar {
      display: block;
      font-family: 'Amiri', serif;
      font-size: 5rem;
      color: #7aaaf5;
      line-height: 1;
      direction: rtl;
    }
    .hero-title .en {
      display: block;
      font-size: 2.8rem;
      font-weight: 800;
      color: #ffffff;
      letter-spacing: -1px;
      text-transform: uppercase;
    }
    .hero-subtitle {
      color: #4a5a80;
      font-size: 1rem;
      line-height: 1.7;
      margin-bottom: 2.5rem;
      max-width: 460px;
    }
    .hero-actions {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      margin-bottom: 3rem;
    }
    .btn-primary {
      background: #2a52be;
      color: #ffffff;
      padding: 14px 28px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 0.85rem;
      letter-spacing: 1px;
      text-transform: uppercase;
      text-decoration: none;
      transition: all 0.2s;
    }
    .btn-primary:hover {
      background: #f0ca88;
      transform: translateY(-2px);
    }
    .btn-ghost {
      border: 1px solid #b0c0e8;
      color: #ccc;
      padding: 14px 28px;
      border-radius: 4px;
      font-size: 0.85rem;
      letter-spacing: 1px;
      text-transform: uppercase;
      text-decoration: none;
      transition: all 0.2s;
    }
    .btn-ghost:hover {
      border-color: #2a52be;
      color: #7aaaf5;
    }
    .hero-stats {
      display: flex;
      gap: 2.5rem;
    }
    .stat .num {
      display: block;
      font-size: 1.8rem;
      font-weight: 800;
      color: #ffffff;
    }
    .stat .lbl {
      font-size: 0.75rem;
      color: #666;
      letter-spacing: 1px;
    }
    .hero-visual {
      position: relative;
      z-index: 1;
    }
    .hoodie-preview {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .hoodie-card {
      background: linear-gradient(135deg, #1a2340, #2a3f7a);
      border: 1px solid #7aaaf533;
      border-radius: 20px;
      padding: 3rem;
      text-align: center;
      width: 280px;
    }
    .hero-img {
      width: 200px;
      height: 200px;
      object-fit: cover;
      border-radius: 16px;
      margin-bottom: 1rem;
      box-shadow: 0 8px 40px #00000044;
    }
    .hoodie-label {
      color:  #7aaaf5;
      font-size: 0.85rem;
      letter-spacing: 2px;
      text-transform: uppercase;
    }
    .floating {
      animation: float 4s ease-in-out infinite;
    }
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-15px); }
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* FEATURED */
    .featured {
      background: #f0f4ff;
      padding: 5rem 6%;
    }
    .section-header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      margin-bottom: 2.5rem;
    }
    .section-header h2 {
      font-size: 2rem;
      font-weight: 800;
      color: #2a52be;
      letter-spacing: -0.5px;
    }
    .product-img {
      width: 160px;
      height: 160px;
      object-fit: cover;
      border-radius: 12px;
      display: block;
      margin: 0 auto;
    }
    .see-all {
      color: #7aaaf5;
      text-decoration: none;
      font-size: 0.85rem;
      transition: opacity 0.2s;
    }
    .see-all:hover { opacity: 0.7; }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 1.5rem;
    }
    .product-card {
      background: #ffffff;
      border: 1px solid #d0daf5;
      border-radius: 12px;
      overflow: hidden;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    .card-img {
      background: #e8f0ff;
      padding: 2rem;
      text-align: center;
      position: relative;
    }
    .product-img {
      width: 140px;
      height: 140px;
      object-fit: cover;
      border-radius: 12px;
      display: block;
      margin: 0 auto;
    }
    .card-img span {
      position: absolute;
      top: 12px; left: 12px;
    }
    .card-body {
      padding: 1.2rem 1.4rem;
    }
    .char-name-ar {
      font-family: 'Amiri', serif;
      font-size: 1rem;
      color:  #7aaaf5;
      margin: 0 0 4px;
      direction: rtl;
    }
    .card-body h3 {
      font-size: 1rem;
      font-weight: 600;
      color: #ffffff;
      margin: 0 0 10px;
    }
    .card-pricing {
      display: flex;
      align-items: center;
      gap: 0.7rem;
    }
    .price {
      font-size: 1.1rem;
      font-weight: 700;
      color: #7aaaf5;
    }
    .original {
      font-size: 0.85rem;
      color: #555;
      text-decoration: line-through;
    }
    .card-rating {
      margin-top: 6px;
    }
    .stars { color: #7aaaf5; font-size: 0.75rem; }
    .rev { color: #666; font-size: 0.75rem; margin-left: 4px; }

    /* BANNER */
    .banner {
      background: #2a52be;
      padding: 4rem 6%;
    }
    .banner-inner {
      max-width: 1100px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .banner-text h2 {
      font-family: 'Amiri', serif;
      font-size: 2.5rem;
      color: #ffffff;
      margin: 0 0 0.5rem;
      direction: rtl;
    }
    .banner-text p {
      color: #a0c0ff;
      font-size: 1rem;
      margin-bottom: 1.5rem;
    }
    .banner-text .btn-primary {
      background: #ffffff;
      color: #7aaaf5;
    }
    .banner-text .btn-primary:hover {
      background: #2a2218;
    }
    .big-emoji {
      font-size: 6rem;
      filter: drop-shadow(0 4px 16px #0004);
    }
    @media (max-width: 900px) {
      .hero { flex-direction: column; padding: 100px 6% 4rem; text-align: center; }
      .hero-title .ar { font-size: 3.5rem; }
      .hero-title .en { font-size: 2rem; }
      .hero-stats { justify-content: center; }
      .hero-actions { justify-content: center; }
      .hero-subtitle { margin: 0 auto 2.5rem; }
      .hero-visual { margin-top: 2rem; }
      .hoodie-card { width: 200px; padding: 2rem; }
      .hoodie-emoji { font-size: 5rem; }
      .banner-inner { flex-direction: column; gap: 1.5rem; text-align: center; }
      .banner-text h2 { direction: ltr; }
    }
  `]
})
export class HomeComponent implements OnInit {
  featured: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.featured = this.productService.getProducts().slice(0, 4);
  }
}
