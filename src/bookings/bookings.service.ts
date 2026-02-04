import { Injectable, NotFoundException } from '@nestjs/common';
import { Booking } from './booking.model';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  private bookings: Booking[] = [
    {
      id: 'BKG-2001',
      customerName: 'Nina P.',
      address: '123 Main St, Windsor',
      scheduledAtIso: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      status: 'CONFIRMED',
      totalCad: 180,
      paid: true,
    },
    {
      id: 'BKG-2002',
      customerName: 'Arjun S.',
      address: '55 Riverside Dr, Windsor',
      scheduledAtIso: new Date(
        Date.now() + 2 * 24 * 60 * 60 * 1000,
      ).toISOString(),
      status: 'NEW',
      totalCad: 220,
      paid: false,
    },
  ];

  list(): Booking[] {
    return this.bookings;
  }

  create(dto: CreateBookingDto): Booking {
    const id = `BKG-${Math.floor(1000 + Math.random() * 9000)}`;

    const booking: Booking = {
      id,
      customerName: dto.customerName.trim(),
      address: dto.address.trim(),
      scheduledAtIso: dto.scheduledAtIso,
      status: 'NEW',
      totalCad: dto.totalCad,
      paid: dto.paid ?? false,
    };

    this.bookings = [booking, ...this.bookings];
    return booking;
  }

  confirm(id: string): Booking {
    const idx = this.bookings.findIndex((b) => b.id === id);
    if (idx === -1) throw new NotFoundException('Booking not found');

    const updated: Booking = { ...this.bookings[idx], status: 'CONFIRMED' };
    this.bookings[idx] = updated;
    return updated;
  }

  delete(id: string): { ok: true } {
    const before = this.bookings.length;
    this.bookings = this.bookings.filter((b) => b.id !== id);
    if (this.bookings.length === before) throw new NotFoundException('Booking not found');
    return { ok: true };
  }
}
