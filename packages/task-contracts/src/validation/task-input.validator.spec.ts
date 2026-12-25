import { describe, expect, it } from 'vitest';
import {
  parseCalculateSumInput,
  parseSimulateDelayInput,
  parseTaskInput,
  TASK_TYPES,
  TaskValidationError,
} from '../index.js';

describe('parseCalculateSumInput', () => {
  it('accepts a valid numbers array', () => {
    expect(parseCalculateSumInput({ numbers: [10, 20, 30] })).toEqual({
      numbers: [10, 20, 30],
    });
  });

  it('accepts negative numbers', () => {
    expect(parseCalculateSumInput({ numbers: [-10, 20] })).toEqual({
      numbers: [-10, 20],
    });
  });

  it('accepts decimal numbers', () => {
    expect(parseCalculateSumInput({ numbers: [1.5, 2.5] })).toEqual({
      numbers: [1.5, 2.5],
    });
  });

  it('accepts zero', () => {
    expect(parseCalculateSumInput({ numbers: [0, 0] })).toEqual({
      numbers: [0, 0],
    });
  });

  it('rejects an empty array', () => {
    expect(() => parseCalculateSumInput({ numbers: [] })).toThrow(
      TaskValidationError,
    );
  });

  it('rejects missing numbers property', () => {
    expect(() => parseCalculateSumInput({})).toThrow(TaskValidationError);
  });

  it('rejects non-array numbers input', () => {
    expect(() => parseCalculateSumInput({ numbers: 'hello' })).toThrow(
      TaskValidationError,
    );
  });

  it('rejects string elements in numbers array', () => {
    expect(() => parseCalculateSumInput({ numbers: [10, '20'] })).toThrow(
      TaskValidationError,
    );
  });

  it('rejects null elements in numbers array', () => {
    expect(() => parseCalculateSumInput({ numbers: [10, null] })).toThrow(
      TaskValidationError,
    );
    expect(() => parseCalculateSumInput({ numbers: [null] })).toThrow(
      TaskValidationError,
    );
  });

  it('rejects Infinity in numbers array', () => {
    expect(() => parseCalculateSumInput({ numbers: [1, Infinity] })).toThrow(
      TaskValidationError,
    );
  });

  it('rejects arrays exceeding 10,000 elements', () => {
    const tooMany = Array.from({ length: 10_001 }, (_, i) => i);
    expect(() => parseCalculateSumInput({ numbers: tooMany })).toThrow(
      TaskValidationError,
    );
  });
});

describe('parseTaskInput', () => {
  it('dispatches CALCULATE_SUM to parseCalculateSumInput', () => {
    expect(
      parseTaskInput(TASK_TYPES.CALCULATE_SUM, { numbers: [10, 20, 30] }),
    ).toEqual({
      numbers: [10, 20, 30],
    });
  });

  it('throws TaskValidationError with UNSUPPORTED_TASK_TYPE for unsupported task types', () => {
    expect(() => parseTaskInput('UNKNOWN_TASK', { numbers: [1, 2] })).toThrow(
      TaskValidationError,
    );

    try {
      parseTaskInput('UNKNOWN_TASK', { numbers: [1, 2] });
    } catch (error) {
      expect(error).toBeInstanceOf(TaskValidationError);
      expect((error as TaskValidationError).code).toBe(
        'UNSUPPORTED_TASK_TYPE',
      );
    }
  });
});

describe('parseSimulateDelayInput', () => {
  it('accepts durationMs: 1000', () => {
    expect(parseSimulateDelayInput({ durationMs: 1000 })).toEqual({
      durationMs: 1000,
    });
  });

  it('accepts durationMs: 3000', () => {
    expect(parseSimulateDelayInput({ durationMs: 3000 })).toEqual({
      durationMs: 3000,
    });
  });

  it('rejects durationMs: 0', () => {
    expect(() => parseSimulateDelayInput({ durationMs: 0 })).toThrow(
      TaskValidationError,
    );
  });

  it('rejects durationMs: -10', () => {
    expect(() => parseSimulateDelayInput({ durationMs: -10 })).toThrow(
      TaskValidationError,
    );
  });

  it('rejects durationMs: 1.5', () => {
    expect(() => parseSimulateDelayInput({ durationMs: 1.5 })).toThrow(
      TaskValidationError,
    );
  });

  it('rejects string durationMs: "3000"', () => {
    expect(() => parseSimulateDelayInput({ durationMs: '3000' })).toThrow(
      TaskValidationError,
    );
  });

  it('rejects durationMs: 30001', () => {
    expect(() => parseSimulateDelayInput({ durationMs: 30001 })).toThrow(
      TaskValidationError,
    );
  });

  it('rejects missing durationMs property', () => {
    expect(() => parseSimulateDelayInput({})).toThrow(TaskValidationError);
  });
});
