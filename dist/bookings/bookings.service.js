"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
let BookingsService = class BookingsService {
    bookings = [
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
            scheduledAtIso: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
            status: 'NEW',
            totalCad: 220,
            paid: false,
        },
    ];
    list() {
        return this.bookings;
    }
    create(dto) {
        const id = `BKG-${Math.floor(1000 + Math.random() * 9000)}`;
        const booking = {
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
    confirm(id) {
        const idx = this.bookings.findIndex((b) => b.id === id);
        if (idx === -1)
            throw new common_1.NotFoundException('Booking not found');
        const updated = { ...this.bookings[idx], status: 'CONFIRMED' };
        this.bookings[idx] = updated;
        return updated;
    }
    delete(id) {
        const before = this.bookings.length;
        this.bookings = this.bookings.filter((b) => b.id !== id);
        if (this.bookings.length === before)
            throw new common_1.NotFoundException('Booking not found');
        return { ok: true };
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)()
], BookingsService);
//# sourceMappingURL=bookings.service.js.map