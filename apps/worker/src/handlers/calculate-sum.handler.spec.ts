import { describe, expect, it } from 'vitest';
import { CalculateSumHandler } from './calculate-sum.handler.js';

describe('CalculateSumHandler', () => {
  const handler = new CalculateSumHandler();

  it('computes the sum for valid CALCULATE_SUM input', async () => {
    await expect(
      handler.execute({ numbers: [10, 20, 30] }),
    ).resolves.toEqual({ sum: 60 });
  });

  it('throws an error when the computed sum overflows to non-finite', async () => {
    await expect(
      handler.execute({ numbers: [Number.MAX_VALUE, Number.MAX_VALUE] }),
    ).rejects.toThrow();
  });
});
