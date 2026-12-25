import { describe, expect, it } from 'vitest';
import { TASK_TYPES, type TaskType } from '@atlas/task-contracts';
import { CalculateSumHandler } from './calculate-sum.handler.js';
import { SimulateDelayHandler } from './simulate-delay.handler.js';
import { TaskHandlerRegistry } from './handler.registry.js';

describe('TaskHandlerRegistry', () => {
  it('returns CalculateSumHandler for CALCULATE_SUM', () => {
    const sumHandler = new CalculateSumHandler();
    const registry = new TaskHandlerRegistry(
      sumHandler,
      new SimulateDelayHandler(),
    );

    expect(registry.get(TASK_TYPES.CALCULATE_SUM)).toBe(sumHandler);
  });

  it('returns undefined for unregistered or unknown task types', () => {
    const registry = new TaskHandlerRegistry(
      new CalculateSumHandler(),
      new SimulateDelayHandler(),
    );

    expect(registry.get('UNKNOWN_TASK' as TaskType)).toBeUndefined();
  });
});
