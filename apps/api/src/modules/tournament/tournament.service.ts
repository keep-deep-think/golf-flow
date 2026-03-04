import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tournament, TournamentStatus } from './tournament.entity';
import { CreateTournamentDto } from './dto/create-tournament.dto';
import { Merchant } from '@/modules/merchant/merchant.entity';
import { TournamentParticipant, ParticipantStatus } from './participant.entity';
import { TournamentGroup } from './group.entity';

@Injectable()
export class TournamentService {
  constructor(
    @InjectRepository(Tournament)
    private readonly tournamentRepository: Repository<Tournament>,
    @InjectRepository(Merchant)
    private readonly merchantRepository: Repository<Merchant>,
    @InjectRepository(TournamentParticipant)
    private readonly participantRepository: Repository<TournamentParticipant>,
    @InjectRepository(TournamentGroup)
    private readonly groupRepository: Repository<TournamentGroup>,
  ) {}

  async create(userId: number, dto: CreateTournamentDto) {
    const merchant = await this.merchantRepository.findOne({ where: { ownerId: userId } });
    if (!merchant) {
      throw new BadRequestException('请先申请成为商户');
    }

    const tournament = this.tournamentRepository.create({
      ...dto,
      merchantId: merchant.id,
      status: TournamentStatus.DRAFT,
    });

    return this.tournamentRepository.save(tournament);
  }

  async findAll(userId: number) {
    const merchant = await this.merchantRepository.findOne({ where: { ownerId: userId } });
    if (!merchant) return [];

    const queryBuilder = this.tournamentRepository.createQueryBuilder('tournament');
    queryBuilder.where('tournament.merchantId = :merchantId', { merchantId: merchant.id });

    // 排序逻辑：进行中 > 未开始 > 已结束
    // 结合 status 字段和时间判断 (为了兼容前端的时间推算逻辑)
    // 1.这里假设 ONGOING 或者 (非 COMPLETED 且 时间已到) 视为进行中
    // 2.DRAFT/PUBLISHED 且 时间未到 视为未开始
    // 3.COMPLETED 视为已结束
    // 排序逻辑：
    // 第一优先级：自定义状态顺序 (进行中 > 未开始 > 已结束)
    queryBuilder.addOrderBy(
      `CASE
        WHEN tournament.status = 'ONGOING' THEN 1
        WHEN (tournament.status != 'COMPLETED' AND tournament.status != 'CANCELLED' AND tournament.startTime <= NOW()) THEN 1
        WHEN (tournament.status = 'DRAFT' OR tournament.status = 'PUBLISHED') AND tournament.startTime > NOW() THEN 2
        WHEN tournament.status = 'COMPLETED' OR tournament.status = 'CANCELLED' THEN 3
        ELSE 4
      END`,
      'ASC',
    );

    // 第二优先级：时间排序
    // 对于第2组 (未开始)，按时间正序 (startTime ASC) -> 将来最近的在前面
    // 对于其他组，按时间倒序 (startTime DESC) -> 最近发生的在前面
    queryBuilder.addOrderBy(
      `CASE
        WHEN (tournament.status = 'DRAFT' OR tournament.status = 'PUBLISHED') AND tournament.startTime > NOW() THEN 0
        ELSE 1
      END`, // 先区分是否是“未开始”组 (其实上面status排序已经分组了，这里为了保险起见，或者直接写分开的Order By)
      'ASC'
    );

    // 实际上 TypeORM/SQL 中要实现组内不同方向排序，通常写法：
    // ORDER BY (status_rank), (CASE WHEN status_rank=2 THEN start_time ELSE NULL END) ASC, (CASE WHEN status_rank!=2 THEN start_time ELSE NULL END) DESC
    // 但复用上面的 status_rank 表达式比较罗嗦，简化一下只由 status 判断

    queryBuilder.addOrderBy(
      `CASE
        WHEN (tournament.status = 'DRAFT' OR tournament.status = 'PUBLISHED') AND tournament.startTime > NOW() THEN tournament.startTime
        ELSE NULL
      END`,
      'ASC',
    );

    queryBuilder.addOrderBy(
      `CASE
        WHEN NOT ((tournament.status = 'DRAFT' OR tournament.status = 'PUBLISHED') AND tournament.startTime > NOW()) THEN tournament.startTime
        ELSE NULL
      END`,
      'DESC',
    );

    return queryBuilder.getMany();
  }

