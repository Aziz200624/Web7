import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Roles } from './roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 1) Read required roles from route/controller metadata.
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(Roles, [
      context.getHandler(),
      context.getClass(),
    ]);

    // If route has no @Roles metadata, allow by default.
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    // 2) Get request and set mock user role (for lab learning purpose).
    const request = context.switchToHttp().getRequest();
    const roleFromHeader = request.headers['x-role'];
    const role = Array.isArray(roleFromHeader) ? roleFromHeader[0] : roleFromHeader;
    request.user = { role: role ?? 'user' };

    // 3) Compare current user role with allowed roles.
    return requiredRoles.includes(request.user.role);
  }
}

