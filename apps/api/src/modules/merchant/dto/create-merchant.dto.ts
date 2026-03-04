import { IsEnum, IsString, IsNotEmpty, Length, Matches, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { MerchantType } from '@/modules/merchant/merchant.entity';

export class CreateMerchantDto {
  @ApiProperty({ description: '商户名称', example: '及埃高尔夫俱乐部' })
  @IsString()
  @IsNotEmpty({ message: '商户名称不能为空' })
  name: string;

  @ApiProperty({ description: '商户类型', enum: MerchantType, example: MerchantType.COURSE })
  @IsEnum(MerchantType, { message: '商户类型错误' })
  type: MerchantType;

  @ApiProperty({ description: '联系人手机号', example: '13800138000' })
  @IsString()
  @Matches(/^1[3-9]\d{9}$/, { message: '请输入正确的手机号' })
  phone: string;

  @ApiProperty({ description: '验证码', example: '123456' })
  @IsString()
  @Length(6, 6, { message: '验证码错误' })
  code: string;

  @ApiProperty({ description: '营业执照URL', example: 'http://...' })
  @IsString()
  @IsNotEmpty({ message: '营业执照不能为空' })
  licenseUrl: string;

  @ApiProperty({ description: '统一社会信用代码', example: '91310000XXXXXXXXXX' })
  @IsString()
  @Length(18, 18, { message: '统一社会信用代码必须为18位' })
  licenseCode: string;

  @ApiProperty({ description: '经营地址', example: '广东省深圳市南山区XX路XX号', required: false })
  @IsString()
  @IsOptional()
  address?: string;

  @ApiProperty({ description: '法人代表', example: '张三', required: false })
  @IsString()
  @IsOptional()
  legalPerson?: string;

  @ApiProperty({ description: '联系人姓名', example: '李四', required: false })
  @IsString()
  @IsOptional()
  contactPerson?: string;
}
