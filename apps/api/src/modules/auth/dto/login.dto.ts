import { IsString, Length, Matches, IsOptional } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class LoginDto {
  @ApiProperty({ description: "登录方式: sms | password", example: "sms" })
  @IsString()
  type: 'sms' | 'password';

  @ApiProperty({ description: "账号（手机号或用户名）", example: "13800138000" })
  @IsString()
  account: string;

  @ApiProperty({ description: "验证码（type=sms时必填）", required: false })
  @IsOptional()
  @IsString()
  code?: string;

  @ApiProperty({ description: "密码（type=password时必填）", required: false })
  @IsOptional()
  @IsString()
  password?: string;
}
