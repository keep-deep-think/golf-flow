import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Merchant, MerchantStatus } from './merchant.entity';
import { CreateMerchantDto } from './dto/create-merchant.dto';
import { UpdateMerchantDto } from './dto/update-merchant.dto';
import { User, UserRole } from '@/modules/user/user.entity';

@Injectable()
export class MerchantService {
  constructor(
    @InjectRepository(Merchant)
    private readonly merchantRepository: Repository<Merchant>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async apply(dto: CreateMerchantDto) {
    // 1. 验证验证码 (模拟)
    if (dto.code !== '123456') {
      throw new BadRequestException('验证码错误');
    }

    // 2. 查找或创建关联用户
    let user = await this.userRepository.findOne({ where: { phone: dto.phone } });
    if (!user) {
      user = this.userRepository.create({
        phone: dto.phone,
        password: 'hqsk123', // 设置默认密码
        roles: [UserRole.MERCHANT],
      });
      await this.userRepository.save(user);
    } else {
      if (!user.roles.includes(UserRole.MERCHANT)) {
        user.roles.push(UserRole.MERCHANT);
        await this.userRepository.save(user);
      }
    }

    // 3. 检查该用户是否已经申请过商户
    // 3. 检查该用户是否已经申请过商户
    let merchant = await this.merchantRepository.findOne({ where: { ownerId: user.id } });
    if (merchant) {
       // 如果已存在且是驳回状态，则视为重新提交，更新信息
       if (merchant.status === MerchantStatus.REJECTED) {
         merchant.name = dto.name;
         merchant.type = dto.type;
         merchant.status = MerchantStatus.PENDING; // 重置为待审核
         merchant.rejectReason = ''; // 清空驳回原因
         merchant.contactPhone = dto.phone;
         merchant.licenseUrl = dto.licenseUrl;
         merchant.licenseCode = dto.licenseCode;
         merchant.address = dto.address;
         merchant.legalPerson = dto.legalPerson;
         merchant.contactPerson = dto.contactPerson;
         // ownerId 不变
       } else {
         return {
           code: 0,
           message: '已存在申请记录',
           data: merchant
         };
       }
    } else {
      // 4. 创建商户申请
      merchant = this.merchantRepository.create({
        name: dto.name,
        type: dto.type,
        status: MerchantStatus.PENDING,
        ownerId: user.id,
        contactPhone: dto.phone,
        licenseUrl: dto.licenseUrl,
        licenseCode: dto.licenseCode,
        address: dto.address,
        legalPerson: dto.legalPerson,
        contactPerson: dto.contactPerson,
        createdAt: new Date(Date.now() + 8 * 60 * 60 * 1000), // 手动存入北京时间字面量
      });
    }

    await this.merchantRepository.save(merchant);

    return {
      code: 0,
      message: '提交申请成功',
      data: merchant,
    };
  }

  // 删除商户
  async delete(id: number) {
    const result = await this.merchantRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('商户不存在');
    }
    return {
      code: 0,
      message: '删除成功',
    };
  }

  async getStatus(userId: number) {
    const merchant = await this.merchantRepository.findOne({ where: { ownerId: userId } });
    return {
      code: 0,
      data: merchant || null,
    };
  }

  async update(userId: number, dto: UpdateMerchantDto) {
    const merchant = await this.merchantRepository.findOne({ where: { ownerId: userId } });
    if (!merchant) {
      throw new NotFoundException('商户不存在');
    }

    // 如果是重新提交审核，重置状态为 PENDING
    if (dto.resubmit) {
      merchant.status = MerchantStatus.PENDING;
      merchant.rejectReason = ''; // 清除驳回原因
      delete dto.resubmit; // 不保存到数据库
    }

    Object.assign(merchant, dto);
    await this.merchantRepository.save(merchant);
    return {
      code: 0,
      message: dto.resubmit ? '重新提交成功，请等待审核' : '更新成功',
      data: merchant,
    };
  }

  // 管理员：获取所有商户列表（支持筛选）
  async findAll(params?: { status?: string; keyword?: string }) {
    const queryBuilder = this.merchantRepository.createQueryBuilder('merchant')
      .leftJoinAndSelect('merchant.owner', 'owner');

    // 状态筛选
    if (params?.status && params.status !== 'all') {
      queryBuilder.andWhere('merchant.status = :status', { status: params.status });
    }

    // 关键词搜索（商户名称）
    if (params?.keyword) {
      queryBuilder.andWhere('merchant.name LIKE :keyword', { keyword: `%${params.keyword}%` });
    }

    queryBuilder.orderBy('merchant.createdAt', 'DESC');

    const list = await queryBuilder.getMany();
    return {
      code: 0,
      data: list,
    };
  }

  // 管理员：审核商户
  async audit(id: number, status: MerchantStatus, rejectReason?: string) {
    const merchant = await this.merchantRepository.findOne({ where: { id } });
    if (!merchant) {
      throw new NotFoundException('商户记录不存在');
    }
    merchant.status = status;
    if (status === MerchantStatus.REJECTED && rejectReason) {
      merchant.rejectReason = rejectReason;
    } else if (status === MerchantStatus.ACTIVE) {
      merchant.rejectReason = ''; // 通过时清除理由
    }

    await this.merchantRepository.save(merchant);
    return {
      code: 0,
      message: '审核操作成功',
      data: merchant,
    };
  }

  // 获取商户重填信息
  async getResubmitInfo(id: number) {
    const merchant = await this.merchantRepository.findOne({ where: { id } });
    if (!merchant) {
      throw new NotFoundException('商户不存在');
    }

    // 仅返回必要信息，甚至可以脱敏部分敏感信息，这里直接返回
    return {
      code: 0,
      data: merchant,
    };
  }
}

