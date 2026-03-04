import { Body, Controller, Get, Post, Query, Request, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { BookingService } from './booking.service';
import { GenerateTTimeDto } from './dto/generate-ttime.dto';
import { CreateBookingDto } from './dto/create-booking.dto';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('预订管理')
@Controller('booking')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post('ttime/generate')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: '生成 T-Time 库存 (商户)' })
  async generateTTimes(@Request() req, @Body() dto: GenerateTTimeDto) {
    return this.bookingService.generateTTimes(req.user.id, dto);
  }

  @Get('ttime')
  @ApiOperation({ summary: '查询 T-Time 库存' })
  @ApiQuery({ name: 'merchantId', required: true })
  @ApiQuery({ name: 'date', required: true })
  async getTTimes(@Query('merchantId') merchantId: string, @Query('date') date: string) {
    return this.bookingService.getTTimes(+merchantId, date);
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: '创建预订' })
  async createBooking(@Request() req, @Body() dto: CreateBookingDto) {
    return this.bookingService.createBooking(req.user.id, dto);
  }

  @Get()
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: '获取我的预订列表' })
  async getMyBookings(@Request() req) {
    return this.bookingService.getMyBookings(req.user.id);
  }
}
