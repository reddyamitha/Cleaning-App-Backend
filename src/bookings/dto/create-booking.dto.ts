import { BookingStatus } from '../booking.model';

export class CreateBookingDto {
  customerName!: string;
  address!: string;
  scheduledAtIso!: string; // ISO string
  totalCad!: number;
  paid?: boolean;

  // client shouldn’t send status, but if it does we ignore it
  status?: BookingStatus;
}
