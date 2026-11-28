import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services.component',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
  services = [
    {
      icon: 'fa fa-headset',
      title: '24/7 Travel Service',
      desc: 'Our team is available around the clock for travel coordination and assistance during your Kashmir trip.'
    },
    {
      icon: 'fa fa-ticket-alt',
      title: 'Gulmarg Gondola Ticketing',
      desc: 'Ask us to help plan Gondola ticket arrangements and check the latest availability for your dates.'
    },
    {
      icon: 'fa fa-plane-arrival',
      title: 'Airport Pick-up and Drop',
      desc: 'Arrange a transfer between Srinagar Airport and your hotel or other agreed destination.'
    },
    {
      icon: 'fa fa-car',
      title: 'Local Transport and Sightseeing',
      desc: 'Discuss private cabs, airport transfers and transport for your sightseeing route.'
    },
    {
      icon: 'fa fa-globe',
      title: 'All India Tour',
      desc: "Immerse yourself in Kashmir's allure with our meticulously designed tours"
    },
    {
      icon: 'fa fa-hotel',
      title: 'Hotel and Houseboat Booking',
      desc: 'Ask about accommodation options including hotels and houseboats in Srinagar and nearby destinations.'
    },
    {
      icon: 'fa fa-user',
      title: 'Local Sightseeing Guidance',
      desc: 'Plan visits to Srinagar’s gardens, lakefront, cultural sights and nearby destinations.'
    },
    {
      icon: 'fa fa-cogs',
      title: 'Event Management',
      desc: 'Full-service wedding planning in picturesque locations like gardens in Srinagar or resorts.'
    },
    {
      icon: 'fa fa-shield-alt',
      title: 'Careful Trip Coordination',
      desc: 'Discuss route timing, transfers and practical trip details with our local team.'
    },
    {
      icon: 'fa fa-concierge-bell',
      title: 'Specialty Services',
      desc: 'Arrangements for pilgrimage tours to Amarnath, Vaishno Devi, and other religious sites.'
    },
    {
      icon: 'fa fa-mountain',
      title: 'Yatra packages',
      desc: 'Extension packages to Ladakh, exploring Leh, Nubra Valley, Pangong Lake.'
    },
    {
      icon: 'fa fa-shopping-bag',
      title: 'Shopping and Handicraft Tours',
      desc: 'Guided tours to local markets and handicraft centers.'
    },
    {
      icon: 'fa fa-mountain',
      title: 'Ladakh Extension Tours',
      desc: 'Extension packages to Ladakh, exploring Leh, Nubra Valley, Pangong Lake.'
    }
  ];
}