  async findOne(id: number) {
    const tournament = await this.tournamentRepository.findOne({ where: { id } });
    if (!tournament) throw new NotFoundException('赛事不存在');
    return tournament;
  }

  async updateStatus(id: number, status: TournamentStatus) {
    const tournament = await this.findOne(id);
    tournament.status = status;
    return this.tournamentRepository.save(tournament);
  }

  async mockParticipants(id: number, count: number = 72) {
    const tournament = await this.findOne(id);

    const names = [
      '张伟', '王伟', '王芳', '李伟', '王秀英', '李秀英', '李娜', '张秀英', '刘伟', '张敏', '李静', '张丽', '王静', '王丽', '李强', '张静', '李敏', '王敏', '王磊', '李军',
      '刘洋', '王勇', '张勇', '王艳', '李杰', '张磊', '王强', '王杰', '李艳', '张涛', '王涛', '李明', '谢霆锋', '刘德华', '张学友', '黎明', '郭富城', '周杰伦', '陈奕迅',
      '林俊杰', '王力宏', '陶喆', '周星驰', '成龙', '李连杰', '甄子丹', '吴京', '沈腾', '马丽', '贾玲', '张小斐', '岳云鹏', '孙越', '郭德纲', '于谦', '赵本山', '宋丹丹',
      '范伟', '黄渤', '徐峥', '王宝强', '黄晓明', '邓超', '孙俪', '杨幂', '赵丽颖', '刘亦菲', '迪丽热巴', '古力娜扎', '杨紫', '关晓彤', '鹿晗', '吴亦凡', '张艺兴', '黄子韬'
    ];

    const participants = [];
    for (let i = 0; i < count; i++) {
      const name = names[Math.floor(Math.random() * names.length)] + (i + 1); // 避免重复
      const handicap = parseFloat((Math.random() * 30).toFixed(1)); // 0-30 随机差点

      participants.push(this.participantRepository.create({
        tournamentId: tournament.id,
        name,
        handicap,
        status: ParticipantStatus.SIGNED_UP,
      }));
    }

    await this.participantRepository.save(participants);

    // 更新参赛人数
    tournament.currentParticipants += count;
    // 如果报名人数超过最大人数，也就这样了，模拟数据嘛

    return this.tournamentRepository.save(tournament);
  }

  async autoPairing(id: number) {
    const tournament = await this.findOne(id);
    const participants = await this.participantRepository.find({
      where: { tournamentId: id, status: ParticipantStatus.SIGNED_UP },
    });

    if (participants.length === 0) {
      throw new BadRequestException('暂无报名人员');
    }

    // 简单随机打乱
    const shuffled = participants.sort(() => 0.5 - Math.random());
    const groups = [];
    const groupSize = 4;

    // 清除旧的分组
    await this.groupRepository.delete({ tournamentId: id });

    for (let i = 0; i < shuffled.length; i += groupSize) {
      const chunk = shuffled.slice(i, i + groupSize);
      const groupIndex = Math.floor(i / groupSize) + 1;

      const group = this.groupRepository.create({
        tournamentId: id,
        groupIndex,
        startHole: (groupIndex % 18) || 18, // 简单分配 1-18 洞
        startTime: tournament.startTime,
        players: chunk.map(p => ({
          id: p.id,
          name: p.name,
          handicap: p.handicap
        }))
      });

      groups.push(group);

      // 更新选手状态
      for (const p of chunk) {
        p.status = ParticipantStatus.PLAYING;
        await this.participantRepository.save(p);
      }
    }

    return this.groupRepository.save(groups);
  }

  async getGroups(tournamentId: number) {
    return this.groupRepository.find({
      where: { tournamentId },
      order: { groupIndex: 'ASC' },
    });
  }
}
