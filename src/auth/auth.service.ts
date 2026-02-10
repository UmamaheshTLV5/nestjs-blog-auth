import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async register(data: any) {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    return {
      message: 'User registered successfully',
      email: data.email,
      password: hashedPassword,
    };
  }

  async login(data: any) {
    const payload = {
      email: data.email,
      sub: 1,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
