import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { PrismaService } from '@atlas/database';
import { TaskPoller } from './task-poller.js';

describe('TaskPoller', () => {
  const mockPrisma = {
    task: {
      findFirst: vi.fn(),
      updateMany: vi.fn(),
      findUnique: vi.fn(),
    },
  };

  let poller: TaskPoller;

  beforeEach(() => {
    vi.clearAllMocks();
    poller = new TaskPoller(mockPrisma as unknown as PrismaService);
  });

  it('claims a pending task and returns it', async () => {
    const pendingTask = { id: 'task-1', status: 'PENDING', type: 'CALCULATE_SUM' };
    const claimedTask = { ...pendingTask, status: 'RUNNING' };
    mockPrisma.task.findFirst.mockResolvedValue(pendingTask);
    mockPrisma.task.updateMany.mockResolvedValue({ count: 1 });
    mockPrisma.task.findUnique.mockResolvedValue(claimedTask);

    const result = await poller.claimNextTask();

    expect(result).toEqual(claimedTask);
    expect(mockPrisma.task.updateMany).toHaveBeenCalledTimes(1);
    expect(mockPrisma.task.findUnique).toHaveBeenCalledWith({
      where: { id: 'task-1' },
    });
  });

  it('returns null when no pending task exists', async () => {
    mockPrisma.task.findFirst.mockResolvedValue(null);

    const result = await poller.claimNextTask();

    expect(result).toBeNull();
    expect(mockPrisma.task.updateMany).not.toHaveBeenCalled();
  });

  it('returns null when conditional claim fails (count !== 1)', async () => {
    mockPrisma.task.findFirst.mockResolvedValue({ id: 'task-1', status: 'PENDING' });
    mockPrisma.task.updateMany.mockResolvedValue({ count: 0 });

    const result = await poller.claimNextTask();

    expect(result).toBeNull();
    expect(mockPrisma.task.findUnique).not.toHaveBeenCalled();
  });
});
