import { Module } from '@nestjs/common';
import { CatsController } from './cats.controller';
import { CatsService } from './cats.service';

// A module is a way to organize related controllers and providers together.
// It defines a clear boundary for a feature (here: "cats") and controls which
// providers are visible to other modules via the "exports" array.
@Module({
  controllers: [CatsController],
  providers: [CatsService], // Service is registered only here
  exports: [
    CatsService, // We export the service so that other modules (e.g., AppModule or others) can inject it if needed.
  ],
})
export class CatsModule {}

