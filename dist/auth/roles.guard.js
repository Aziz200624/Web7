"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RolesGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const roles_decorator_1 = require("./roles.decorator");
let RolesGuard = class RolesGuard {
    constructor(reflector) {
        this.reflector = reflector;
    }
    canActivate(context) {
        // 1) Read required roles from route/controller metadata.
        const requiredRoles = this.reflector.getAllAndOverride(roles_decorator_1.Roles, [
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
        request.user = { role: role !== null && role !== void 0 ? role : 'user' };
        // 3) Compare current user role with allowed roles.
        return requiredRoles.includes(request.user.role);
    }
};
exports.RolesGuard = RolesGuard;
exports.RolesGuard = RolesGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.Reflector])
], RolesGuard);
//# sourceMappingURL=roles.guard.js.map