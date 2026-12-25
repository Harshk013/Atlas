var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from '@atlas/database';
import { WorkerService } from './worker.service.js';
import { CalculateSumHandler } from './handlers/calculate-sum.handler.js';
import { SimulateDelayHandler } from './handlers/simulate-delay.handler.js';
import { TaskHandlerRegistry } from './handlers/handler.registry.js';
import { TaskPoller } from './worker/task-poller.js';
let WorkerModule = class WorkerModule {
};
WorkerModule = __decorate([
    Module({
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
], WorkerModule);
export { WorkerModule };
//# sourceMappingURL=worker.module.js.map