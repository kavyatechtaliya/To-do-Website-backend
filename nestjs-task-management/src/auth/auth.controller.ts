import { authCredential } from './dto/auth-credentials.dto';
import { User } from 'src/tasks/user.entity';
import { Controller, Post, Body, Injectable } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard, PassportModule } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('/signup')
  createUser(@Body() authCredentials: authCredential): Promise<User> {
    return this.authService.signUp(authCredentials);
  }

  @Post('/signin')
  LoginUser(@Body() authCredentials: authCredential): Promise<{ accessToken }> {
    return this.authService.signIn(authCredentials);
  }
}
