var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { PrismaService } from '@atlas/database';
let TaskPoller = class TaskPoller {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async claimNextTask() {
        const tasks = await this.prisma.$queryRaw `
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
};
TaskPoller = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], TaskPoller);
export { TaskPoller };
//# sourceMappingURL=task-poller.js.map