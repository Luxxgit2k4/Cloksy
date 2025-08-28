import { Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
// importing bcrypt for password hashing
import * as bcrypt from 'bcrypt'

// importing PrismaService
import { PrismaService } from '../prisma/prisma.service';

// `@Injectable()` is a decorator that tells NestJS
// "This is a 'Service'. Other parts of the app can use it."
@Injectable()
export class AuthService {
    // connecting to database via Prisma 
   constructor(private prisma: PrismaService) {}

  // create user
  async create(createAuthDto: CreateAuthDto) {
    const { email, password, role } = createAuthDto;

    // hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);
   
    // add user into db
    const newUser = await this.prisma.users.create({
      data: {
        email: email,
        password_hash: hashedPassword,
        role: role,
        display_name: '',
        // display_name and avatar_url empty for now
        avatar_url: '',
      },
    });
    
    // don’t return password hash
    const { password_hash, ...result } = newUser;
    
    return result;
  }
}
