import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appLazyLoad]',
  standalone: true
})
export class LazyLoadDirective implements OnInit {
  @Input() appLazyLoad: string = '';

  constructor(private el: ElementRef) {}

  ngOnInit() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = this.el.nativeElement as HTMLImageElement;
          img.src = this.appLazyLoad;
          img.style.opacity = '0';
          img.style.transition = 'opacity 0.5s ease';
          img.onload = () => { img.style.opacity = '1'; };
          observer.unobserve(img);
        }
      });
    });
    observer.observe(this.el.nativeElement);
  }
}
