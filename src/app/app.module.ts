import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';
import { APP_ROUTES } from './app.routes';
import { TripListComponent } from './components/trip-list/trip-list.component';
import { TripDetailComponent } from './pages/trip-detail/trip-detail.component';
import { TripOverviewComponent } from './pages/trip-overview/trip-overview.component';
import { TripFormComponent } from './trip-form/trip-form.component';
import { FormsModule } from '@angular/forms';
import { NotFutureDateDirective } from './not-future-date.directive';

@NgModule({
  declarations: [
    AppComponent,
    TripListComponent,
    TripDetailComponent,
    TripOverviewComponent,
    TripFormComponent,
      NotFutureDateDirective
  ],
  imports: [
    BrowserModule,
    FormsModule,
    RouterModule.forRoot(APP_ROUTES)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }