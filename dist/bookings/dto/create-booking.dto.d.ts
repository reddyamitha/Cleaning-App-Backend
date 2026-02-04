import { BookingStatus } from '../booking.model';
export declare class CreateBookingDto {
    customerName: string;
    address: string;
    scheduledAtIso: string;
    totalCad: number;
    paid?: boolean;
    status?: BookingStatus;
}
