import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from 'src/tasks/user.entity';
import { authCredential } from './dto/auth-credentials.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { jwtPayload } from './jwt-payload.interface';

@Injectable()
export class AuthService {
  save: any;
  constructor(
    @InjectModel(User)
    private UserModel: typeof User,
    private jwtService: JwtService,
  ) {}

  async signUp(authCredentials: authCredential): Promise<User> {
    const { username, password } = authCredentials;
    try {
      const salt = await bcrypt.genSalt();
      const hashedPassword = await bcrypt.hash(password, salt);

      const user = await this.UserModel.create({
        username,
        password: hashedPassword,
      });

      return user;
    } catch (error) {
      console.log('Error creating user', error);
      throw error;
    }
  }

  async signIn(authCredentials: authCredential): Promise<{ accessToken }> {
    const { username, password } = authCredentials;
    const user = await this.UserModel.findOne({
      where: { username },
    });
    console.log(`User is`, user);
    if (user && (await bcrypt.compare(password, user.password))) {
      const payload: jwtPayload = { username };
      console.log(`payload is`, payload);
      const accessToken: string = await this.jwtService.sign(payload);
      console.log(accessToken);
      return { accessToken };
    } else {
      throw new UnauthorizedException('User Not found Credential');
    }
  }
}
