import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MeasurementDto } from './dto/measurement.dto';
import { WaterBodyDto } from './dto/water-body.dto';

@Injectable()
export class WaterBodiesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.waterBody.findMany({
      include: {
        passport: true,
        measurements: true,
      },
    });
  }

  findOne(id: number) {
    return this.prisma.waterBody.findUnique({
      where: { id },
      include: {
        passport: true,
        measurements: true,
      },
    });
  }

  create(data: WaterBodyDto) {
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
              create: {
                ...data.passport,
              },
            }
          : undefined,
      },
      include: {
        passport: true,
        measurements: true,
      },
    });
  }

  update(id: number, data: WaterBodyDto) {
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

  remove(id: number) {
    return this.prisma.waterBody.delete({ where: { id } });
  }

  addMeasurement(waterBodyId: number, data: MeasurementDto) {
    return this.prisma.measurement.create({
      data: {
        waterBodyId,
        ...data,
      },
    });
  }

  getMeasurements(waterBodyId: number) {
    return this.prisma.measurement.findMany({
      where: { waterBodyId },
      orderBy: { recordDate: 'desc' },
    });
  }

  updateMeasurement(waterBodyId: number, measurementId: number, data: MeasurementDto) {
    return this.prisma.measurement.update({
      where: { id: measurementId },
      data,
    });
  }

  removeMeasurement(waterBodyId: number, measurementId: number) {
    return this.prisma.measurement.delete({
      where: { id: measurementId },
    });
  }
}
