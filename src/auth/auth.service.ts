import { ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserRole } from '@prisma/client';
import { UsersService } from '../users/users.service';
import { AuthDto, LoginDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: AuthDto) {
    const byLogin = await this.usersService.findByLogin(dto.login);
    if (byLogin) {
      throw new ForbiddenException('User login already exists');
    }

    const byEmail = await this.usersService.findByEmail(dto.email);
    if (byEmail) {
      throw new ForbiddenException('User email already exists');
    }

    const hash = await bcrypt.hash(dto.password, 10);
    const user = await this.usersService.create({
      ...dto,
      password: hash,
      role: UserRole.CLIENT,
    });

    return this.generateTokens(user.id, user.login, user.role);
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByLogin(dto.login);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordMatches = await bcrypt.compare(dto.password, user.password);
    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.generateTokens(user.id, user.login, user.role);
  }

  async refresh(userId: number, login: string, role: UserRole) {
    return this.generateTokens(userId, login, role);
  }

  async generateTokens(userId: number, login: string, role: UserRole) {
    const payload = { sub: userId, login, role };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: process.env.JWT_SECRET,
        expiresIn: '15m',
      }),
      this.jwtService.signAsync(payload, {
        secret: process.env.JWT_REFRESH_SECRET,
        expiresIn: '7d',
      }),
    ]);

    return {
      accessToken,
      refreshToken,
    };
  }
}
