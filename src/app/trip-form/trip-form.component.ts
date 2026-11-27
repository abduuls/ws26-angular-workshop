import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Trip, TRIPS } from '../../trips';

@Component({
  selector: 'app-trip-detail',
  templateUrl: './trip-detail.component.html',
  styleUrls: ['./trip-detail.component.css']
})
export class TripDetailComponent {
  trip: Trip | undefined;

  constructor(route: ActivatedRoute) {
    const id = Number(route.snapshot.paramMap.get('id'));
    this.trip = TRIPS.find(candidate => candidate.id === id);
  }
}
