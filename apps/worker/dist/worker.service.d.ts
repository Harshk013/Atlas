import { OnApplicationBootstrap, OnModuleDestroy } from '@nestjs/common';
import { PrismaService } from '@atlas/database';
import { TaskPoller } from './worker/task-poller.js';
import { TaskHandlerRegistry } from './handlers/handler.registry.js';
export declare class WorkerService implements OnApplicationBootstrap, OnModuleDestroy {
    private readonly taskPoller;
    private readonly registry;
    private readonly prisma;
    private readonly logger;
    private isRunning;
    private loopPromise;
    private readonly pollIntervalMs;
    constructor(taskPoller: TaskPoller, registry: TaskHandlerRegistry, prisma: PrismaService);
    onApplicationBootstrap(): void;
    onModuleDestroy(): Promise<void>;
    private runPollingLoop;
    private processTask;
    private markCompleted;
    private markFailed;
    private getErrorMessage;
    private sleep;
}
