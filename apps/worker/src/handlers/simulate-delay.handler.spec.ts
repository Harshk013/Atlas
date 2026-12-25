import { describe, it, expect } from 'vitest';
import { SimulateDelayHandler } from './simulate-delay.handler.js';

describe('SimulateDelayHandler', () => {
  const handler = new SimulateDelayHandler();

  it('should wait and return elapsed time', async () => {
    const result = await handler.execute({
      durationMs: 100,
    });

    expect(result.elapsedMs).toBeGreaterThanOrEqual(90);
    expect(Number.isFinite(result.elapsedMs)).toBe(true);
  });
});
