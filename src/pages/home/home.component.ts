import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Testimonial {
  name: string;
  location: string;
  quote: string;
  imageSrc: string; // Placeholder for image URL
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home-modern.component.css']
})

export class HomeComponent {
  activeIndex = 1;
  selectedPackageIndex = 0;
  selectedVehicle = 'Tempo Traveller';

  destinations = [
    { name: 'Srinagar — Dal Lake', district: 'Srinagar', image: 'images/houseboat-2.jpg', description: 'Shikara rides, houseboats and peaceful lake mornings.', highlights: ['Dal Lake', 'Shikara', 'Houseboats'] },
    { name: 'Gulmarg', district: 'Baramulla', image: 'images/gulmarg-snow.jpg', description: 'Mountain meadows, snow days and gondola experiences.', highlights: ['Snow', 'Gondola', 'Meadows'] },
    { name: 'Pahalgam', district: 'Anantnag', image: 'images/pahalgam.jpg', description: 'Pine valleys, riverside walks and time outdoors.', highlights: ['Betaab Valley', 'Aru Valley', 'Lidder River'] },
    { name: 'Sonmarg', district: 'Ganderbal', image: 'images/gurez-2.jpg', description: 'Open mountain scenery, river views and day trips.', highlights: ['Thajiwas', 'Sindh River', 'Meadows'] },
    { name: 'Doodhpathri', district: 'Budgam', image: 'images/doodhpathri.jpg', description: 'Green meadows, streams and a slower day in nature.', highlights: ['Meadows', 'River', 'Picnic spots'] },
    { name: 'Yusmarg', district: 'Budgam', image: 'images/nishat-bagh-2.jpg', description: 'Forest surroundings, open meadows and easy walks.', highlights: ['Meadows', 'Pine forest', 'Walks'] },
    { name: 'Leh Ladakh', district: 'Ladakh', image: 'images/road.webp', description: 'High-altitude landscapes and a longer road journey.', highlights: ['Pangong Lake', 'Nubra Valley', 'Mountain passes'] },
    { name: 'Jammu — Katra', district: 'Jammu', image: 'images/jammu-4.jpg.webp', description: 'Plan a Jammu visit or onward trip to Katra.', highlights: ['Katra', 'Vaishno Devi', 'Jammu'] },
    { name: 'Srinagar Local', district: 'Srinagar', image: 'images/nishat-bagh-2.jpg', description: 'Gardens, old-city sights and views around Dal Lake.', highlights: ['Mughal Gardens', 'Hazratbal', 'Pari Mahal'] }
  ];

  packages = [
    {
      label: 'Valley highlights',
      name: 'Kashmir Discovery',
      duration: '4 Nights / 5 Days',
      description: 'A flexible introduction to Srinagar and the valley, with day trips planned around your arrival and interests.',
      inclusions: ['Comfortable stay options', 'Private sightseeing cab on request', 'Time for a Dal Lake shikara ride', 'Local trip planning support'],
      itinerary: ['Arrive and settle in Srinagar', 'Explore Srinagar and Dal Lake', 'Day trip to Gulmarg', 'Day trip to Pahalgam or Sonmarg', 'Departure from Srinagar']
    },
    {
      label: 'River & meadows',
      name: 'Pahalgam Escape',
      duration: '3 Nights / 4 Days',
      description: 'Spend more time among river valleys and pine-covered landscapes, with a pace suited to your group.',
      inclusions: ['Stay options in Srinagar or Pahalgam', 'Sightseeing transport on request', 'Flexible valley stops', 'Local planning support'],
      itinerary: ['Arrive in Srinagar', 'Travel to Pahalgam with scenic stops', 'Explore Pahalgam at your pace', 'Return and depart']
    },
    {
      label: 'High-altitude road',
      name: 'Ladakh Journey',
      duration: '6 Nights / 7 Days',
      description: 'A longer journey through high-altitude landscapes. Routes and timing should be confirmed for your travel dates.',
      inclusions: ['Route planning around your dates', 'Stay options along the route', 'Transport planning on request', 'Guidance on acclimatisation time'],
      itinerary: ['Arrival and rest day', 'Travel towards Kargil', 'Continue to Leh', 'Leh local acclimatisation day', 'Plan a Nubra Valley excursion', 'Plan a Pangong Lake excursion', 'Departure from Leh']
    },
    {
      label: 'Two regions, one trip',
      name: 'Jammu & Kashmir Tour',
      duration: '7 Nights / 8 Days',
      description: 'Combine Jammu and Kashmir with a route shaped around your arrival point, travel dates and places of interest.',
      inclusions: ['Route planning between regions', 'Stay options to suit your group', 'Transport planning on request', 'Flexible sightseeing days'],
      itinerary: ['Arrive in Jammu', 'Jammu and Katra visit', 'Travel towards Srinagar', 'Explore Srinagar', 'Choose a valley day trip', 'Choose a second valley day trip', 'Return to Jammu or continue as planned', 'Departure']
    }
  ];

