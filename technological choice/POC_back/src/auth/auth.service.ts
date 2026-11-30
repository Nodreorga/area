import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

const user_list = [{email: "test@test.com", name: "test1"}, {email: "test2@test.com", name: "test2"}];

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string): Promise<any> {
    return user_list.find(user => user.email === email)
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.name};
    const token = this.jwtService.sign(payload);
    return {
      access_token: token,
      user,
    };
  }
}
