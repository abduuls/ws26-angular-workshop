import { Routes } from '@angular/router';
import { TripDetailComponent } from './pages/trip-detail/trip-detail.component';
import { TripOverviewComponent } from './pages/trip-overview/trip-overview.component';
import { TripFormComponent } from './trip-form/trip-form.component';

export const APP_ROUTES: Routes = [
  { path: '', redirectTo: 'trips', pathMatch: 'full' },
  { path: 'trips', component: TripOverviewComponent },
  { path: 'trips/new', component: TripFormComponent },
  { path: 'trips/:id', component: TripDetailComponent },
  { path: '**', redirectTo: 'trips' }
];