import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { SignModule } from './sign/sign.module';

@Module({
  imports: [AuthModule, SignModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
