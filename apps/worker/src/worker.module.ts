import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from '@atlas/database';
import { WorkerService } from './worker.service.js';
import { CalculateSumHandler } from './handlers/calculate-sum.handler.js';
import { SimulateDelayHandler } from './handlers/simulate-delay.handler.js';
import { TaskHandlerRegistry } from './handlers/handler.registry.js';
import { TaskPoller } from './worker/task-poller.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['../../.env', '.env'],
    }),
    DatabaseModule,
  ],
  providers: [WorkerService,
    CalculateSumHandler,
    SimulateDelayHandler,
    TaskHandlerRegistry,
    TaskPoller
  ],
})
export class WorkerModule {}
