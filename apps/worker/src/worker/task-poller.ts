import { Injectable } from '@nestjs/common';
import { PrismaService, type Task } from '@atlas/database';

@Injectable()
export class TaskPoller {
    constructor(
        private readonly prisma: PrismaService,
    ) {}

    async claimNextTask(): Promise<Task | null> {

        const tasks = await this.prisma.$queryRaw<Task[]>`
            WITH candidate AS (
                SELECT id
                FROM tasks
                WHERE status = 'PENDING'
                ORDER BY created_at ASC, id ASC
                LIMIT 1
                FOR UPDATE SKIP LOCKED
            )
            UPDATE tasks AS task
            SET
                status = 'RUNNING',
                started_at = CURRENT_TIMESTAMP
            FROM candidate
            WHERE task.id = candidate.id
            RETURNING
                task.id,
                task.type,
                task.status,
                task.input,
                task.output,
                task.error,
                task.created_at AS "createdAt",
                task.started_at AS "startedAt",
                task.finished_at AS "finishedAt"
        `;

        return tasks[0] ?? null;
    }
}