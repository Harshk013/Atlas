import type { CalculateSumInput, CalculateSumOutput } from './calculate-sum.types.js';
import type { SimulateDelayInput, SimulateDelayOutput } from './simulate-delay.types.js';
export declare const TASK_TYPES: {
    readonly CALCULATE_SUM: "CALCULATE_SUM";
    readonly SIMULATE_DELAY: "SIMULATE_DELAY";
};
export type TaskType = (typeof TASK_TYPES)[keyof typeof TASK_TYPES];
export interface TaskInputMap {
    [TASK_TYPES.CALCULATE_SUM]: CalculateSumInput;
    [TASK_TYPES.SIMULATE_DELAY]: SimulateDelayInput;
}
export interface TaskOutputMap {
    [TASK_TYPES.CALCULATE_SUM]: CalculateSumOutput;
    [TASK_TYPES.SIMULATE_DELAY]: SimulateDelayOutput;
}
export declare function isTaskType(type: string): type is TaskType;
