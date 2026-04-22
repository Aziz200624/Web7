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
exports.WaterBodiesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let WaterBodiesService = class WaterBodiesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll() {
        return this.prisma.waterBody.findMany({
            include: {
                passport: true,
                measurements: true,
            },
        });
    }
    findOne(id) {
        return this.prisma.waterBody.findUnique({
            where: { id },
            include: {
                passport: true,
                measurements: true,
            },
        });
    }
    create(data) {
        return this.prisma.waterBody.create({
            data: {
                cadastralNumber: data.cadastralNumber,
                locationDesc: data.locationDesc,
                district: data.district,
                name: data.name,
                longitude: data.longitude,
                latitude: data.latitude,
                boundaries: data.boundaries,
                passport: data.passport
                    ? {
                        create: Object.assign({}, data.passport),
                    }
                    : undefined,
            },
            include: {
                passport: true,
                measurements: true,
            },
        });
    }
    update(id, data) {
        return this.prisma.waterBody.update({
            where: { id },
            data: {
                cadastralNumber: data.cadastralNumber,
                locationDesc: data.locationDesc,
                district: data.district,
                name: data.name,
                longitude: data.longitude,
                latitude: data.latitude,
                boundaries: data.boundaries,
            },
        });
    }
    remove(id) {
        return this.prisma.waterBody.delete({ where: { id } });
    }
    addMeasurement(waterBodyId, data) {
        return this.prisma.measurement.create({
            data: Object.assign({ waterBodyId }, data),
        });
    }
    getMeasurements(waterBodyId) {
        return this.prisma.measurement.findMany({
            where: { waterBodyId },
            orderBy: { recordDate: 'desc' },
        });
    }
    updateMeasurement(waterBodyId, measurementId, data) {
        return this.prisma.measurement.update({
            where: { id: measurementId },
            data,
        });
    }
    removeMeasurement(waterBodyId, measurementId) {
        return this.prisma.measurement.delete({
            where: { id: measurementId },
        });
    }
};
exports.WaterBodiesService = WaterBodiesService;
exports.WaterBodiesService = WaterBodiesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], WaterBodiesService);
//# sourceMappingURL=water-bodies.service.js.map