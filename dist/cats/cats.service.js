"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatsService = void 0;
const common_1 = require("@nestjs/common");
// A provider in NestJS is a class that can be injected as a dependency.
// It usually contains business logic or data access logic and is managed
// by Nest's IoC (Inversion of Control) container.
let CatsService = class CatsService {
    constructor() {
        // Seed data for testing ParseIntPipe + service logic.
        // POST /cats is forbidden in this lab, so we keep initial values.
        this.cats = [
            { name: 'Erlin', age: 11, breed: 'ginger' },
        ];
    }
    create(cat) {
        this.cats.push(cat);
    }
    findAll() {
        return this.cats;
    }
    findOne(id) {
        // Lab requirement: find a cat by "age" === id
        const cat = this.cats.find((c) => c.age === id);
        if (!cat) {
            throw new common_1.HttpException('Cat not found', common_1.HttpStatus.NOT_FOUND);
        }
        return cat;
    }
};
exports.CatsService = CatsService;
exports.CatsService = CatsService = __decorate([
    (0, common_1.Injectable)()
], CatsService);
//# sourceMappingURL=cats.service.js.map