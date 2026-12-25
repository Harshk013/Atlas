import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
} from 'vitest';

import type { ConfigService } from '@nestjs/config';
import { randomUUID } from 'node:crypto';

import { PrismaService, type Task } from '@atlas/database';

import { TaskPoller } from './task-poller.js';

// SAFETY: Integration tests must never use the development database.
const testDatabaseUrl = process.env.DATABASE_URL_TEST;

if (!testDatabaseUrl) {
  throw new Error('DATABASE_URL_TEST is required for integration tests.');
}

const databaseName = decodeURIComponent(
  new URL(testDatabaseUrl).pathname.replace(/^\/+/, ''),
);

if (databaseName !== 'atlas_test') {
  throw new Error(
    `Unsafe test database: ${databaseName}. Expected atlas_test.`,
  );
}

const CLIENT_COUNT = 8;

function createPrismaService(): PrismaService {
  const config = {
    getOrThrow: (key: string) => {
      if (key !== 'DATABASE_URL') {
        throw new Error(`Unexpected configuration key: ${key}`);
      }

      return testDatabaseUrl;
    },
  } as unknown as ConfigService;

  return new PrismaService(config);
}

describe('TaskPoller PostgreSQL integration', () => {
  let clients: PrismaService[] = [];
  let admin: PrismaService;

  beforeAll(async () => {
    clients = Array.from({ length: CLIENT_COUNT }, () => createPrismaService());

    await Promise.all(clients.map((client) => client.$connect()));

    admin = clients[0]!;
  });

  beforeEach(async () => {
    await admin.task.deleteMany({});
  });

  afterAll(async () => {
    await Promise.allSettled(clients.map((client) => client.$disconnect()));
  });

  it('returns null when the queue is empty', async () => {
    const poller = new TaskPoller(admin);

    const result = await poller.claimNextTask();

    expect(result).toBeNull();
  });

  it('claims tasks in FIFO order with ID as tie-breaker', async () => {
    const sameTimestamp = new Date('2026-01-01T00:00:00.000Z');

    const smallerId = '00000000-0000-4000-8000-000000000001';
    const largerId = '00000000-0000-4000-8000-000000000002';

    await admin.task.createMany({
      data: [
        {
          id: largerId,
          type: 'CALCULATE_SUM',
          input: { numbers: [20] },
          createdAt: sameTimestamp,
        },
        {
          id: smallerId,
          type: 'CALCULATE_SUM',
          input: { numbers: [10] },
          createdAt: sameTimestamp,
        },
      ],
    });

    const poller = new TaskPoller(admin);

    const first = await poller.claimNextTask();
    const second = await poller.claimNextTask();

    expect(first?.id).toBe(smallerId);
    expect(second?.id).toBe(largerId);

    expect(first?.status).toBe('RUNNING');
    expect(second?.status).toBe('RUNNING');

    expect(first?.startedAt).toBeInstanceOf(Date);
    expect(second?.startedAt).toBeInstanceOf(Date);
  });

  it('allows eight concurrent pollers to claim five unique tasks', async () => {
    const taskIds = Array.from({ length: 5 }, () => randomUUID());

    await admin.task.createMany({
      data: taskIds.map((id, index) => ({
        id,
        type: 'CALCULATE_SUM',
        input: {
          numbers: [index + 1],
        },
      })),
    });

    const pollers = clients.map((client) => new TaskPoller(client));

    let release!: () => void;

    const startGate = new Promise<void>((resolve) => {
      release = resolve;
    });

    const claimPromises = pollers.map(async (poller) => {
      await startGate;
      return poller.claimNextTask();
    });

    release();

    const results = await Promise.all(claimPromises);

    const claimedTasks = results.filter((task): task is Task => task !== null);
    const nullResults = results.filter((task) => task === null);
    const claimedIds = claimedTasks.map((task) => task.id);

    expect(claimedTasks).toHaveLength(5);
    expect(nullResults).toHaveLength(3);
    expect(new Set(claimedIds).size).toBe(5);
    expect([...claimedIds].sort()).toEqual([...taskIds].sort());

    const storedTasks = await admin.task.findMany({
      where: {
        id: {
          in: taskIds,
        },
      },
    });

    expect(storedTasks).toHaveLength(5);

    for (const task of storedTasks) {
      expect(task.status).toBe('RUNNING');
      expect(task.startedAt).toBeInstanceOf(Date);
      expect(task.finishedAt).toBeNull();
    }
  });
});
