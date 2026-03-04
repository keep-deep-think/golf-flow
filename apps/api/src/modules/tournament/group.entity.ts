import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Tournament } from './tournament.entity';

@Entity('tournament_groups')
export class TournamentGroup {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  tournamentId: number;

  @ManyToOne(() => Tournament)
  @JoinColumn({ name: 'tournamentId' })
  tournament: Tournament;

  @Column()
  groupIndex: number; // 第几组

  @Column({ default: 1 })
  startHole: number; // 出发球洞

  @Column({ type: 'datetime', nullable: true })
  startTime: Date; // 出发时间

  @Column({ type: 'simple-json' })
  players: any[]; // 存储该组选手的简要信息 (id, name, handicap)

  @CreateDateColumn()
  createdAt: Date;
}
