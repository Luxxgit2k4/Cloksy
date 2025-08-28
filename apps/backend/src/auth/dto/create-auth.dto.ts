// importing validation tools from a library that NestJS uses
import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

// this is the DTO which is a class that defines the data we expect for a new user
export class CreateAuthDto {
   /* @IsEmail() is a decorator it's a label that tells NestJS
  make sure the email property is a valid email address */
     @IsEmail()
  @IsNotEmpty() 
  email: string;

  // make sure the password is a string and is at least 8 characters long
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  @IsString()
  @IsNotEmpty()
  password: string;

   // make sure the role is a string and is not empty
   @IsString()
  @IsNotEmpty()
  role: string;
}
