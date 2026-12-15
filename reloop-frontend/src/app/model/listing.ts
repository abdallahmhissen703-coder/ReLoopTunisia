
import { User } from './user';
import { Category } from './category';

export interface Listing {
  id?: number;
  title: string;
  description: string;
  price: number;
  city: string;
  listingType: string;
  status?: string;
  createdAt?: string;
  imageUrl?: string;
  user: User;
  category: Category;
}
