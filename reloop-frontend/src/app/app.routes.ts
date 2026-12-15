
import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Listings } from './components/listings/listings';
import { ListingForm } from './components/listing-form/listing-form';
import { ListingDetails } from './components/listing-details/listing-details';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'listings', component: Listings },
  { path: 'listing/new', component: ListingForm },
  { path: 'listing/edit/:id', component: ListingForm },
  { path: 'listing/:id', component: ListingDetails },
  { path: '**', redirectTo: '' }
];
