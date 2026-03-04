import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Merchant } from '@/modules/merchant/merchant.entity';

export enum TournamentStatus {
  DRAFT = 'DRAFT',        // 草稿
  PUBLISHED = 'PUBLISHED', // 已发布/报名中
  ONGOING = 'ONGOING',    // 进行中
  COMPLETED = 'COMPLETED', // 已结束
  CANCELLED = 'CANCELLED', // 已取消
}

export enum TournamentType {
  STROKE = 'STROKE',     // 比杆赛
  MATCH = 'MATCH',       // 比洞赛
  SCRAMBLE = 'SCRAMBLE', // 最佳球位
}

@Entity('tournaments')
export class Tournament {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'datetime' })
  startTime: Date;

  @Column({
    type: 'enum',
    enum: TournamentType,
    default: TournamentType.STROKE,
  })
  type: TournamentType;

  @Column({
    type: 'enum',
    enum: TournamentStatus,
    default: TournamentStatus.DRAFT,
  })
  status: TournamentStatus;

  @Column({ default: 0 })
  maxParticipants: number;

  @Column({ default: 0 })
  currentParticipants: number;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'text', nullable: true })
  rules: string;

  @Column()
  merchantId: number;

  @ManyToOne(() => Merchant)
  @JoinColumn({ name: 'merchantId' })
  merchant: Merchant;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
