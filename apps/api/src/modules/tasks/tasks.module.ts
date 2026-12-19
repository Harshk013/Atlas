import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';
import { DatabaseModule } from '@atlas/database';

@Module({
  imports: [DatabaseModule],
  controllers: [TasksController],
  providers: [TasksService]
})
export class TasksModule {}
