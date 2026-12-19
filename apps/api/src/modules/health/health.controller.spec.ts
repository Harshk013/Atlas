import { ServiceUnavailableException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PrismaService } from '@atlas/database';
import { HealthController } from './health.controller.js';

describe('HealthController', () => {
  let controller: HealthController;
  const mockPrisma = {
    $queryRaw: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [{ provide: PrismaService, useValue: mockPrisma }],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('returns ok status when database query succeeds', async () => {
    mockPrisma.$queryRaw.mockResolvedValue([{ '?column?': 1 }]);

    const result = await controller.checkDatabase();

    expect(mockPrisma.$queryRaw).toHaveBeenCalledTimes(1);
    expect(result).toMatchObject({ status: 'ok', database: 'connected' });
  });

  it('throws ServiceUnavailableException when database query fails', async () => {
    mockPrisma.$queryRaw.mockRejectedValue(new Error('Connection refused'));

    await expect(controller.checkDatabase()).rejects.toThrow(
      ServiceUnavailableException,
    );
  });
});
