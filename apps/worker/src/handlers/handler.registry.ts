
import { Injectable } from '@nestjs/common';

import type { TaskType } from '@atlas/task-contracts';

import { CalculateSumHandler } from './calculate-sum.handler.js';
import { SimulateDelayHandler } from './simulate-delay.handler.js';
import type { TaskHandler } from './task-handler.interface.js';

type RegisteredTaskHandler = {
    [K in TaskType]: TaskHandler<K>;
}[TaskType];

@Injectable()
export class TaskHandlerRegistry {

    private readonly handlers =
        new Map<TaskType, RegisteredTaskHandler>();

    constructor(
        calculateSumHandler: CalculateSumHandler,
        simulatDelayHandler: SimulateDelayHandler
    ) {
        this.register(calculateSumHandler);
        this.register(simulatDelayHandler);
    }

    private register(
        handler: RegisteredTaskHandler
    ): void {

        if (this.handlers.has(handler.type)) {
            throw new Error(
                `Handler already registered for ${handler.type}`
            );
        }

        this.handlers.set(handler.type, handler);
    }

    get<T extends TaskType>(
        type: T,
    ): TaskHandler<T> | undefined {
        return this.handlers.get(type) as TaskHandler<T> | undefined;
    }
}
