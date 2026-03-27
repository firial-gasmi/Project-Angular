import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appBadge]',
  standalone: true
})
export class BadgeDirective implements OnInit {
  @Input() appBadge: string = '';

  private colorMap: Record<string, string> = {
    'Best Seller': '#c0392b',
    'New': '#27ae60',
    'Limited': '#8e44ad',
    'Fan Favorite': '#e67e22'
  };

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    const color = this.colorMap[this.appBadge] || '#555';
    this.renderer.setStyle(this.el.nativeElement, 'background-color', color);
    this.renderer.setStyle(this.el.nativeElement, 'color', '#fff');
    this.renderer.setStyle(this.el.nativeElement, 'padding', '3px 10px');
    this.renderer.setStyle(this.el.nativeElement, 'border-radius', '20px');
    this.renderer.setStyle(this.el.nativeElement, 'font-size', '11px');
    this.renderer.setStyle(this.el.nativeElement, 'font-weight', '700');
    this.renderer.setStyle(this.el.nativeElement, 'letter-spacing', '0.5px');
    this.renderer.setStyle(this.el.nativeElement, 'text-transform', 'uppercase');
    this.renderer.setStyle(this.el.nativeElement, 'display', 'inline-block');
  }
}
