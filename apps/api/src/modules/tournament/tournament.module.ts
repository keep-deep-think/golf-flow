import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TournamentParticipant } from './participant.entity';
import { TournamentGroup } from './group.entity';
import { Tournament } from './tournament.entity';
import { Merchant } from '@/modules/merchant/merchant.entity';
import { TournamentController } from './tournament.controller';
import { TournamentService } from './tournament.service';

@Module({
  imports: [TypeOrmModule.forFeature([Tournament, Merchant, TournamentParticipant, TournamentGroup])],
  controllers: [TournamentController],
  providers: [TournamentService],
})
export class TournamentModule {}
