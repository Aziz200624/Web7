"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoggerMiddleware = void 0;
const common_1 = require("@nestjs/common");
let LoggerMiddleware = class LoggerMiddleware {
    use(req, _res, next) {
        var _a;
        const method = req.method;
        const url = (_a = req.originalUrl) !== null && _a !== void 0 ? _a : req.url;
        // Always log method (requirement).
        console.log(`[LoggerMiddleware] Method: ${method} Url: ${url}`);
        // If body was already parsed by the time middleware runs, log it immediately.
        const hasParsedBody = typeof req.body !== 'undefined' &&
            req.body !== null &&
            (typeof req.body !== 'object' ||
                Object.keys(req.body).length > 0);
        if (hasParsedBody) {
            console.log('[LoggerMiddleware] Body (parsed):', req.body);
        }
        // Examine req event emitter (requirement). We listen without blocking the request.
        // If request stream already ended, these events won't fire; that's OK.
        let raw = '';
        req.on('data', (chunk) => {
            raw += chunk.toString('utf8');
        });
        req.on('end', () => {
            if (raw.length > 0) {
                console.log('[LoggerMiddleware] Body (raw):', raw);
            }
            else if (!hasParsedBody) {
                console.log('[LoggerMiddleware] Body: <empty>');
            }
        });
        req.on('error', (err) => {
            console.log('[LoggerMiddleware] Request stream error:', err instanceof Error ? err.message : err);
        });
        // Important: do not forget next(), otherwise request will hang.
        next();
    }
};
exports.LoggerMiddleware = LoggerMiddleware;
exports.LoggerMiddleware = LoggerMiddleware = __decorate([
    (0, common_1.Injectable)()
], LoggerMiddleware);
//# sourceMappingURL=logger.middleware.js.map