import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookingDto {
  @ApiProperty({ description: 'T-Time ID', example: 1 })
  @IsInt()
  tTimeId: number;

  @ApiProperty({ description: '打球人数', example: 4 })
  @IsInt()
  @Min(1)
  playerCount: number;

  @ApiProperty({ description: '联系人姓名', example: '张三' })
  @IsString()
  @IsNotEmpty()
  contactName: string;

  @ApiProperty({ description: '联系电话', example: '13800138000' })
  @IsString()
  @IsNotEmpty()
  contactPhone: string;

  @ApiProperty({ description: '球员名单', example: ['张三', '李四'], required: false })
  @IsOptional()
  playerNames?: string[];
}
