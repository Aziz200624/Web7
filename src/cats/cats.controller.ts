import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  UseFilters,
  UseGuards,
} from '@nestjs/common';
import { CatsService, Cat } from './cats.service';

import { AuthGuard } from '../auth/auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { HttpExceptionFilter } from '../filters/http-exception.filter';

// A controller is responsible for handling incoming HTTP requests
// and returning responses to the client. It delegates work to
// providers (services) instead of implementing business logic itself.
@UseFilters(HttpExceptionFilter)
// Controller-scoped guard: every route in this controller is protected.
@UseGuards(AuthGuard, RolesGuard)
@Controller('cats')
export class CatsController {
  // Dependency injection: Nest automatically creates an instance of CatsService
  // and passes it into the controller constructor. We do NOT instantiate it manually.
  constructor(private readonly catsService: CatsService) {}

  @Post()
  @Roles(['admin'])
  create(@Body() cat: Cat): Cat {
    // Route-scoped role rule: only users with admin role can create cats.
    this.catsService.create(cat);
    return cat;
  }

  @Get()
  findAll(): Cat[] {
    // For the lab: demonstrate simple HttpException handling.
    throw new HttpException('Forbidden', HttpStatus.FORBIDDEN);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Cat {
    return this.catsService.findOne(id);
  }
}

