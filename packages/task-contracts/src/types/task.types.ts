import type {
  CalculateSumInput,
  CalculateSumOutput,
} from './calculate-sum.types.js';

import type{
  SimulateDelayInput,
  SimulateDelayOutput,
} from './simulate-delay.types.js';

export const TASK_TYPES = {
  CALCULATE_SUM: 'CALCULATE_SUM',
  SIMULATE_DELAY: 'SIMULATE_DELAY',
} as const;

export type TaskType = (typeof TASK_TYPES)[keyof typeof TASK_TYPES];

export interface TaskInputMap {
  [TASK_TYPES.CALCULATE_SUM]: CalculateSumInput;
  [TASK_TYPES.SIMULATE_DELAY]: SimulateDelayInput;
}

export interface TaskOutputMap {
  [TASK_TYPES.CALCULATE_SUM]: CalculateSumOutput;
  [TASK_TYPES.SIMULATE_DELAY]: SimulateDelayOutput;
}


export function isTaskType(type: string): type is TaskType {
  return Object.values(TASK_TYPES).some(
    (supportedType) => supportedType === type,
  );
}
