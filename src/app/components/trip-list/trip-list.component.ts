import { Component } from '@angular/core';
import { Trip, TRIPS } from '../../trips';

@Component({
  selector: 'app-trip-list',
  templateUrl: './trip-list.component.html',
  styleUrls: ['./trip-list.component.css']
})
export class TripListComponent {
  trips: Trip[] = TRIPS;
  selectedDate = '';

  showDate(date: string): void {
    this.selectedDate = date;
  }
}
