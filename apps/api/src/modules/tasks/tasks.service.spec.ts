import { BadRequestException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { PrismaService } from '@atlas/database';
import { TasksService } from './tasks.service.js';

describe('TasksService', () => {
  let service: TasksService;
  const mockPrisma = {
    task: {
      create: vi.fn(),
      findUnique: vi.fn(),
    },
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('creates a task for valid CALCULATE_SUM input', async () => {
    const created = {
      id: 'task-1',
      type: 'CALCULATE_SUM',
      status: 'PENDING',
      createdAt: new Date(),
    };
    mockPrisma.task.create.mockResolvedValue(created);

    const result = await service.create({
      type: 'CALCULATE_SUM',
      input: { numbers: [10, 20, 30] },
    });

    expect(result).toEqual(created);
    expect(mockPrisma.task.create).toHaveBeenCalledTimes(1);
  });

  it('throws BadRequestException and does not insert for invalid input', async () => {
    await expect(
      service.create({
        type: 'CALCULATE_SUM',
        input: { numbers: [] },
      }),
    ).rejects.toThrow(BadRequestException);

    expect(mockPrisma.task.create).not.toHaveBeenCalled();
  });

  it('throws BadRequestException and does not insert for unsupported task type', async () => {
    await expect(
      service.create({
        type: 'UNSUPPORTED_TASK',
        input: { numbers: [1, 2] },
      }),
    ).rejects.toThrow(BadRequestException);

    expect(mockPrisma.task.create).not.toHaveBeenCalled();
  });
});
