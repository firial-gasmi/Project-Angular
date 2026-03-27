# شوفلي هال — Choufli Hall Hoodies

An Angular 17 e-commerce website for Choufli Hall themed hoodies.

## Features

- **Routing** — Home, Shop, Product Detail, Cart, About pages with lazy-loaded routes
- **Data Binding** — Two-way binding (`[(ngModel)]`) for search/filter, property binding `[class]`, `[routerLink]`, event binding `(click)`, `(ngModelChange)`
- **Custom Directives** — `appHighlight` (hover glow effect), `appBadge` (auto-colored badge), `appLazyLoad` (intersection observer lazy loading)
- **Custom Pipe** — `tnd` pipe for Tunisian Dinar formatting
- **Service + RxJS** — `ProductService` with `BehaviorSubject` cart state shared across components
- **Standalone components** with Angular 17 modern architecture
- **Reactive cart** — add/remove/update quantity, persists across navigation

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm start

# 3. Open in browser
# http://localhost:4200
```

## Project Structure

```
src/app/
├── components/
│   ├── navbar/         # Fixed nav with cart badge (data binding)
│   ├── home/           # Hero + featured products
│   ├── shop/           # Full catalog with search & sort (two-way binding)
│   ├── product-detail/ # Size selector, quantity, add to cart
│   ├── cart/           # Cart items, totals, checkout
│   └── about/          # Show story + characters
├── directives/
│   ├── highlight.directive.ts   # [appHighlight] — hover elevation + glow
│   ├── badge.directive.ts       # [appBadge]     — auto-colored badge pill
│   └── lazy-load.directive.ts   # [appLazyLoad]  — IntersectionObserver
├── pipes/
│   └── tnd.pipe.ts     # {{ price | tnd }} → "89 TND"
├── services/
│   └── product.service.ts  # Products data + cart state (BehaviorSubject)
├── models/
│   └── product.model.ts    # Product & CartItem interfaces
├── app.routes.ts       # Lazy-loaded route definitions
├── app.config.ts       # provideRouter + provideAnimations
└── app.component.ts    # Root shell with navbar + router-outlet + footer
```

## Angular Concepts Demonstrated

| Concept | Where Used |
|---------|-----------|
| `RouterLink`, `RouterLinkActive` | Navbar, all pages |
| `router-outlet` | AppComponent |
| `ActivatedRoute` | ProductDetailComponent (reads `:id` param) |
| Lazy loading routes | app.routes.ts (`loadComponent`) |
| `[(ngModel)]` two-way binding | ShopComponent search + sort |
| `[class.x]` property binding | NavbarComponent (scrolled class) |
| `(click)` event binding | Cart qty, add-to-cart, filters |
| `*ngFor` structural directive | All list rendering |
| `*ngIf` / `ng-template` | Conditional states (empty cart, badges) |
| Custom attribute directive | `appHighlight`, `appBadge`, `appLazyLoad` |
| Custom pipe | `tnd` currency pipe |
| `BehaviorSubject` service | Cart state management |
| `async` pipe compatible | `cart$` observable |
| `@Input()` decorator | Directives receive configuration |
| `@HostListener` | Mouse events in HighlightDirective |
| Standalone components | All components use `standalone: true` |
