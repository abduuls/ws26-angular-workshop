import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Trip } from '../../trips';
import { TripService } from '../../trip.service';

@Component({
  selector: 'app-trip-detail',
  templateUrl: './trip-detail.component.html',
  styleUrls: ['./trip-detail.component.css']
})
export class TripDetailComponent {
  trip: Trip | undefined;

  constructor(route: ActivatedRoute, tripService: TripService) {
    const id = Number(route.snapshot.paramMap.get('id'));
    this.trip = tripService.getTrip(id);
  }
}