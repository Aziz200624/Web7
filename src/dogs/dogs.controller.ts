import { Body, Controller, Get, Post } from '@nestjs/common';
import { DogsService, Dog } from './dogs.service';

@Controller('dogs')
export class DogsController {
  // Dependency injection again: DogsService instance is provided by Nest's container.
  constructor(private readonly dogsService: DogsService) {}

  @Post()
  create(@Body() dog: Dog): void {
    this.dogsService.create(dog);
  }

  @Get()
  findAll(): Dog[] {
    return this.dogsService.findAll();
  }
}

