
import { User } from './user';
import { Workshop } from './workshop';

export interface RepairRequest {
  id?: number;
  description: string;
  status?: string;
  requestDate?: string;
  user: User;
  workshop: Workshop;
}
