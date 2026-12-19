import { TASK_TYPES, type CalculateSumInput, type CalculateSumOutput } from '@atlas/task-contracts';
import type { TaskHandler } from './task-handler.interface.js';
export declare class CalculateSumHandler implements TaskHandler<typeof TASK_TYPES.CALCULATE_SUM> {
    readonly type: "CALCULATE_SUM";
    execute(input: CalculateSumInput): Promise<CalculateSumOutput>;
}
