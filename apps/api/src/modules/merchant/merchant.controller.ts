import { Body, Controller, Delete, Get, Param, Post, Put, Query, Request, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { MerchantService } from './merchant.service';
import { CreateMerchantDto } from './dto/create-merchant.dto';
import { UpdateMerchantDto } from './dto/update-merchant.dto';
import { AuthGuard } from '@nestjs/passport';
import { MerchantStatus } from './merchant.entity';

@ApiTags('商户管理')
@Controller('merchant')
export class MerchantController {
  constructor(private readonly merchantService: MerchantService) {}

  @Post('apply')
  @ApiOperation({ summary: '商户入驻申请' })
  async apply(@Body() dto: CreateMerchantDto) {
    return this.merchantService.apply(dto);
  }

  // ... (省略中间代码)



  @Delete(':id')
  @ApiOperation({ summary: '管理员删除商户' })
  async delete(@Param('id') id: string) {
    return this.merchantService.delete(+id);
  }
  @Get('status')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: '获取我的商户申请状态' })
  async getStatus(@Request() req) {
    return this.merchantService.getStatus(req.user.id);
  }

  @Get('profile')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: '获取商户详情' })
  async getProfile(@Request() req) {
    return this.merchantService.getStatus(req.user.id);
  }

  @Put('profile')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: '更新商户信息' })
  async updateProfile(@Request() req, @Body() dto: UpdateMerchantDto) {
    return this.merchantService.update(req.user.id, dto);
  }

  // --- 管理员端接口 ---

  @Get('all')
  // @UseGuards(AuthGuard('jwt')) // 演示期间先放开或仅用基础校验
  @ApiOperation({ summary: '管理员获取所有商户列表' })
  async findAll(
    @Query('status') status?: string,
    @Query('keyword') keyword?: string,
  ) {
    return this.merchantService.findAll({ status, keyword });
  }

  @Post(':id/audit')
  @ApiOperation({ summary: '管理员审核商户' })
  async audit(
    @Param('id') id: string,
    @Body('status') status: MerchantStatus,
    @Body('rejectReason') rejectReason?: string
  ) {
    return this.merchantService.audit(+id, status, rejectReason);
  }

  @Get(':id/resubmit-info')
  @ApiOperation({ summary: '获取驳回商户的重填信息（公开接口）' })
  async getResubmitInfo(@Param('id') id: string) {
    return this.merchantService.getResubmitInfo(+id);
  }
}

