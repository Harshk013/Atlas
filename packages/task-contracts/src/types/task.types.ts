import type {
  CalculateSumInput,
  CalculateSumOutput,
} from './calculate-sum.types.js';

export const TASK_TYPES = {
  CALCULATE_SUM: 'CALCULATE_SUM',
} as const;

export type TaskType = (typeof TASK_TYPES)[keyof typeof TASK_TYPES];

export interface TaskInputMap {
  [TASK_TYPES.CALCULATE_SUM]: CalculateSumInput;
}

export interface TaskOutputMap {
  [TASK_TYPES.CALCULATE_SUM]: CalculateSumOutput;
}

export function isTaskType(type: string): type is TaskType {
  return Object.values(TASK_TYPES).some(
    (supportedType) => supportedType === type,
  );
}
