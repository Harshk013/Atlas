import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ConfigService } from '@nestjs/config';
import { Prisma, type PrismaService, type Task } from '@atlas/database';
import { CalculateSumHandler } from './handlers/calculate-sum.handler.js';
import { SimulateDelayHandler } from './handlers/simulate-delay.handler.js';
import { TaskHandlerRegistry } from './handlers/handler.registry.js';
import type { TaskPoller } from './worker/task-poller.js';
import { WorkerService } from './worker.service.js';

describe('WorkerService', () => {
  const mockPrisma = {
    task: {
      updateMany: vi.fn(),
    },
  };
  const mockPoller = {
    claimNextTask: vi.fn(),
  };
  const mockConfig = {
    get: vi.fn().mockReturnValue('1'),
  };

  let workerService: WorkerService;

  beforeEach(() => {
    vi.clearAllMocks();
    const registry = new TaskHandlerRegistry(
      new CalculateSumHandler(),
      new SimulateDelayHandler(),
    );
    workerService = new WorkerService(
      mockPoller as unknown as TaskPoller,
      registry,
      mockPrisma as unknown as PrismaService,
      mockConfig as unknown as ConfigService,
    );
  });

  it('persists COMPLETED status and output on successful execution', async () => {
    const task = {
      id: 'task-1',
      type: 'CALCULATE_SUM',
      status: 'RUNNING',
      input: { numbers: [10, 20, 30] },
    } as unknown as Task;
    mockPrisma.task.updateMany.mockResolvedValue({ count: 1 });

    await (workerService as unknown as { processTask: (t: Task) => Promise<void> }).processTask(task);

    expect(mockPrisma.task.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'task-1', status: 'RUNNING' },
        data: expect.objectContaining({
          status: 'COMPLETED',
          output: { sum: 60 },
          error: null,
        }),
      }),
    );
  });

  it('persists FAILED status, error, and Prisma.DbNull output on invalid input', async () => {
    const task = {
      id: 'task-2',
      type: 'CALCULATE_SUM',
      status: 'RUNNING',
      input: { numbers: [] },
    } as unknown as Task;
    mockPrisma.task.updateMany.mockResolvedValue({ count: 1 });

    await (workerService as unknown as { processTask: (t: Task) => Promise<void> }).processTask(task);

    expect(mockPrisma.task.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'task-2', status: 'RUNNING' },
        data: expect.objectContaining({
          status: 'FAILED',
          output: Prisma.DbNull,
          error: expect.any(String),
        }),
      }),
    );
  });

  it('persists FAILED status for unsupported task type without crashing', async () => {
    const task = {
      id: 'task-3',
      type: 'UNSUPPORTED',
      status: 'RUNNING',
      input: {},
    } as unknown as Task;
    mockPrisma.task.updateMany.mockResolvedValue({ count: 1 });

    await expect(
      (workerService as unknown as { processTask: (t: Task) => Promise<void> }).processTask(task),
    ).resolves.toBeUndefined();

    expect(mockPrisma.task.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          status: 'FAILED',
          output: Prisma.DbNull,
        }),
      }),
    );
  });
});
