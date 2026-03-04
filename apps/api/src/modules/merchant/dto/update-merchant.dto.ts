import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, Length } from 'class-validator';

export class UpdateMerchantDto {
  @ApiProperty({ description: '商户名称', required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ description: '商户地址', required: false })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiProperty({ description: '商户简介', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ description: 'Logo URL', required: false })
  @IsOptional()
  @IsString()
  logo?: string;

  @ApiProperty({ description: '联系人', required: false })
  @IsOptional()
  @IsString()
  contactPerson?: string;

  @ApiProperty({ description: '联系电话', required: false })
  @IsOptional()
  @IsString()
  contactPhone?: string;

  @ApiProperty({ description: '营业执照 URL', required: false })
  @IsOptional()
  @IsString()
  licenseUrl?: string;

  @ApiProperty({ description: '统一社会信用代码', required: false })
  @IsOptional()
  @IsString()
  @Length(18, 18, { message: '统一社会信用代码必须为18位' })
  licenseCode?: string;

  @ApiProperty({ description: '是否重新提交审核', required: false })
  @IsOptional()
  resubmit?: boolean;
}
