import type { TaskType } from '@atlas/task-contracts';
import { CalculateSumHandler } from './calculate-sum.handler.js';
import { SimulateDelayHandler } from './simulate-delay.handler.js';
import type { TaskHandler } from './task-handler.interface.js';
export declare class TaskHandlerRegistry {
    private readonly handlers;
    constructor(calculateSumHandler: CalculateSumHandler, simulatDelayHandler: SimulateDelayHandler);
    private register;
    get<T extends TaskType>(type: T): TaskHandler<T> | undefined;
}
