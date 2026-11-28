import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TripService } from '../trip.service';

@Component({
  selector: 'app-trip-form',
  templateUrl: './trip-form.component.html',
  styleUrls: ['./trip-form.component.css']
})
export class TripFormComponent {
  name = '';
  description = '';
  date = '';

  constructor(private tripService: TripService, private router: Router) {}

  save(): void {
    this.tripService.addTrip({
      name: this.name,
      description: this.description,
      date: this.date
    });
    this.router.navigate(['/trips']);
  }
}