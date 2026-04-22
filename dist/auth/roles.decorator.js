"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Roles = void 0;
const core_1 = require("@nestjs/core");
// Stores allowed roles in route metadata, e.g. @Roles('admin')
exports.Roles = core_1.Reflector.createDecorator();
//# sourceMappingURL=roles.decorator.js.map