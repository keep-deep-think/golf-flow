import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MerchantController } from './merchant.controller';
import { MerchantService } from './merchant.service';
import { Merchant } from './merchant.entity';
import { UserModule } from '@/modules/user/user.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Merchant]),
    UserModule, // 需要操作 User 表
  ],
  controllers: [MerchantController],
  providers: [MerchantService],
  exports: [MerchantService, TypeOrmModule],
})
export class MerchantModule {}
