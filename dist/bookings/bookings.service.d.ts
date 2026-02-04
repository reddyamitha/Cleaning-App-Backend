import { Booking } from './booking.model';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsService {
    private bookings;
    list(): Booking[];
    create(dto: CreateBookingDto): Booking;
    confirm(id: string): Booking;
    delete(id: string): {
        ok: true;
    };
}
