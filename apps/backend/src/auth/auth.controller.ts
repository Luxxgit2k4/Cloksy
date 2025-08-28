import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';

// all routes here will start with /auth
@Controller('auth')
export class AuthController {
  // inject AuthService so we can call the logic from service
  constructor(private readonly authService: AuthService) {}

  // POST /auth/signup
  
  @Post('signup')
  create(@Body() createAuthDto: CreateAuthDto) {  // takes body from request, validates against CreateAuthDto
    return this.authService.create(createAuthDto);// then calls service.create() to handle the actual signup
  }
}
