
import {
    Injectable,
    Logger,
    OnApplicationBootstrap,
    OnModuleDestroy,
} from '@nestjs/common';

import { PrismaService } from '@atlas/database';
import type { Prisma } from '@atlas/database';

import { parseTaskInput, isTaskType } from '@atlas/task-contracts';


import { TaskPoller } from './worker/task-poller.js';
import { TaskHandlerRegistry } from './handlers/handler.registry.js';

// Derive the task type directly from TaskPoller.
// This avoids manually duplicating the Prisma model type.
type ClaimedTask = NonNullable<
    Awaited<ReturnType<TaskPoller['claimNextTask']>>
>;

@Injectable()
export class WorkerService
    implements OnApplicationBootstrap, OnModuleDestroy {

    private readonly logger = new Logger(WorkerService.name);

    private isRunning = false;

    private loopPromise: Promise<void> | null = null;

    private readonly pollIntervalMs = 1000;

    constructor(
        private readonly taskPoller: TaskPoller,
        private readonly registry: TaskHandlerRegistry,
        private readonly prisma: PrismaService,
    ) {}

    // Called after NestJS finishes application initialization.
    onApplicationBootstrap(): void {
        if (this.loopPromise) {
            return;
        }

        this.isRunning = true;

        this.logger.log('Starting Atlas worker...');

        // Start the loop without blocking NestJS bootstrap.
        this.loopPromise = this.runPollingLoop();
    }

    // Called during graceful application shutdown.
    async onModuleDestroy(): Promise<void> {
        this.logger.log('Worker shutdown requested...');

        this.isRunning = false;

        // Wait for the current polling/execution operation to finish.
        if (this.loopPromise) {
            await this.loopPromise;
        }

        this.logger.log('Atlas worker stopped.');
    }

    private async runPollingLoop(): Promise<void> {
        this.logger.log('Worker polling loop started.');

        while (this.isRunning) {
            try {
                // 1. Discover and claim the next task.
                const task = await this.taskPoller.claimNextTask();

                // 2. No task is available.
                if (!task) {
                    await this.sleep(this.pollIntervalMs);
                    continue;
                }

                this.logger.log(
                    `Claimed task ${task.id} (${task.type})`,
                );

                // 3. Process the claimed task.
                await this.processTask(task);

            } catch (error) {
                // Database or worker-level error.
                const message = this.getErrorMessage(error);

                this.logger.error(
                    `Worker loop error: ${message}`,
                    error instanceof Error ? error.stack : undefined,
                );

                // Avoid repeatedly hitting a failing database.
                await this.sleep(this.pollIntervalMs);
            }
        }

        this.logger.log('Worker polling loop stopped.');
    }

    private async processTask(task: ClaimedTask): Promise<void> {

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
