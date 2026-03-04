import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TTime, TTimeStatus } from './ttime.entity';
import { Booking, BookingStatus } from './booking.entity';
import { GenerateTTimeDto } from './dto/generate-ttime.dto';
import { CreateBookingDto } from './dto/create-booking.dto';
import { Merchant } from '@/modules/merchant/merchant.entity';

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(TTime)
    private readonly tTimeRepository: Repository<TTime>,
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
    @InjectRepository(Merchant)
    private readonly merchantRepository: Repository<Merchant>,
  ) {}

  // --- T-Time Management (Merchant) ---

  async generateTTimes(userId: number, dto: GenerateTTimeDto) {
    const merchant = await this.merchantRepository.findOne({ where: { ownerId: userId } });
    if (!merchant) throw new BadRequestException('只有商户可以生成库存');

    const times: TTime[] = [];
    const [startH, startM] = dto.startTime.split(':').map(Number);
    const [endH, endM] = dto.endTime.split(':').map(Number);

    let currentM = startH * 60 + startM;
    const endTotalM = endH * 60 + endM;

    while (currentM <= endTotalM) {
      const h = Math.floor(currentM / 60);
      const m = currentM % 60;
      const timeStr = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:00`;

      // 简单去重检查
      const exists = await this.tTimeRepository.findOne({
        where: { merchantId: merchant.id, date: dto.date, time: timeStr, tee: dto.tee }
      });

      if (!exists) {
        times.push(this.tTimeRepository.create({
          merchantId: merchant.id,
          date: dto.date,
          time: timeStr,
          tee: dto.tee,
          price: dto.price,
          status: TTimeStatus.AVAILABLE,
        }));
      }

      currentM += dto.interval;
    }

    if (times.length > 0) {
      await this.tTimeRepository.save(times);
    }

    return { count: times.length, message: `成功生成 ${times.length} 个 T-Time` };
  }

  async getTTimes(merchantId: number, date: string) {
    return this.tTimeRepository.find({
      where: { merchantId, date },
      order: { time: 'ASC' }
    });
  }

  // --- Booking (User) ---

  async createBooking(userId: number, dto: CreateBookingDto) {
    const tTime = await this.tTimeRepository.findOne({ where: { id: dto.tTimeId } });
    if (!tTime) throw new NotFoundException('T-Time 不存在');

    if (tTime.status !== TTimeStatus.AVAILABLE) {
      throw new BadRequestException('该时段已不可预订');
    }

    if (tTime.currentPlayers + dto.playerCount > tTime.maxPlayers) {
      throw new BadRequestException('剩余空位不足');
    }

    // 开启事务处理更好，这里简化
    const booking = this.bookingRepository.create({
      tTimeId: tTime.id,
      userId,
      contactName: dto.contactName,
      contactPhone: dto.contactPhone,
      playerCount: dto.playerCount,
      playerNames: dto.playerNames,
      totalPrice: Number(tTime.price) * dto.playerCount,
      status: BookingStatus.PENDING,
    });

    await this.bookingRepository.save(booking);

    // 更新库存
    tTime.currentPlayers += dto.playerCount;
    if (tTime.currentPlayers >= tTime.maxPlayers) {
      tTime.status = TTimeStatus.BOOKED; // 满员
    }
    await this.tTimeRepository.save(tTime);

    return booking;
  }

  async getMyBookings(userId: number) {
    return this.bookingRepository.find({
      where: { userId },
      relations: ['tTime', 'tTime.merchant'],
      order: { createdAt: 'DESC' }
    });
  }
}
