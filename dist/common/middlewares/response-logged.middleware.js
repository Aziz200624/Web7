"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResponseLoggedMiddleware = void 0;
const common_1 = require("@nestjs/common");
let ResponseLoggedMiddleware = class ResponseLoggedMiddleware {
    use(req, res, next) {
        const start = process.hrtime.bigint();
        res.on('finish', () => {
            const durationMs = Number(process.hrtime.bigint() - start) / 1e6;
            const baseUrl = req.baseUrl || '';
            const statusCode = res.statusCode;
            console.log(`[ResponseLoggedMiddleware] BaseUrl: ${baseUrl} StatusCode: ${statusCode} ResponseTime: ${durationMs.toFixed(1)}ms`);
        });
        next();
    }
};
exports.ResponseLoggedMiddleware = ResponseLoggedMiddleware;
exports.ResponseLoggedMiddleware = ResponseLoggedMiddleware = __decorate([
    (0, common_1.Injectable)()
], ResponseLoggedMiddleware);
//# sourceMappingURL=response-logged.middleware.js.map