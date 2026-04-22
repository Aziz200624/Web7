import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { MeasurementDto } from './dto/measurement.dto';
import { WaterBodyDto } from './dto/water-body.dto';
import { WaterBodiesService } from './water-bodies.service';

@Controller('water-bodies')
export class WaterBodiesController {
  constructor(private readonly waterBodiesService: WaterBodiesService) {}

  @Get()
  findAll() {
    return this.waterBodiesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.waterBodiesService.findOne(id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post()
  create(@Body() dto: WaterBodyDto) {
    return this.waterBodiesService.create(dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: WaterBodyDto) {
    return this.waterBodiesService.update(id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.waterBodiesService.remove(id);
  }

  @Get(':id/measurements')
  getMeasurements(@Param('id', ParseIntPipe) id: number) {
    return this.waterBodiesService.getMeasurements(id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post(':id/measurements')
  addMeasurement(@Param('id', ParseIntPipe) id: number, @Body() dto: MeasurementDto) {
    return this.waterBodiesService.addMeasurement(id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Patch(':id/measurements/:measurementId')
  updateMeasurement(
    @Param('id', ParseIntPipe) id: number,
    @Param('measurementId', ParseIntPipe) measurementId: number,
    @Body() dto: MeasurementDto,
  ) {
    return this.waterBodiesService.updateMeasurement(id, measurementId, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':id/measurements/:measurementId')
  removeMeasurement(
    @Param('id', ParseIntPipe) id: number,
    @Param('measurementId', ParseIntPipe) measurementId: number,
  ) {
    return this.waterBodiesService.removeMeasurement(id, measurementId);
  }
}
