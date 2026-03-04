import { IsDateString, IsInt, IsNumber, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GenerateTTimeDto {
  @ApiProperty({ description: '日期', example: '2026-01-25' })
  @IsDateString()
  date: string;

  @ApiProperty({ description: '开始时间', example: '06:00' })
  @IsString()
  startTime: string;

  @ApiProperty({ description: '结束时间', example: '14:00' })
  @IsString()
  endTime: string;

  @ApiProperty({ description: '间隔(分钟)', example: 10 })
  @IsInt()
  @Min(1)
  interval: number;

  @ApiProperty({ description: '出发台 (1 or 10)', example: 1 })
  @IsInt()
  tee: number;

  @ApiProperty({ description: '价格', example: 880 })
  @IsNumber()
  price: number;
}
