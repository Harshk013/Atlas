import { Module } from '@nestjs/common';
import { HealthController } from './health.controller.js';
import { DatabaseModule } from '@atlas/database';

@Module({
  imports: [DatabaseModule],
  controllers: [HealthController]
})
export class HealthModule {}
