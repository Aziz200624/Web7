import { Request } from 'express';
import { AuthService } from './auth.service';
import { AuthDto, LoginDto } from './dto/auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: AuthDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    refresh(req: Request & {
        user: {
            sub: number;
            login: string;
            role: 'ADMIN' | 'CLIENT';
        };
    }): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
}
