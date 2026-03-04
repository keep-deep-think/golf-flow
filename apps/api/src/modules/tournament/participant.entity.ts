import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Tournament } from './tournament.entity';

export enum ParticipantStatus {
  SIGNED_UP = 'SIGNED_UP', // 已报名
  CHECKED_IN = 'CHECKED_IN', // 已签到
  PLAYING = 'PLAYING',     // 比赛中
  FINISHED = 'FINISHED',   // 已完赛
}

@Entity('tournament_participants')
export class TournamentParticipant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  tournamentId: number;

  @ManyToOne(() => Tournament)
  @JoinColumn({ name: 'tournamentId' })
  tournament: Tournament;

  @Column({ nullable: true })
  userId: number; // 关联系统用户ID (可选)

  @Column()
  name: string; // 参赛者姓名

  @Column({ type: 'float', default: 0 })
  handicap: number; // 差点

  @Column({
    type: 'enum',
    enum: ParticipantStatus,
    default: ParticipantStatus.SIGNED_UP,
  })
  status: ParticipantStatus;

  @CreateDateColumn()
  createdAt: Date;
}
