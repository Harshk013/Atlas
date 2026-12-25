import type { SimulateDelayInput } from '../types/simulate-delay.types.js';
import { TaskValidationError } from './validation-error.js';

const MAX_DURATION_MS = 30_000;

export function parseSimulateDelayInput(
    input: unknown,
): SimulateDelayInput {

    if (
        typeof input !== 'object' ||
        input === null ||
        Array.isArray(input)
    ) {
        throw new TaskValidationError(
            'INVALID_INPUT',
            'Input must be an object',
        );
    }

    const durationMs = (
        input as Record<string, unknown>
    ).durationMs;

    if (
        typeof durationMs !== 'number' ||
        !Number.isSafeInteger(durationMs) ||
        durationMs < 1 ||
        durationMs > MAX_DURATION_MS
    ) {
        throw new TaskValidationError(
            'INVALID_INPUT',
            'durationMs must be an integer between 1 and 30000',
        );
    }

    return { durationMs };
}