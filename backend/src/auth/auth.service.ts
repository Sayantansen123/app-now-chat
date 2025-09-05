import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from 'src/user/schemas/user.schema';

@Injectable()
export class AuthService {
  //injects user model and the jwt services within the class
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private jwtService: JwtService,
  ) {}

  //register service which take username , email ,password
  //hashes the password and create a user with it
  async register(username: string, email: string, password: string) {
    const hashed = await bcrypt.hash(password, 10);
    const user = new this.userModel({ username, email, password: hashed });
    return user.save();
  }

  //validating user with username , password checks if user is given correct credential or not
  async validateUser(username: string, password: string) {
    const user = await this.userModel.findOne({ username });
    if (!user) throw new UnauthorizedException('User not found');

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new UnauthorizedException('Invalid password');

    return user;
  }

  //if user logs in it takes sub and username then by this data it generates
  //access token and refresh token will be return by this service
  async login(user: any) {
    const payload = { sub: user._id, username: user.username };
    return {
      accessToken: this.jwtService.sign(payload, { expiresIn: '15m' }),
      refreshToken: this.jwtService.sign(payload, { expiresIn: '7d' }),
    };
  }

  //generates the refresh token and stores in and refresh the access token
  async refresh(userId: string, username: string) {
    const payload = { sub: userId, username };
    return {
      accessToken: this.jwtService.sign(payload, { expiresIn: '15m' }),
    };
  }
}
