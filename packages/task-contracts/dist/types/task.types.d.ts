import type { CalculateSumInput, CalculateSumOutput } from './calculate-sum.types.js';
export declare const TASK_TYPES: {
    readonly CALCULATE_SUM: "CALCULATE_SUM";
};
export type TaskType = (typeof TASK_TYPES)[keyof typeof TASK_TYPES];
export interface TaskInputMap {
    [TASK_TYPES.CALCULATE_SUM]: CalculateSumInput;
}
export interface TaskOutputMap {
    [TASK_TYPES.CALCULATE_SUM]: CalculateSumOutput;
}
export declare function isTaskType(type: string): type is TaskType;
