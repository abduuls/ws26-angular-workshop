import { Component, OnInit } from '@angular/core';
import { Trip } from '../../trips';
import { TripService } from '../../trip.service';

@Component({
  selector: 'app-trip-list',
  templateUrl: './trip-list.component.html',
  styleUrls: ['./trip-list.component.css']
})
export class TripListComponent implements OnInit {
  trips: Trip[] = [];
  selectedDate = '';

  constructor(private tripService: TripService) {}

  ngOnInit(): void {
    this.trips = this.tripService.getTrips();
  }

  showDate(date: string): void {
    this.selectedDate = date;
  }

  deleteTrip(id: number): void {
    this.tripService.deleteTrip(id);
    this.trips = this.tripService.getTrips();
  }
}