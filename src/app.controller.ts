import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService} from './app.service';
import { AuthService } from './auth/auth.service';
import { SignService } from './sign/sign.service';

@Controller('ewallet')
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly authservice:AuthService,
    private readonly signservice:SignService
  ) {}

  @Get('hello')
  getHello(): string {
    return this.appService.getHello();
  }
  
  @Post('login')
  login(@Body() user:any) {
    return this.authservice.login(user);
  }

  @Post('sign')
  sign(@Body() user:any){
    return this.signservice.sign(user);
  }

}
