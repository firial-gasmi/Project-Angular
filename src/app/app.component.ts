import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main>
      <router-outlet></router-outlet>
    </main>
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <span class="footer-logo">شوفلي حل</span>
          <p>Wear the legend. Live the show.</p>
        </div>
        <div class="footer-links">
          <a routerLink="/">Home</a>
          <a routerLink="/shop">Shop</a>
          <a routerLink="/about">About</a>
          <a routerLink="/cart">Cart</a>
        </div>
        <div class="footer-copy">
          <p>© 2026 Choufli Hall Hoodies · Made with ❤️ in Tunisia</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    main {
      min-height: calc(100vh - 70px);
    }
    .footer {
      background: #1a2340;
      color: #a0b0d0;
      padding: 3rem 2rem 1.5rem;
    }
    .footer-inner {
      max-width: 1100px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 2rem;
      align-items: start;
    }
    .footer-logo {
      font-family: 'Amiri', serif;
      font-size: 2rem;
      color: #7aaaf5;
      display: block;
      margin-bottom: 0.5rem;
    }
    .footer-brand p { font-size: 0.85rem; color: #6070a0; margin: 0; }
    .footer-links {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .footer-links a {
      color: #8090c0;
      text-decoration: none;
      font-size: 0.9rem;
      transition: color 0.2s;
    }
    .footer-links a:hover { color: #e8b86d; }
    .footer-copy {
      text-align: right;
      font-size: 0.8rem;
      color: #5060a0;
    }
    .footer-copy p { margin: 0; }
    @media (max-width: 600px) {
      .footer-inner { grid-template-columns: 1fr; }
      .footer-copy { text-align: left; }
    }
  `]
})
export class AppComponent {}
