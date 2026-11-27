import { Routes } from '@angular/router';
import { TripDetailComponent } from './pages/trip-detail/trip-detail.component';
import { TripOverviewComponent } from './pages/trip-overview/trip-overview.component';

export const APP_ROUTES: Routes = [
  { path: '', redirectTo: 'trips', pathMatch: 'full' },
  { path: 'trips', component: TripOverviewComponent },
  { path: 'trips/:id', component: TripDetailComponent },
  { path: '**', redirectTo: 'trips' }
];
