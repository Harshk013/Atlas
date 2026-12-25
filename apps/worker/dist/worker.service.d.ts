import { OnApplicationBootstrap, OnModuleDestroy } from '@nestjs/common';
import { PrismaService } from '@atlas/database';
import { TaskPoller } from './worker/task-poller.js';
import { TaskHandlerRegistry } from './handlers/handler.registry.js';
import { ConfigService } from '@nestjs/config';
export declare class WorkerService implements OnApplicationBootstrap, OnModuleDestroy {
    private readonly taskPoller;
    private readonly registry;
    private readonly prisma;
    private readonly config;
    private readonly logger;
    private isRunning;
    private readonly concurrency;
    private slotPromises;
    private loopPromise;
    private readonly pollIntervalMs;
    constructor(taskPoller: TaskPoller, registry: TaskHandlerRegistry, prisma: PrismaService, config: ConfigService);
    onApplicationBootstrap(): void;
    onModuleDestroy(): Promise<void>;
    private runSlot;
    private processTask;
    private markCompleted;
    private markFailed;
    private getErrorMessage;
    private sleep;
}
