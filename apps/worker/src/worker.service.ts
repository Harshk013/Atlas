
import {
    Injectable,
    Logger,
    OnApplicationBootstrap,
    OnModuleDestroy,
} from '@nestjs/common';

import { PrismaService, Prisma, type Task } from '@atlas/database';

import { parseTaskInput, isTaskType } from '@atlas/task-contracts';


import { TaskPoller } from './worker/task-poller.js';
import { TaskHandlerRegistry } from './handlers/handler.registry.js';

import { ConfigService } from '@nestjs/config';

@Injectable()
export class WorkerService
    implements OnApplicationBootstrap, OnModuleDestroy {

    private readonly logger = new Logger(WorkerService.name);

    private isRunning = false;

    private readonly concurrency: number;
    private slotPromises: Promise<void>[] = [];

    private readonly pollIntervalMs = 1000;

    constructor(
        private readonly taskPoller: TaskPoller,
        private readonly registry: TaskHandlerRegistry,
        private readonly prisma: PrismaService,
        private readonly config: ConfigService,
    ) {
        const rawConcurrency = this.config.get<string>('WORKER_CONCURRENCY') ?? '1';
        const concurrency = Number(rawConcurrency);
        if (!Number.isSafeInteger(concurrency) || concurrency < 1 || concurrency > 64) {
            throw new Error(
                `Invalid WORKER_CONCURRENCY: ${rawConcurrency}`,
            );
        }
        this.concurrency = concurrency;
    }

    // Called after NestJS finishes application initialization.
    onApplicationBootstrap(): void {
        if (this.isRunning) {
            return;
        }

        this.isRunning = true;

        this.logger.log(
            `Starting Atlas worker with ${this.concurrency} execution slots`,
        );

        // Start the loop without blocking NestJS bootstrap.
        this.slotPromises = Array.from(
            { length: this.concurrency },
            (_, index) => this.runSlot(index + 1),
        );
    }

    // Called during graceful application shutdown.
    async onModuleDestroy(): Promise<void> {

        this.logger.log('Shutdown requested. Stopping worker slots...');

        this.isRunning = false;

        await Promise.all(this.slotPromises);

        this.logger.log('All worker slots stopped.');
    }

    private async runSlot(slotId: number): Promise<void> {
        this.logger.log(`Slot ${slotId} started.`);
        while (this.isRunning) {
            try {
                const task = await this.taskPoller.claimNextTask();
                if (!task) {
                    await this.sleep(this.pollIntervalMs);
                    continue;
                }
                this.logger.log(
                    `[Slot ${slotId}] Claimed ${task.id} (${task.type})`,
                );

                await this.processTask(task);
            }
            catch (error) {
                const message = this.getErrorMessage(error);

                this.logger.error(
                    `[Slot ${slotId}] Error: ${message}`,
                    error instanceof Error ? error.stack : undefined,
                );

                if (this.isRunning) {
                    await this.sleep(this.pollIntervalMs);
                }
            }
        }
        this.logger.log(`Slot ${slotId} stopped.`);
    }

    private async processTask(task: Task): Promise<void> {

        let output: unknown;

        try {
            // 1. Verify that the task type is supported.
            if (!isTaskType(task.type)) {
                throw new Error(
                    `Unsupported task type: ${task.type}`,
                );
            }

            // 2. Validate stored input using the shared package.
            const validatedInput = parseTaskInput(
                task.type,
                task.input,
            );

            // 3. Find the appropriate handler.
            const handler = this.registry.get(task.type);

            if (!handler) {
                throw new Error(
                    `No handler registered for task type: ${task.type}`,
                );
            }

            // 4. Execute business logic.
            output = await handler.execute(validatedInput);

        } catch (error) {
            // Validation or execution failed.
            await this.markFailed(task.id, error);
            return;
        }

        // 4. Execution succeeded. Persist its result.
        // Kept outside the execution catch intentionally.
        await this.markCompleted(task.id, output);
    }

    private async markCompleted(
        taskId: string,
        output: unknown,
    ): Promise<void> {

        const result = await this.prisma.task.updateMany({
            where: {
                id: taskId,
                status: 'RUNNING',
            },
            data: {
                status: 'COMPLETED',
                output: output as Prisma.InputJsonValue,
                error: null,
                finishedAt: new Date(),
            },
        });

        if (result.count !== 1) {
            throw new Error(
                `Could not mark task ${taskId} as COMPLETED.`,
            );
        }

        this.logger.log(`Task ${taskId} completed successfully.`);
    }

    private async markFailed(
        taskId: string,
        error: unknown,
    ): Promise<void> {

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
            throw new Error(
                `Could not mark task ${taskId} as FAILED.`,
            );
        }

        this.logger.error(
            `Task ${taskId} failed: ${message}`,
        );
    }

    private getErrorMessage(error: unknown): string {
        if (error instanceof Error) {
            return error.message;
        }

        return 'Unknown task execution error';
    }

    private sleep(milliseconds: number): Promise<void> {
        return new Promise((resolve) => {
            setTimeout(resolve, milliseconds);
        });
    }
}
