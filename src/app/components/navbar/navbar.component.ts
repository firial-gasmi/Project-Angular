import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="navbar" [class.scrolled]="isScrolled">
      <div class="nav-inner">
        <a routerLink="/" class="brand">
          <span class="brand-ar">شوفلي حل</span>
          <span class="brand-sub">HOODIES</span>
        </a>

        <button class="hamburger" (click)="menuOpen = !menuOpen" [class.active]="menuOpen">
          <span></span><span></span><span></span>
        </button>

        <ul class="nav-links" [class.open]="menuOpen">
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" (click)="menuOpen=false">Home</a></li>
          <li><a routerLink="/shop" routerLinkActive="active" (click)="menuOpen=false">Shop</a></li>
          <li><a routerLink="/about" routerLinkActive="active" (click)="menuOpen=false">About</a></li>
          <li>
            <a routerLink="/cart" routerLinkActive="active" class="cart-link" (click)="menuOpen=false">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              <span class="cart-badge" *ngIf="cartCount > 0">{{ cartCount }}</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: fixed;
      top: 0; left: 0; right: 0;
      z-index: 1000;
      background: rgba(255,255,255,0.92);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid transparent;
      transition: all 0.3s ease;
    }
    .navbar.scrolled {
      border-bottom-color: #2a52be33;
      background: rgba(255,255,255,0.98);
    }
    .nav-inner {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      height: 70px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .brand {
      text-decoration: none;
      display: flex;
      flex-direction: column;
      line-height: 1;
    }
    .brand-ar {
      font-family: 'Amiri', serif;
      font-size: 1.6rem;
      color: #2a52be;
      letter-spacing: 0;
    }
    .brand-sub {
      font-size: 0.55rem;
      letter-spacing: 4px;
      color: #8090c0;
      margin-top: 1px;
    }
    .nav-links {
      list-style: none;
      margin: 0; padding: 0;
      display: flex;
      align-items: center;
      gap: 2rem;
    }
    .nav-links a {
      color: #1a2340;
      text-decoration: none;
      font-size: 0.85rem;
      letter-spacing: 1px;
      text-transform: uppercase;
      transition: color 0.2s;
      position: relative;
    }
    .nav-links a::after {
      content: '';
      position: absolute;
      bottom: -4px; left: 0;
      width: 0; height: 1px;
      background: #2a52be;
      transition: width 0.3s;
    }
    .nav-links a:hover, .nav-links a.active {
      color: #e8b86d;
    }
    .nav-links a:hover::after, .nav-links a.active::after {
      width: 100%;
    }
    .cart-link {
      position: relative;
      display: flex;
      align-items: center;
    }
    .cart-badge {
      position: absolute;
      top: -8px; right: -8px;
      background: #c0392b;
      color: #fff;
      font-size: 10px;
      font-weight: 700;
      width: 16px; height: 16px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .hamburger {
      display: none;
      flex-direction: column;
      gap: 5px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px;
    }
    .hamburger span {
      width: 24px; height: 2px;
      background: #1a2340;
      transition: all 0.3s;
    }
    .hamburger.active span:nth-child(1) { transform: rotate(45deg) translate(5px,5px); }
    .hamburger.active span:nth-child(2) { opacity: 0; }
    .hamburger.active span:nth-child(3) { transform: rotate(-45deg) translate(5px,-5px); }
    @media (max-width: 700px) {
      .hamburger { display: flex; }
      .nav-links {
        position: absolute;
        top: 70px; left: 0; right: 0;
        background: rgba(15,12,8,0.98);
        flex-direction: column;
        padding: 1.5rem 2rem;
        gap: 1.2rem;
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.4s ease;
      }
      .nav-links.open { max-height: 400px; }
    }
  `]
})
export class NavbarComponent implements OnInit {
  cartCount = 0;
  isScrolled = false;
  menuOpen = false;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.cart$.subscribe(cart => {
      this.cartCount = this.productService.getCartCount();
    });

    window.addEventListener('scroll', () => {
      this.isScrolled = window.scrollY > 20;
    });
  }
}
