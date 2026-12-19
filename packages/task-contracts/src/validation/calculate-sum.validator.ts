import type { CalculateSumInput } from '../types/calculate-sum.types.js';
import { TaskValidationError } from './validation-error.js';

const MAX_NUMBERS_LENGTH = 10_000;

export function parseCalculateSumInput(input: unknown): CalculateSumInput {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    throw new TaskValidationError(
      'Input must be a non-null object',
      'INVALID_TASK_INPUT',
    );
  }

  if (!Object.prototype.hasOwnProperty.call(input, 'numbers')) {
    throw new TaskValidationError(
      'Input must contain a numbers property',
      'INVALID_TASK_INPUT',
    );
  }

  const { numbers } = input as { numbers: unknown };

  if (!Array.isArray(numbers)) {
    throw new TaskValidationError(
      'Input numbers must be an array',
      'INVALID_TASK_INPUT',
    );
  }

  if (numbers.length === 0) {
    throw new TaskValidationError(
      'Input numbers must not be empty',
      'INVALID_TASK_INPUT',
    );
  }

  if (numbers.length > MAX_NUMBERS_LENGTH) {
    throw new TaskValidationError(
      `Input numbers must not exceed ${MAX_NUMBERS_LENGTH} elements`,
      'INVALID_TASK_INPUT',
    );
  }

  for (const num of numbers) {
    if (typeof num !== 'number' || !Number.isFinite(num)) {
      throw new TaskValidationError(
        'Input must contain a non-empty array of valid numbers',
        'INVALID_TASK_INPUT',
      );
    }
  }

  return { numbers };
}
