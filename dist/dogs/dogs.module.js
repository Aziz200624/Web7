"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DogsModule = void 0;
const common_1 = require("@nestjs/common");
const dogs_controller_1 = require("./dogs.controller");
const dogs_service_1 = require("./dogs.service");
let DogsModule = class DogsModule {
};
exports.DogsModule = DogsModule;
exports.DogsModule = DogsModule = __decorate([
    (0, common_1.Module)({
        controllers: [dogs_controller_1.DogsController],
        providers: [dogs_service_1.DogsService],
        exports: [
            dogs_service_1.DogsService,
            // If the same provider class is registered in multiple modules,
            // Nest creates separate instances scoped to each module. This can
            // lead to unexpected behavior (e.g., duplicated state) and makes
            // it harder to reason about your dependencies. The recommended
            // pattern is to register a provider in exactly one module and
            // export it from there if other modules need it.
        ],
    })
], DogsModule);
//# sourceMappingURL=dogs.module.js.map