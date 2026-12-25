var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var WorkerService_1;
import { Injectable, Logger, } from '@nestjs/common';
import { PrismaService, Prisma } from '@atlas/database';
import { parseTaskInput, isTaskType } from '@atlas/task-contracts';
import { TaskPoller } from './worker/task-poller.js';
import { TaskHandlerRegistry } from './handlers/handler.registry.js';
import { ConfigService } from '@nestjs/config';
let WorkerService = WorkerService_1 = class WorkerService {
    taskPoller;
    registry;
    prisma;
    config;
    logger = new Logger(WorkerService_1.name);
    isRunning = false;
    concurrency;
    slotPromises = [];
    loopPromise = null;
    pollIntervalMs = 1000;
    constructor(taskPoller, registry, prisma, config) {
        this.taskPoller = taskPoller;
        this.registry = registry;
        this.prisma = prisma;
        this.config = config;
        const rawConcurrency = this.config.get('WORKER_CONCURRENCY') ?? '1';
        const concurrency = Number(rawConcurrency);
        if (!Number.isSafeInteger(concurrency) || concurrency < 1) {
            throw new Error(`Invalid WORKER_CONCURRENCY: ${rawConcurrency}`);
        }
        this.concurrency = concurrency;
    }
    onApplicationBootstrap() {
        if (this.loopPromise) {
            return;
        }
        this.isRunning = true;
        this.logger.log(`Starting Atlas worker with ${this.concurrency} execution slots`);
        this.slotPromises = Array.from({ length: this.concurrency }, (_, index) => this.runSlot(index + 1));
    }
    async onModuleDestroy() {
        this.logger.log('Shutdown requested. Stopping worker slots...');
        this.isRunning = false;
        await Promise.all(this.slotPromises);
        this.logger.log('All worker slots stopped.');
    }
    async runSlot(slotId) {
        this.logger.log(`Slot ${slotId} started.`);
        while (this.isRunning) {
            try {
                const task = await this.taskPoller.claimNextTask();
                if (!task) {
                    await this.sleep(this.pollIntervalMs);
                    continue;
                }
                this.logger.log(`[Slot ${slotId}] Claimed ${task.id} (${task.type})`);
                await this.processTask(task);
            }
            catch (error) {
                const message = this.getErrorMessage(error);
                this.logger.error(`[Slot ${slotId}] Error: ${message}`, error instanceof Error ? error.stack : undefined);
                if (this.isRunning) {
                    await this.sleep(this.pollIntervalMs);
                }
            }
        }
        this.logger.log(`Slot ${slotId} stopped.`);
    }
    async processTask(task) {
        let output;
        try {
            if (!isTaskType(task.type)) {
                throw new Error(`Unsupported task type: ${task.type}`);
            }
            const validatedInput = parseTaskInput(task.type, task.input);
            const handler = this.registry.get(task.type);
            if (!handler) {
                throw new Error(`No handler registered for task type: ${task.type}`);
            }
            output = await handler.execute(validatedInput);
        }
        catch (error) {
            await this.markFailed(task.id, error);
            return;
        }
        await this.markCompleted(task.id, output);
    }
    async markCompleted(taskId, output) {
        const result = await this.prisma.task.updateMany({
            where: {
                id: taskId,
                status: 'RUNNING',
            },
            data: {
                status: 'COMPLETED',
                output: output,
                error: null,
                finishedAt: new Date(),
            },
        });
        if (result.count !== 1) {
            throw new Error(`Could not mark task ${taskId} as COMPLETED.`);
        }
        this.logger.log(`Task ${taskId} completed successfully.`);
    }
    async markFailed(taskId, error) {
        const message = this.getErrorMessage(error).slice(0, 2000);
        const result = await this.prisma.task.updateMany({
            where: {
                id: taskId,
                status: 'RUNNING',
            },
            data: {
                status: 'FAILED',
                output: Prisma.DbNull,
                error: message,
                finishedAt: new Date(),
            },
        });
        if (result.count !== 1) {
            throw new Error(`Could not mark task ${taskId} as FAILED.`);
        }
        this.logger.error(`Task ${taskId} failed: ${message}`);
    }
    getErrorMessage(error) {
        if (error instanceof Error) {
            return error.message;
        }
        return 'Unknown task execution error';
    }
    sleep(milliseconds) {
        return new Promise((resolve) => {
            setTimeout(resolve, milliseconds);
        });
    }
};
WorkerService = WorkerService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [TaskPoller,
        TaskHandlerRegistry,
        PrismaService,
        ConfigService])
], WorkerService);
export { WorkerService };
//# sourceMappingURL=worker.service.js.map