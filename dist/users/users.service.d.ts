import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        login: string;
        email: string;
        role: import(".prisma/client").$Enums.UserRole;
    }[]>;
    findById(id: number): import(".prisma/client").Prisma.Prisma__UserClient<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        login: string;
        email: string;
        password: string;
        role: import(".prisma/client").$Enums.UserRole;
        avatarUrl: string | null;
        bio: string | null;
        mime: string | null;
        timestamp: Date;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    findByLogin(login: string): import(".prisma/client").Prisma.Prisma__UserClient<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        login: string;
        email: string;
        password: string;
        role: import(".prisma/client").$Enums.UserRole;
        avatarUrl: string | null;
        bio: string | null;
        mime: string | null;
        timestamp: Date;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    findByEmail(email: string): import(".prisma/client").Prisma.Prisma__UserClient<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        login: string;
        email: string;
        password: string;
        role: import(".prisma/client").$Enums.UserRole;
        avatarUrl: string | null;
        bio: string | null;
        mime: string | null;
        timestamp: Date;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    create(data: CreateUserDto): import(".prisma/client").Prisma.Prisma__UserClient<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        login: string;
        email: string;
        password: string;
        role: import(".prisma/client").$Enums.UserRole;
        avatarUrl: string | null;
        bio: string | null;
        mime: string | null;
        timestamp: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    update(id: number, data: UpdateUserDto): import(".prisma/client").Prisma.Prisma__UserClient<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        login: string;
        email: string;
        password: string;
        role: import(".prisma/client").$Enums.UserRole;
        avatarUrl: string | null;
        bio: string | null;
        mime: string | null;
        timestamp: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    remove(id: number): import(".prisma/client").Prisma.Prisma__UserClient<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        login: string;
        email: string;
        password: string;
        role: import(".prisma/client").$Enums.UserRole;
        avatarUrl: string | null;
        bio: string | null;
        mime: string | null;
        timestamp: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
