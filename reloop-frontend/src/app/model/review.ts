import type { User } from './user';
import type { Workshop } from './workshop';

export interface Review {
  id?: number;
  rating: number;
  comment?: string;
  createdAt?: string;
  user: User;
  workshop: Workshop;
}
