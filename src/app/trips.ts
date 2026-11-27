export interface Trip {
  id: number;
  name: string;
  description: string;
  date: string;
}

export const TRIPS: Trip[] = [
  {
    id: 1,
    name: 'Austria',
    description: 'Eplored it.',
    date: '2026-09-10'
  },
  {
    id: 2,
    name: 'Italy',
    description: 'Need to visit cities.',
    date: '2027-01-15'
  },
  {
    id: 3,
    name: 'Japan',
    description: 'Need to visit cities.',
    date: '2027-03-20'
  }
];
