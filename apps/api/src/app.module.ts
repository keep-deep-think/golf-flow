import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ScheduleModule } from "@nestjs/schedule";
import { AuthModule } from "./modules/auth/auth.module";
import { UserModule } from "./modules/user/user.module";
import { TournamentModule } from "./modules/tournament/tournament.module";
import { BookingModule } from "./modules/booking/booking.module";
import { ScoringModule } from "./modules/scoring/scoring.module";
import { PaymentModule } from "./modules/payment/payment.module";
import { MerchantModule } from "./modules/merchant/merchant.module";
import { OssModule } from "./modules/oss/oss.module";

@Module({
  imports: [
    // 加载环境变量配置
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ["../../.env.local", "../../.env"],
    }),

    // 数据库连接
    TypeOrmModule.forRoot({
      type: "mysql",
      host: process.env.DB_HOST || "localhost",
      port: parseInt(process.env.DB_PORT || "3306"),
      username: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "root123",
      database: process.env.DB_NAME || "golfflow",
      autoLoadEntities: true,
      synchronize: process.env.NODE_ENV !== "production",
    }),

    // 定时任务
    ScheduleModule.forRoot(),

    // 业务模块
    AuthModule,
    UserModule,
    TournamentModule,
    BookingModule,
    ScoringModule,

    PaymentModule,
    MerchantModule,
    OssModule,
  ],
})
export class AppModule {}

