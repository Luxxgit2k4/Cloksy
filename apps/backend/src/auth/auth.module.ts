import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
// import the PrismaModule
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  // any component in the Auth can use the PrismaService
  imports: [PrismaModule],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
