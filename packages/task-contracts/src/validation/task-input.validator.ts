import { TASK_TYPES, type TaskInputMap, type TaskType } from '../types/task.types.js';
import { parseCalculateSumInput } from './calculate-sum.validator.js';
import { TaskValidationError } from './validation-error.js';

type TaskInputValidator<T = unknown> = (input: unknown) => T;

const taskInputValidators: Record<string, TaskInputValidator> = {
  [TASK_TYPES.CALCULATE_SUM]: parseCalculateSumInput,
};

export function parseTaskInput<T extends TaskType>(
  type: T,
  input: unknown,
): TaskInputMap[T];
export function parseTaskInput(type: string, input: unknown): unknown;
export function parseTaskInput(type: string, input: unknown): unknown {
  const validator = taskInputValidators[type];

  if (!validator) {
    throw new TaskValidationError(
      `Unsupported task type: ${type}`,
      'UNSUPPORTED_TASK_TYPE',
    );
  }

  return validator(input);
}
