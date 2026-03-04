import { Controller, Post, Body, UseGuards, Request } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiBearerAuth } from "@nestjs/swagger";
import { AuthGuard } from "@nestjs/passport";
import { AuthService } from "./auth.service";
import { LoginDto } from "./dto/login.dto";

@ApiTags("认证")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  @ApiOperation({ summary: "手机号验证码登录" })
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post("send-code")
  @ApiOperation({ summary: "发送验证码" })
  async sendCode(@Body("phone") phone: string) {
    return this.authService.sendCode(phone);
  }

  @Post("change-password")
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: "修改密码" })
  async changePassword(@Request() req, @Body() dto: any) {
    return this.authService.changePassword(req.user.id, dto);
  }
}
