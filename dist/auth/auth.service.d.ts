import { JwtService } from '@nestjs/jwt';
import { UserRole } from '@prisma/client';
import { UsersService } from '../users/users.service';
import { AuthDto, LoginDto } from './dto/auth.dto';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    register(dto: AuthDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    refresh(userId: number, login: string, role: UserRole): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    generateTokens(userId: number, login: string, role: UserRole): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
}
