import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    /*
      Guards are used for authorization:
      - They run after middleware and before controllers.
      - They decide whether request can reach route handler.
      - Return true => allow, false => deny.

      Key difference from middleware:
      - Middleware does not know the final route handler.
      - Guards have ExecutionContext, so they can read route metadata (e.g. roles).
    */
    const request = context.switchToHttp().getRequest();
    const token = request.headers['authorization'] ?? request.headers['x-token'];

    if (token) {
      return true;
    }

    return false;
  }
}

