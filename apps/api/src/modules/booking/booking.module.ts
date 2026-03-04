import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './booking.entity';
import { TTime } from './ttime.entity';
import { Merchant } from '@/modules/merchant/merchant.entity';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';

@Module({
  imports: [TypeOrmModule.forFeature([Booking, TTime, Merchant])],
  controllers: [BookingController],
  providers: [BookingService],
})
export class BookingModule {}
