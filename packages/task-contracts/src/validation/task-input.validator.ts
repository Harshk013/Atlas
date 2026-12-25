import {
  isTaskType,
  TASK_TYPES,
  type TaskInputMap,
  type TaskType,
} from '../types/task.types.js';
import { parseCalculateSumInput } from './calculate-sum.validator.js';
import { parseSimulateDelayInput } from './simulate-delay.validator.js';
import { TaskValidationError } from './validation-error.js';

type TaskInputValidatorMap = {
  [K in TaskType]: (input: unknown) => TaskInputMap[K];
};

const taskInputValidators: TaskInputValidatorMap = {
  [TASK_TYPES.CALCULATE_SUM]: parseCalculateSumInput,
  [TASK_TYPES.SIMULATE_DELAY]: parseSimulateDelayInput,
};

export function parseTaskInput<T extends TaskType>(
  type: T,
  input: unknown,
): TaskInputMap[T];
export function parseTaskInput(type: string, input: unknown): unknown;
export function parseTaskInput(type: string, input: unknown): unknown {
  if (!isTaskType(type)) {
    throw new TaskValidationError(
      `Unsupported task type: ${type}`,
      'UNSUPPORTED_TASK_TYPE',
    );
  }

  return taskInputValidators[type](input);
}
