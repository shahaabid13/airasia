import { Routes } from '@angular/router';
import { HomeComponent } from '../pages/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'about',
    loadComponent: () =>
      import('../pages/about/about.component').then((m) => m.AboutComponent)
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('../pages/contact/contact.component').then((m) => m.ContactComponent)
  },
  {
    path: 'packages',
    loadComponent: () =>
      import('../pages/packages/packages.component').then((m) => m.PackagesComponent)
  },
  {
    path: 'services',
    loadComponent: () =>
      import('../pages/services/services.component').then((m) => m.ServicesComponent)
  },
  {
    path: 'gallery',
    loadComponent: () =>
      import('../pages/gallery/gallery.component').then((m) => m.GalleryComponent)
  },
  {
    path: 'gallery/:category',
    loadComponent: () =>
      import('../pages/gallery-details/gallery-details.component').then(
        (m) => m.GalleryDetailsComponent
      )
  },
  {
    path: 'privacy-policy',
    loadComponent: () =>
      import('../pages/privacy-policy/privacy-policy.component').then(
        (m) => m.PrivacyPolicyComponent
      )
  },
  {
    path: 'terms-conditions',
    loadComponent: () =>
      import('../pages/terms-conditions/terms-conditions.component').then(
        (m) => m.TermsConditionsComponent
      )
  },
  {
    path: 'faqs',
    loadComponent: () =>
      import('../pages/faqs/faqs.component').then((m) => m.FaqsComponent)
  },
  { path: '**', redirectTo: '' }
];
