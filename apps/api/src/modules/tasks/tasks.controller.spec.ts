import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';

describe('TasksController', () => {
  let controller: TasksController;
  const mockTasksService = {
    create: vi.fn(),
    findById: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [{ provide: TasksService, useValue: mockTasksService }],
    }).compile();

    controller = module.get<TasksController>(TasksController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('delegates task creation to TasksService and returns created task', async () => {
    const dto = { type: 'CALCULATE_SUM', input: { numbers: [1, 2, 3] } };
    const created = { id: 'task-1', type: 'CALCULATE_SUM', status: 'PENDING' };
    mockTasksService.create.mockResolvedValue(created);

    const result = await controller.create(dto);

    expect(mockTasksService.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual(created);
  });

  it('propagates BadRequestException from TasksService.create', async () => {
    const dto = { type: 'CALCULATE_SUM', input: { numbers: [] } };
    mockTasksService.create.mockRejectedValue(
      new BadRequestException('Input numbers must not be empty'),
    );

    await expect(controller.create(dto)).rejects.toThrow(BadRequestException);
  });

  it('delegates findById to TasksService and propagates NotFoundException', async () => {
    mockTasksService.findById.mockRejectedValue(
      new NotFoundException('Task not found'),
    );

    await expect(controller.findById('missing-id')).rejects.toThrow(
      NotFoundException,
    );
    expect(mockTasksService.findById).toHaveBeenCalledWith('missing-id');
  });
});
