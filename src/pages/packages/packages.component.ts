import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-packages',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './packages.component.html',
  styleUrls: ['./packages.component.css']
})
export class PackagesComponent {
  packages = [
    {
      name: 'Gulmarg',
      img: 'images/gulmarg-snow.jpg',
      days: '2–3 days',
      persons: 'Flexible group size',
      desc: 'Spend time among Gulmarg’s meadows and mountain scenery. Ask about Gondola ticketing and current availability for your dates.',
      highlights: ['Gulmarg sightseeing', 'Gondola ticketing assistance', 'Transport on request']
    },
    {
      name: 'Doodhpathri',
      img: 'images/doodhpathri.jpg',
      days: 'Flexible day trip',
      persons: 'Flexible group size',
      desc: 'Plan an unhurried visit to Doodhpathri’s meadows and streams, with transport coordinated around your stay.',
      highlights: ['Meadow visit', 'Private transport on request', 'Flexible pace']
    },
    {
      name: 'Gurez Valley',
      img: 'images/gurez-2.jpg',
      days: 'Multi-day trip',
      persons: 'Flexible group size',
      desc: 'Explore a longer valley route with your dates, travel time and stay preferences in mind.',
      highlights: ['Scenic road journey', 'Stay options on request', 'Custom route planning']
    },
    {
      name: 'Srinagar & Dal Lake',
      img: 'images/houseboat-2.jpg',
      days: '2–3 days',
      persons: 'Flexible group size',
      desc: 'Combine Srinagar gardens, the old city and a Dal Lake experience in a flexible city break.',
      highlights: ['Dal Lake', 'Mughal Gardens', 'Houseboat options']
    },
    {
      name: 'Pahalgam Valley',
      img: 'images/pahalgam.jpg',
      days: '2–3 days',
      persons: 'Flexible group size',
      desc: 'Plan time around Pahalgam’s valley scenery and riverside stops, with a route paced for your group.',
      highlights: ['Aru Valley', 'Betaab Valley', 'Lidder River']
    },
    {
      name: 'Kashmir Highlights',
      img: 'images/nishat-bagh-2.jpg',
      days: '4–6 days',
      persons: 'Flexible group size',
      desc: 'Connect Srinagar with one or more nearby destinations. The route and trip length can be discussed around your dates.',
      highlights: ['Srinagar', 'Choose your day trips', 'Airport transfer options']
    }
  ];
   phoneNumber = '+919797000873'; // your phone number
  whatsappMessage = 'Hello, I am interested in booking a tour with Air Asia Tour and Travels!';

  callNow(): void {
    window.location.href = `tel:${this.phoneNumber}`;
  }

  whatsappNow(packageName?: string): void {
    const message = packageName
      ? `Hello, I would like to enquire about the ${packageName} trip. Please share current availability, itinerary and details.`
      : this.whatsappMessage;
    const msg = encodeURIComponent(message);
    window.open(`https://wa.me/${this.phoneNumber}?text=${msg}`, '_blank', 'noopener,noreferrer');
  }
}