  fleet = [
    { name: 'Tempo Traveller', label: 'Group travel', description: 'For families and groups travelling together.', image: 'images/car3.jpg' },
    { name: 'Innova', label: 'Family favourite', description: 'A comfortable option for family road trips.', image: 'images/car2.jpg' },
    { name: 'Bus', label: 'Large groups', description: 'Ask about transport for larger groups and outings.', image: 'images/car1.jpg' },
    { name: 'Swift Dzire', label: 'Small & smart', description: 'A practical option for couples and small families.', image: 'images/car4.jpg' },
    { name: 'Glanza', label: 'City comfort', description: 'For local transfers and sightseeing runs.', image: 'images/car2.jpg' },
    { name: 'Etios', label: 'Everyday cab', description: 'Ask our team about available cab options.', image: 'images/car1.jpg' }
  ];

  services = [
    { title: '24/7 travel service', description: 'Reach our team for trip coordination and support at any time during your journey.', icon: 'fas fa-headset' },
    { title: 'Gondola ticketing', description: 'Ask us to help plan and check ticketing arrangements for the Gulmarg Gondola.', icon: 'fas fa-ticket-alt' },
    { title: 'Airport pick-up and drop', description: 'Arrange an airport transfer to or from Srinagar as part of your travel plan.', icon: 'fas fa-plane-arrival' },
    { title: 'Hotel booking', description: 'Explore stay options across Srinagar and the valley.', icon: 'fas fa-hotel' },
    { title: 'Houseboat stays', description: 'Ask about houseboat options and experiences on Dal Lake.', icon: 'fas fa-water' },
    { title: 'Private cab and taxi', description: 'Plan transfers and sightseeing with local transport options.', icon: 'fas fa-car' },
    { title: 'Tour packages', description: 'Discuss family, couple, group or custom itineraries.', icon: 'fas fa-map-marked-alt' },
    { title: 'Flight planning', description: 'Get help coordinating travel to and from Srinagar.', icon: 'fas fa-plane' },
    { title: 'Train travel', description: 'Plan rail connections to Jammu and onward journeys.', icon: 'fas fa-train' },
    { title: 'Travel document guidance', description: 'Ask our team what assistance may be available for your travel documents.', icon: 'fas fa-passport' },
    { title: 'Hotel and guest-house stays', description: 'Ask about accommodation options available through our team.', icon: 'fas fa-bed' }
  ];

  galleryImages = [
    'WhatsApp Image 2026-11-28 at 18.37.18 (1).jpeg',
    'WhatsApp Image 2026-11-28 at 18.37.18.jpeg',
    'WhatsApp Image 2026-11-28 at 18.37.19 (1).jpeg',
    'WhatsApp Image 2026-11-28 at 18.37.19.jpeg',
    'WhatsApp Image 2026-11-28 at 18.37.20 (1).jpeg',
    'WhatsApp Image 2026-11-28 at 18.37.20 (2).jpeg',
    'WhatsApp Image 2026-11-28 at 18.37.20.jpeg',
    'WhatsApp Image 2026-11-28 at 18.37.21 (1).jpeg',
    'WhatsApp Image 2026-11-28 at 18.37.21.jpeg',
    'WhatsApp Image 2026-11-28 at 18.37.22 (1).jpeg',
    'WhatsApp Image 2026-11-28 at 18.37.22 (2).jpeg',
    'WhatsApp Image 2026-11-28 at 18.37.22.jpeg',
    'WhatsApp Image 2026-11-28 at 18.37.23 (1).jpeg',
    'WhatsApp Image 2026-11-28 at 18.37.23.jpeg'
  ];

  contactNumbers = [
    { label: 'Main booking line', display: '+91 97970 00873', tel: '+919797000873' },
    { label: 'Call us', display: '+91 70069 70467', tel: '+917006970467' },
    { label: 'Call us', display: '+91 98580 80606', tel: '+919858080606' },
    { label: 'Call us', display: '+91 97977 75407', tel: '+919797775407' }
  ];

  testimonials: Testimonial[] = [
    {
      name: 'Navjot Singh',
      location: 'Punjab, India',
      quote: 'They went above and beyond to ensure our safety and comfort throughout the trip. We are grateful to Air Asia Tour And Travels.',
      imageSrc: 'images/male1.png' // Replace with actual path
    },
    {
      name: 'Pradeep Kumar',
      location: 'Haryana, India',
      quote: 'Our family had the most memorable vacation. Air Asia Tour And Travels took care of every detail.',
      imageSrc: 'images/male2.png' // Replace with actual path
    },
    {
      name: 'Mohd Hanif',
      location: 'Mumbai, India',
      quote: 'Absolutely stunning experience in Kashmir. Highly recommend travelling with Air Asia Tour And Travels!',
      imageSrc: 'images/male3.png' // Replace with actual path
    }
  ];

  /**
   * Sets the currently active testimonial based on the index.
   * @param index The index of the testimonial to activate.
   */
  setActiveTestimonial(index: number) {
    this.activeIndex = index;
  }

  selectPackage(index: number): void {
    this.selectedPackageIndex = index;
  }

  selectVehicle(name: string): void {
    this.selectedVehicle = name;
  }
}
