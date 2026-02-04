import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import type { Booking } from './booking.model';

@Controller('api/bookings')
export class BookingsController {
  constructor(private readonly service: BookingsService) {}

  @Get()
  list(): Booking[] {
    return this.service.list();
  }

  @Post()
  create(@Body() dto: CreateBookingDto): Booking {
    return this.service.create(dto);
  }

  @Patch(':id/confirm')
  confirm(@Param('id') id: string): Booking {
    return this.service.confirm(id);
  }

  @Delete(':id')
  delete(@Param('id') id: string): { ok: true } {
    return this.service.delete(id);
  }
}
