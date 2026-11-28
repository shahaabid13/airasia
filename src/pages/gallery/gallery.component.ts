import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, RouterModule,RouterLink],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent {
  categories = [
    {
      name: 'Cars',
      img: 'images/v.jpg',
      description: 'Vehicles for airport transfers and getting around the valley.',
      route: '/gallery/cars'
    },
    {
      name: 'Hotels',
      img: 'images/h1.jpg',
      description: 'Accommodation options and stays around Kashmir.',
      route: '/gallery/hotels'
    },
    {
      name: 'Kashmir Destinations',
      img: 'images/pahalgam.jpg',
      description: 'Landscapes, gardens, valleys and places to explore.',
      route: '/gallery/destinations'
    },
    {
      name: 'Houseboats & Lakes',
      img: 'images/houseboat-2.jpg',
      description: 'Dal Lake scenes and houseboat stays in Srinagar.',
      route: '/gallery/houseboats'
    },
    {
      name: 'Handicrafts',
      img: 'images/s.jfif',
      description: 'Local crafts and market details from the collection.',
      route: '/gallery/handicrafts'
    },
    {
      name: 'Travel Moments',
      img: '/WhatsApp Image 2026-11-28 at 19.56.43.jpeg',
      description: 'More photographs shared from your recent collection.',
      route: '/gallery/travel-moments'
    }
  ];

  recentPhotos = [
    '/WhatsApp Image 2026-11-28 at 19.56.43.jpeg',
    '/WhatsApp Image 2026-11-28 at 19.56.43 (1).jpeg',
    '/WhatsApp Image 2026-11-28 at 19.56.43 (2).jpeg',
    '/WhatsApp Image 2026-11-28 at 19.56.44.jpeg',
    '/WhatsApp Image 2026-11-28 at 19.56.44 (1).jpeg',
    '/WhatsApp Image 2026-11-28 at 19.56.45.jpeg'
  ];

  phoneNumber = '+919797000873';
  whatsappMessage = 'Hello, I am interested in booking a tour with Air Asia Tour and Travels!';

  callNow(): void {
    window.location.href = `tel:${this.phoneNumber}`;
  }

  whatsappNow(): void {
    const msg = encodeURIComponent(this.whatsappMessage);
    window.open(`https://wa.me/${this.phoneNumber}?text=${msg}`, '_blank', 'noopener,noreferrer');
  }
}
