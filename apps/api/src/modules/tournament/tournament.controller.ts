import { Body, Controller, Get, Post, Patch, Param, Request, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { TournamentService } from './tournament.service';
import { CreateTournamentDto } from './dto/create-tournament.dto';
import { TournamentStatus } from './tournament.entity';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('赛事管理')
@Controller('tournament')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
export class TournamentController {
  constructor(private readonly tournamentService: TournamentService) {}

  @Post()
  @ApiOperation({ summary: '创建赛事' })
  async create(@Request() req, @Body() dto: CreateTournamentDto) {
    return this.tournamentService.create(req.user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: '获取我的赛事列表' })
  async findAll(@Request() req) {
    return this.tournamentService.findAll(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取赛事详情' })
  async findOne(@Param('id') id: string) {
    return this.tournamentService.findOne(+id);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: '更新赛事状态' })
  async updateStatus(@Param('id') id: string, @Body('status') status: TournamentStatus) {
    return this.tournamentService.updateStatus(+id, status);
  }

  @Post(':id/participants/mock')
  async mockParticipants(@Param('id') id: string, @Body('count') count: number) {
    return this.tournamentService.mockParticipants(+id, count);
  }

  @Post(':id/pairing/auto')
  @ApiOperation({ summary: '自动排组' })
  async autoPairing(@Param('id') id: string) {
    return this.tournamentService.autoPairing(+id);
  }

  @Get(':id/groups')
  @ApiOperation({ summary: '获取分组列表' })
  async getGroups(@Param('id') id: string) {
    return this.tournamentService.getGroups(+id);
  }
}
