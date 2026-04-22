import { UserRole } from '@prisma/client';
export declare class UpdateUserDto {
    login?: string;
    email?: string;
    password?: string;
    role?: UserRole;
}
