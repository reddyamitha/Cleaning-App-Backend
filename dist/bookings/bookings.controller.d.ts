import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import type { Booking } from './booking.model';
export declare class BookingsController {
    private readonly service;
    constructor(service: BookingsService);
    list(): Booking[];
    create(dto: CreateBookingDto): Booking;
    confirm(id: string): Booking;
    delete(id: string): {
        ok: true;
    };
}
