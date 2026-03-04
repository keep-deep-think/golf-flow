import { Injectable, BadRequestException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User, UserRole } from '@/modules/user/user.entity';
import { Merchant, MerchantStatus } from '@/modules/merchant/merchant.entity';
import { LoginDto } from "./dto/login.dto";

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Merchant)
    private readonly merchantRepository: Repository<Merchant>,
  ) {}

  async login(dto: LoginDto) {
    let user: User | null = null;

    if (dto.type === 'sms') {
      // 模拟验证码校验 (实际应调用 redis 或其它服务校验)
      if (dto.code !== '123456') {
         throw new BadRequestException('验证码错误');
      }

      // 手机号登录：查找或注册
      user = await this.userRepository.findOne({ where: { phone: dto.account } });
      if (!user) {
        user = this.userRepository.create({
          phone: dto.account,
          roles: [UserRole.PLAYER],
        });
        await this.userRepository.save(user);
      }
    } else if (dto.type === 'password') {
      // 账号密码登录
      user = await this.userRepository.findOne({
        where: [
          { phone: dto.account },
          { username: dto.account }
        ]
      });

      if (!user) {
        throw new BadRequestException('账号或密码错误');
      }

      // TODO: 密码加密校验 (bcrypt)
      const savedPassword = user.password || '123456'; // 兼容未设置密码的测试账号
      if (savedPassword !== dto.password) {
        throw new BadRequestException('账号或密码错误');
      }
    } else {
      throw new BadRequestException('不支持的登录方式');
    }

    const payload = { sub: user.id, phone: user.phone, roles: user.roles };
    const token = this.jwtService.sign(payload);

    // 查询用户关联的商户信息
    const merchant = await this.merchantRepository.findOne({
      where: { ownerId: user.id, status: MerchantStatus.ACTIVE },
    });

    return {
      code: 0,
      message: "登录成功",
      data: {
        token,
        user: {
          id: user.id,
          phone: user.phone,
          username: user.username,
          roles: user.roles,
        },
        merchant: merchant ? {
          id: merchant.id,
          name: merchant.name,
          type: merchant.type,
        } : null,
      },
    };
  }

  async changePassword(userId: number, dto: { oldPass: string; newPass: string }) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new BadRequestException('用户不存在');
    }

    const savedPassword = user.password || '123456';
    if (savedPassword !== dto.oldPass) {
      throw new BadRequestException('原密码错误');
    }

    user.password = dto.newPass;
    await this.userRepository.save(user);

    return {
      code: 0,
      message: '密码修改成功',
    };
  }

  async sendCode(phone: string) {
    // TODO: 调用短信服务发送验证码
    console.log(`发送验证码到 ${phone}`);
    return {
      code: 0,
      message: "验证码已发送",
    };
  }
}
