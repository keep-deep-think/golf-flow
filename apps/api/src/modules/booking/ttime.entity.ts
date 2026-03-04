import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Merchant } from '@/modules/merchant/merchant.entity';

export enum TTimeStatus {
  AVAILABLE = 'AVAILABLE',
  LOCKED = 'LOCKED',   // 锁定中 (下单未支付)
  BOOKED = 'BOOKED',   // 已预订
  CLOSED = 'CLOSED',   // 关闭/不可用
}

@Entity('t_times')
export class TTime {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  merchantId: number;

  @ManyToOne(() => Merchant)
  @JoinColumn({ name: 'merchantId' })
  merchant: Merchant;

  @Column({ type: 'date' })
  date: string; // YYYY-MM-DD

  @Column({ type: 'time' })
  time: string; // HH:mm:ss

  @Column({ default: 1 })
  tee: number; // 1 or 10

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({
    type: 'enum',
    enum: TTimeStatus,
    default: TTimeStatus.AVAILABLE,
  })
  status: TTimeStatus;

  @Column({ default: 4 })
  maxPlayers: number;

  @Column({ default: 0 })
  currentPlayers: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
