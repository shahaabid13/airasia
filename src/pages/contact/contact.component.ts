import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  constructor(route: ActivatedRoute) {
    const query = route.snapshot.queryParamMap;
    this.tripEnquiry.destination =
      query.get('package') || query.get('destination') || this.tripEnquiry.destination;
    const vehicle = query.get('vehicle');
    if (vehicle) {
      this.tripEnquiry.notes = `Vehicle enquiry: ${vehicle}`;
    }
  }

  tripEnquiry = {
    name: '',
    phone: '',
    date: '',
    persons: '2',
    destination: 'Kashmir Discovery',
    notes: ''
  };

  readonly phoneNumbers = [
    { display: '+91 97970 00873', tel: '+919797000873' },
    { display: '+91 70069 70467', tel: '+917006970467' },
    { display: '+91 98580 80606', tel: '+919858080606' },
    { display: '+91 97977 75407', tel: '+919797775407' }
  ];

  sendTripEnquiry(): void {
    const message = [
      'Hello, Air Asia Tour And Travels.',
      `My name is ${this.tripEnquiry.name}.`,
      `My phone number is ${this.tripEnquiry.phone}.`,
      `Travel date: ${this.tripEnquiry.date}.`,
      `Number of travellers: ${this.tripEnquiry.persons}.`,
      `Destination / package: ${this.tripEnquiry.destination}.`,
      this.tripEnquiry.notes ? `Additional details: ${this.tripEnquiry.notes}.` : ''
    ].filter(Boolean).join('\n');

    window.open(`https://wa.me/919797000873?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }
}
