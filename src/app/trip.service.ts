
import { Injectable } from '@angular/core';
import { Trip } from './trips';

const STORAGE_KEY = 'trips';

@Injectable({ providedIn: 'root' })
export class TripService {
      getTrips(): Trip[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) {
      this.saveTrips([]);
      return [];
    }
    return JSON.parse(stored);
  }

    getTrip(id: number): Trip | undefined {
    return this.getTrips().find(trip => trip.id === id);
  }

    addTrip(trip: Omit<Trip, 'id'>): void {
    const newTrip: Trip = { ...trip, id: Date.now() };
    this.saveTrips([...this.getTrips(), newTrip]);
  }

    deleteTrip(id: number): void {
    this.saveTrips(this.getTrips().filter(trip => trip.id !== id));
  }

    private saveTrips(trips: Trip[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  }
}