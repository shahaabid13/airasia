import { Component, DestroyRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-gallery-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './gallery-details.component.html',
  styleUrls: ['./gallery-details.component.css']
})
export class GalleryDetailsComponent {
  category: string = '';
  categoryTitle: string = '';
  images: string[] = [];
  private readonly destroyRef = inject(DestroyRef);

  constructor(route: ActivatedRoute) {
    route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      this.category = params.get('category') || '';
      this.categoryTitle = this.getTitle(this.category);
      this.images = this.getImages(this.category);
    });
  }

  private getTitle(category: string): string {
    const titles: Record<string, string> = {
      cars: 'Cars & Transfers',
      hotels: 'Hotels & Stays',
      destinations: 'Kashmir Destinations',
      houseboats: 'Houseboats & Lakes',
      handicrafts: 'Handicrafts',
      'travel-moments': 'Travel Moments'
    };

    return titles[category] || 'Photo Collection';
  }

  private getImages(category: string): string[] {
    const collections: Record<string, string[]> = {
      cars: ['images/car1.jpg', 'images/car2.jpg', 'images/car3.jpg', 'images/car4.jpg', 'images/v1.jpg', 'images/v2.jpg', 'images/v3.jpg'],
      hotels: ['images/h1.jpg', 'images/h2.jpg', 'images/h3.jpg'],
      destinations: ['images/dal-3396109_1280.jpg.webp', 'images/gulmarg-snow.jpg', 'images/pahalgam.jpg', 'images/doodhpathri.jpg', 'images/gurez-2.jpg', 'images/nishat-bagh-2.jpg', 'images/jammu-4.jpg.webp', 'images/jammu-7.jpg.webp'],
      houseboats: ['images/houseboat-2.jpg', 'images/h1.jpg', 'images/h2.jpg', 'images/h3.jpg'],
      handicrafts: ['images/s.jfif', 'images/s1.jfif', 'images/s2.jfif', 'images/s3.jfif'],
      'travel-moments': [
        '/WhatsApp Image 2026-11-28 at 19.56.43.jpeg',
        '/WhatsApp Image 2026-11-28 at 19.56.43 (1).jpeg',
        '/WhatsApp Image 2026-11-28 at 19.56.43 (2).jpeg',
        '/WhatsApp Image 2026-11-28 at 19.56.44.jpeg',
        '/WhatsApp Image 2026-11-28 at 19.56.44 (1).jpeg',
        '/WhatsApp Image 2026-11-28 at 19.56.45.jpeg'
      ]
    };

    return collections[category] || [];
  }
}
