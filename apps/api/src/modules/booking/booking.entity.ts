import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { TTime } from './ttime.entity';
import { User } from '@/modules/user/user.entity';

export enum BookingStatus {
  PENDING = 'PENDING',       // 待支付/待确认
  CONFIRMED = 'CONFIRMED',   // 已确认
  COMPLETED = 'COMPLETED',   // 已完成
  CANCELLED = 'CANCELLED',   // 已取消
}

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  tTimeId: number;

  @ManyToOne(() => TTime)
  @JoinColumn({ name: 'tTimeId' })
  tTime: TTime;

  @Column()
  userId: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  contactName: string;

  @Column()
  contactPhone: string;

  @Column({ default: 1 })
  playerCount: number;

  @Column({ type: 'json', nullable: true })
  playerNames: string[]; // 球员名单

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalPrice: number;

  @Column({
    type: 'enum',
    enum: BookingStatus,
    default: BookingStatus.PENDING,
  })
  status: BookingStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
