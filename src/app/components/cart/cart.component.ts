import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartItem } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { TndPipe } from '../../pipes/tnd.pipe';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink, CommonModule, TndPipe],
  template: `
    <div class="cart-page">
      <div class="cart-inner">
        <h1>Your Cart <span class="cart-count" *ngIf="cartItems.length">({{ cartItems.length }} item{{ cartItems.length > 1 ? 's' : '' }})</span></h1>

        <div class="cart-layout" *ngIf="cartItems.length > 0; else emptyCart">
          <div class="cart-items">
            <div class="cart-item" *ngFor="let item of cartItems; let i = index">
              <div class="item-img">{{ item.product.emoji }}</div>
              <div class="item-info">
                <p class="item-ar">{{ item.product.characterAr }}</p>
                <h3>{{ item.product.name }}</h3>
                <div class="item-meta">
                  <span class="tag">{{ item.selectedSize }}</span>
                  <span class="tag">{{ item.selectedColor }}</span>
                </div>
                <div class="item-controls">
                  <div class="qty-control">
                    <button (click)="productService.updateQuantity(i, item.quantity - 1)">−</button>
                    <span>{{ item.quantity }}</span>
                    <button (click)="productService.updateQuantity(i, item.quantity + 1)">+</button>
                  </div>
                  <button class="remove-btn" (click)="productService.removeFromCart(i)">Remove</button>
                </div>
              </div>
              <div class="item-price">{{ item.product.price * item.quantity | tnd }}</div>
            </div>
          </div>

          <div class="cart-summary">
            <h2>Order Summary</h2>
            <div class="summary-row">
              <span>Subtotal</span>
              <span>{{ total | tnd }}</span>
            </div>
            <div class="summary-row">
              <span>Shipping</span>
              <span [class.free]="total >= 150">{{ total >= 150 ? 'Free' : '7 TND' }}</span>
            </div>
            <div class="summary-divider"></div>
            <div class="summary-row total-row">
              <span>Total</span>
              <span>{{ (total >= 150 ? total : total + 7) | tnd }}</span>
            </div>
            <div class="free-shipping-hint" *ngIf="total < 150">
              Add {{ 150 - total | tnd }} more for free shipping!
            </div>
            <button class="checkout-btn" (click)="checkout()">
              Proceed to Checkout
            </button>
            <a routerLink="/shop" class="continue-link">← Continue Shopping</a>
          </div>
        </div>

        <ng-template #emptyCart>
          <div class="empty-cart">
            <div class="empty-icon">🛍️</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any hoodies yet.</p>
            <a routerLink="/shop" class="btn-primary">Shop the Collection</a>
          </div>
        </ng-template>
      </div>
    </div>

    <div class="checkout-overlay" *ngIf="orderPlaced">
      <div class="checkout-modal">
        <div class="modal-emoji">🎉</div>
        <h2>عيشك على الكوموند!</h2>
        <p>Thank you for your order! Your Choufli Hall hoodie is on its way.</p>
        <a routerLink="/shop" class="btn-primary" (click)="orderPlaced = false">Shop More</a>
      </div>
    </div>
  `,
  styles: [`
    .cart-page {
      background: #f0f4ff;
      min-height: 100vh;
      padding: 90px 6% 5rem;
    }
    .cart-inner { max-width: 1100px; margin: 0 auto; }
    h1 {
      font-size: 2.5rem;
      font-weight: 900;
      color: #1a2340;
      letter-spacing: -1px;
      margin-bottom: 2.5rem;
    }
    .cart-count {
      font-size: 1.2rem;
      color: #2a52be;
      font-weight: 400;
    }
    .cart-layout {
      display: grid;
      grid-template-columns: 1fr 360px;
      gap: 3rem;
      align-items: start;
    }
    .cart-items { display: flex; flex-direction: column; gap: 1rem; }
    .cart-item {
      background: #ffffff;
      border: 1px solid #d0daf5;
      border-radius: 12px;
      padding: 1.5rem;
      display: flex;
      gap: 1.5rem;
      align-items: flex-start;
      transition: border-color 0.2s;
    }
    .cart-item:hover { border-color: #e8b86d33; }
    .item-img {
      font-size: 4rem;
      line-height: 1;
      background: #e8f0ff;
      border-radius: 10px;
      padding: 1rem;
      flex-shrink: 0;
    }
    .item-info { flex: 1; }
    .item-ar {
      font-family: 'Amiri', serif;
      color: #2a52be;
      font-size: 0.95rem;
      margin: 0 0 2px;
      direction: rtl;
    }
    .item-info h3 {
      color: #1a2340;
      font-size: 1rem;
      font-weight: 600;
      margin: 0 0 10px;
    }
    .item-meta { display: flex; gap: 6px; margin-bottom: 14px; }
    .tag {
      background: #1e1a12;
      border: 1px solid #333;
      color: #999;
      font-size: 11px;
      padding: 3px 8px;
      border-radius: 4px;
    }
    .item-controls { display: flex; gap: 1rem; align-items: center; }
    .qty-control {
      display: flex;
      align-items: center;
      border: 1px solid #333;
      border-radius: 6px;
      overflow: hidden;
    }
    .qty-control button {
      background: #e8f0ff;
      border: none;
      color: #ccc;
      width: 36px;
      height: 36px;
      font-size: 1.1rem;
      cursor: pointer;
    }
    .qty-control button:hover { background: #2a2418; color: #2a52be; }
    .qty-control span {
      width: 40px;
      text-align: center;
      color: #1a2340;
      font-weight: 600;
      font-size: 0.9rem;
      border-left: 1px solid #333;
      border-right: 1px solid #333;
      line-height: 36px;
    }
    .remove-btn {
      background: none;
      border: none;
      color: #666;
      font-size: 0.8rem;
      cursor: pointer;
      text-decoration: underline;
      padding: 0;
    }
    .remove-btn:hover { color: #c0392b; }
    .item-price {
      font-size: 1.1rem;
      font-weight: 700;
      color: #2a52be;
      flex-shrink: 0;
    }
    /* SUMMARY */
    .cart-summary {
      background: #ffffff;
      border: 1px solid #d0daf5;
      border-radius: 12px;
      padding: 1.8rem;
      position: sticky;
      top: 90px;
    }
    .cart-summary h2 {
      color: #1a2340;
      font-size: 1.1rem;
      font-weight: 700;
      margin: 0 0 1.5rem;
      letter-spacing: 0.5px;
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      font-size: 0.9rem;
      color: #999;
      margin-bottom: 10px;
    }
    .summary-row .free { color: #27ae60; font-weight: 600; }
    .summary-divider {
      border: none;
      border-top: 1px solid #2a2416;
      margin: 1rem 0;
    }
    .total-row { font-size: 1.1rem; font-weight: 700; color: #1a2340; }
    .free-shipping-hint {
      background: #2a52be11;
      border: 1px solid #2a52be33;
      color: #2a52be;
      font-size: 0.8rem;
      padding: 10px 12px;
      border-radius: 6px;
      margin: 1rem 0;
      text-align: center;
    }
    .checkout-btn {
      width: 100%;
      background: #2a52be;
      color: #ffffff;
      border: none;
      padding: 14px;
      border-radius: 8px;
      font-size: 0.95rem;
      font-weight: 700;
      letter-spacing: 0.5px;
      cursor: pointer;
      transition: all 0.2s;
      margin-top: 1rem;
    }
    .checkout-btn:hover { background: #f0ca88; transform: translateY(-2px); }
    .continue-link {
      display: block;
      text-align: center;
      color: #666;
      font-size: 0.8rem;
      text-decoration: none;
      margin-top: 1rem;
    }
    .continue-link:hover { color: #2a52be; }
    /* EMPTY */
    .empty-cart { text-align: center; padding: 5rem 2rem; }
    .empty-icon { font-size: 5rem; margin-bottom: 1.5rem; }
    .empty-cart h2 { color: #1a2340; font-size: 1.8rem; margin-bottom: 0.5rem; }
    .empty-cart p { color: #666; margin-bottom: 2rem; }
    .btn-primary {
      display: inline-block;
      background: #e8b86d;
      color: #ffffff;
      padding: 14px 28px;
      border-radius: 6px;
      text-decoration: none;
      font-weight: 700;
      font-size: 0.9rem;
      letter-spacing: 1px;
      text-transform: uppercase;
    }
    /* MODAL */
    .checkout-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.85);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 999;
    }
    .checkout-modal {
      background: #ffffff;
      border: 1px solid #2a52be33;
      border-radius: 16px;
      padding: 3rem;
      text-align: center;
      max-width: 400px;
    }
    .modal-emoji { font-size: 4rem; margin-bottom: 1rem; }
    .checkout-modal h2 {
      font-family: 'Amiri', serif;
      color: #2a52be;
      font-size: 2rem;
      margin-bottom: 1rem;
    }
    .checkout-modal p { color: #999; margin-bottom: 2rem; }
    @media (max-width: 800px) {
      .cart-layout { grid-template-columns: 1fr; }
      .cart-summary { position: static; }
    }
  `]
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  total = 0;
  orderPlaced = false;

  constructor(public productService: ProductService) {}

  ngOnInit() {
    this.productService.cart$.subscribe(items => {
      this.cartItems = items;
      this.total = this.productService.getCartTotal();
    });
  }

  checkout() {
    this.productService.clearCart();
    this.orderPlaced = true;
  }
}
