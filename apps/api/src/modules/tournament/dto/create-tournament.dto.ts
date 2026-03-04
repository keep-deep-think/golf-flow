import { IsEnum, IsString, IsNotEmpty, IsDateString, IsInt, Min, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TournamentType } from '../tournament.entity';

export class CreateTournamentDto {
  @ApiProperty({ description: '赛事名称', example: '2026 新年邀请赛' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: '开始时间', example: '2026-01-25 08:00:00' })
  @IsDateString()
  startTime: string;

  @ApiProperty({ description: '赛事类型', enum: TournamentType, example: TournamentType.STROKE })
  @IsEnum(TournamentType)
  type: TournamentType;

  @ApiProperty({ description: '最大参赛人数', example: 72 })
  @IsInt()
  @Min(1)
  maxParticipants: number;

  @ApiProperty({ description: '赛事描述', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ description: '规则说明', required: false })
  @IsOptional()
  @IsString()
  rules?: string;
}
