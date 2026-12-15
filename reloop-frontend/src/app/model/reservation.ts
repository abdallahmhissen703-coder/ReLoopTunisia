import type { User } from './user';
import type { Listing } from './listing';

export interface Reservation {
  id?: number;
  reservationDate?: string;
  status?: string;
  user: User;
  listing: Listing;
}
