import { UserRole } from '@prisma/client';
export declare class CreateUserDto {
    login: string;
    email: string;
    password: string;
    role?: UserRole;
}
