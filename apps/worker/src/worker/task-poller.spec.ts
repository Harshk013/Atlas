import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { PrismaService } from '@atlas/database';
import { TaskPoller } from './task-poller.js';

describe('TaskPoller', () => {
  const mockPrisma = {
    $queryRaw: vi.fn(),
  };

  let poller: TaskPoller;

  beforeEach(() => {
    vi.clearAllMocks();
    poller = new TaskPoller(mockPrisma as unknown as PrismaService);
  });

  it('claims a pending task and returns it', async () => {
    const claimedTask = { id: 'task-1', status: 'RUNNING', type: 'CALCULATE_SUM' };
    mockPrisma.$queryRaw.mockResolvedValue([claimedTask]);

    const result = await poller.claimNextTask();

    expect(result).toEqual(claimedTask);
    expect(mockPrisma.$queryRaw).toHaveBeenCalledTimes(1);
  });

  it('returns null when no pending task exists', async () => {
    mockPrisma.$queryRaw.mockResolvedValue([]);

    const result = await poller.claimNextTask();

    expect(result).toBeNull();
    expect(mockPrisma.$queryRaw).toHaveBeenCalledTimes(1);
  });
});
