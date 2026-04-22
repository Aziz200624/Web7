import { Module } from '@nestjs/common';
import { DogsController } from './dogs.controller';
import { DogsService } from './dogs.service';

@Module({
  controllers: [DogsController],
  providers: [DogsService],
  exports: [
    DogsService,
    // If the same provider class is registered in multiple modules,
    // Nest creates separate instances scoped to each module. This can
    // lead to unexpected behavior (e.g., duplicated state) and makes
    // it harder to reason about your dependencies. The recommended
    // pattern is to register a provider in exactly one module and
    // export it from there if other modules need it.
  ],
})
export class DogsModule {}

