import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(dto: CreateUserDto): import(".prisma/client").Prisma.Prisma__UserClient<{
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
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        login: string;
        email: string;
        role: import(".prisma/client").$Enums.UserRole;
    }[]>;
    findOne(id: number): import(".prisma/client").Prisma.Prisma__UserClient<{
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
    update(id: number, dto: UpdateUserDto): import(".prisma/client").Prisma.Prisma__UserClient<{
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
