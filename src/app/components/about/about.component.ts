import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="about-page">
      <section class="about-hero">
        <div class="about-hero-inner">
          <p class="eyebrow">Our Story</p>
          <h1>Born from Tunisia's Most Beloved Show</h1>
          <p class="lead">شوفلي حل — the sitcom that made a generation laugh, cry, and feel at home. Now those memories live on your hoodie.</p>
        </div>
      </section>

      <section class="story-section">
        <div class="story-inner">
          <div class="story-text">
            <h2>The Show That United Tunisia</h2>
            <p>Choufli Hall (شوفلي حل) aired on Tunisian national television and became a cultural phenomenon. Following the hilarious daily life of a Tunis family — Ommi Saloua, her children, and the unforgettable neighbor Bchir — the show captured the heart of every Tunisian household.</p>
            <p>Its humor, warmth, and relatable characters made it a staple of Ramadan evenings and family gatherings for years. Lines from the show became part of the Tunisian vocabulary. Characters became icons.</p>
          </div>
          <div class="story-visual">
            <div class="tv-frame">
              <div class="tv-screen">
                <img src="assets/images/choufli-hall.webp" alt="Choufli Hall" class="tv-img" />
                <p class="tv-text">شوفلي حل</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="characters-section">
        <h2>Meet the Icons</h2>
        <div class="char-grid">
          <div class="char-card" *ngFor="let char of characters">
            <img [src]="char.image" [alt]="char.name" class="product-img" />
            <h3>{{ char.name }}</h3>
            <p class="char-name-ar">{{ char.nameAr }}</p>
            <p class="char-desc">{{ char.description }}</p>
          </div>
        </div>
      </section>

      <section class="mission-section">
        <div class="mission-inner">
          <h2>Our Mission</h2>
          <p>We created Choufli Hall Hoodies to let fans carry a piece of Tunisian culture with them — wherever they are in the world. Each hoodie is a tribute to a character, a scene, a memory.</p>
          <div class="pillars">
            <div class="pillar">
              <span class="pillar-icon">🇹🇳</span>
              <h3>Made in Tunisia</h3>
              <p>Every hoodie is produced locally, supporting Tunisian craftspeople and textile artisans.</p>
            </div>
            <div class="pillar">
              <span class="pillar-icon">🎨</span>
              <h3>Original Artwork</h3>
              <p>Each character print is designed by Tunisian artists who grew up watching the show.</p>
            </div>
            <div class="pillar">
              <span class="pillar-icon">💙</span>
              <h3>Fan-First</h3>
              <p>We're fans ourselves. Every design decision is made with love for Choufli Hall.</p>
            </div>
          </div>
          <a routerLink="/shop" class="btn-primary">Shop the Collection</a>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .about-page { background: #f0f4ff; }

    .about-hero {
      min-height: 60vh;
      display: flex;
      align-items: center;
      padding: 120px 8% 80px;
      background: #1a2340;
      position: relative;
      overflow: hidden;
    }
    .about-hero::before {
      content: '';
      position: absolute;
      top: -200px; right: -200px;
      width: 700px; height: 700px;
      border-radius: 50%;
      background: radial-gradient(circle, #e8b86d06 0%, transparent 65%);
    }
    .about-hero-inner { max-width: 680px; position: relative; }
    .eyebrow {
      color: #7aaaf5;
      font-size: 0.75rem;
      letter-spacing: 3px;
      text-transform: uppercase;
      margin-bottom: 1.2rem;
    }
    .about-hero h1 {
      font-size: 3.5rem;
      font-weight: 900;
      color: #ffffff;
      letter-spacing: -1px;
      line-height: 1.1;
      margin-bottom: 1.5rem;
    }
    .lead {
      font-size: 1.15rem;
      color: #a0b4d8;
      line-height: 1.7;
    }

    .story-section {
      padding: 6rem 8%;
      border-top: 1px solid #1a1610;
    }
    .story-inner {
      max-width: 1100px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5rem;
      align-items: center;
    }
    .story-text h2 {
      font-size: 2rem;
      font-weight: 800;
      color: #2a52be;
      margin-bottom: 1.5rem;
    }
    .story-text p {
      color: #a0b4d8;
      line-height: 1.8;
      margin-bottom: 1rem;
      font-size: 0.95rem;
    }
    .tv-frame {
      display: flex;
      justify-content: center;
    }
    .tv-screen {
      background: #e8f0ff;
      border: 2px solid #2a52be33;
      border-radius: 16px;
      padding: 3rem 4rem;
      text-align: center;
      position: relative;
    }
    .tv-screen::before {
      content: '';
      position: absolute;
      bottom: -20px;
      left: 50%;
      transform: translateX(-50%);
      width: 80px;
      height: 20px;
      background: #c0d0f0;
      border-radius: 0 0 8px 8px;
    }
    .tv-img {
      width: 200px;
      height: 200px;
      object-fit: cover;
      border-radius: 12px;
      display: block;
      margin: 0 auto;
      box-shadow: 0 8px 30px #00000022;
    }
    .tv-text {
      font-family: 'Amiri', serif;
      font-size: 1.8rem;
      color: #7aaaf5;
      margin-top: 1rem 0 0;
    }

    .characters-section {
      padding: 5rem 8%;
      border-top: 1px solid #1a1610;
    }
    .characters-section h2 {
      font-size: 2.5rem;
      font-weight: 900;
      color: #2a52be;
      text-align: center;
      margin-bottom: 3rem;
    }
    .char-grid {
      max-width: 1100px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 1.5rem;
    }
    .char-card {
      background: #ffffff;
      border: 1px solid #d0daf5;
      border-radius: 12px;
      padding: 1.8rem 1.4rem;
      text-align: center;
      transition: all 0.3s ease;
    }
    .char-card:hover {
      border-color: #e8b86d33;
      transform: translateY(-4px);
    }
    .char-emoji { font-size: 3.5rem; margin-bottom: 1rem; }
    .char-card h3 { color: #ffffff; font-size: 0.95rem; font-weight: 600; margin: 0 0 4px; }
    .char-name-ar {
      font-family: 'Amiri', serif;
      color: #7aaaf5;
      font-size: 1rem;
      margin: 0 0 10px;
      direction: rtl;
    }
    .char-desc { color: #666; font-size: 0.8rem; line-height: 1.5; margin: 0; }

    .mission-section {
      padding: 6rem 8%;
      background: #1a2340;
      border-top: 1px solid #1a1610;
      text-align: center;
    }
    .mission-inner { max-width: 900px; margin: 0 auto; }
    .mission-section h2 {
      font-size: 2.5rem;
      font-weight: 900;
      color: #ffffff;
      margin-bottom: 1.5rem;
    }
    .mission-inner > p {
      color: #a0b4d8;
      font-size: 1rem;
      line-height: 1.8;
      margin-bottom: 3rem;
    }
    .pillars {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
      margin-bottom: 3rem;
    }
    .pillar { text-align: center; }
    .pillar-icon { font-size: 2.5rem; display: block; margin-bottom: 1rem; }
    .pillar h3 { color: #ffffff; font-size: 1rem; font-weight: 700; margin-bottom: 0.5rem; }
    .pillar p { color: #666; font-size: 0.85rem; line-height: 1.6; }
    .btn-primary {
      display: inline-block;
      background: #f0f4ff;
      color: #2a52be;
      padding: 14px 32px;
      border-radius: 6px;
      text-decoration: none;
      font-weight: 700;
      font-size: 0.9rem;
      letter-spacing: 1px;
      text-transform: uppercase;
      transition: all 0.2s;
    }
    .btn-primary:hover { background: #f0ca88; transform: translateY(-2px); }
    @media (max-width: 800px) {
      .about-hero h1 { font-size: 2.2rem; }
      .story-inner { grid-template-columns: 1fr; gap: 2rem; }
      .pillars { grid-template-columns: 1fr; }
    }
  `],
})
export class AboutComponent {
  characters = [
    { name: 'Ommi Fadhila', nameAr: 'أمي فضيلة', image: 'assets/images/omi-fadhila.png', description: 'The warm, wise, and hilariously dramatic matriarch of the family.' },
    { name: 'Sbouai', nameAr: 'سبوعي', image: 'assets/images/sbouai.png', description: 'The mischievous youngest son with the most iconic one-liners.' },
    { name: 'jannet', nameAr: 'جنات', image: 'assets/images/jannet.png', description: 'The lovable, forever-surprised neighbor who\'s practically family.' },
    { name: 'Azza', nameAr: 'عزة', image: 'assets/images/azza.png', description: 'Elegant, dramatic, and unforgettable in every single scene.' },
    { name: 'Slimen', nameAr: 'سليمان', image: 'assets/images/slimen.png', description: 'The responsible eldest son keeping order in a chaotic household.' },
    { name: 'The Family', nameAr: 'العيلة', image: 'assets/images/full-cast.png', description: 'Together they are Choufli Hall — Tunisia\'s most beloved TV family.' },
  ];
}
