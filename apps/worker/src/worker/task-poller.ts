
import { Injectable } from '@nestjs/common';
import { PrismaService, type Task } from '@atlas/database';

@Injectable()
export class TaskPoller {

    constructor(
        private readonly prisma: PrismaService
    ) {}

    async claimNextTask(): Promise<Task | null> {

        // 1. Find the oldest pending task.
        const task = await this.prisma.task.findFirst({
            where: {
                status: 'PENDING'
            },
            orderBy: [
                { createdAt: 'asc' },
                { id: 'asc' }
            ]
        });

        // 2. No pending task exists.
        if (!task) {
            return null;
        }

        // 3. Attempt to claim the task.
        const result = await this.prisma.task.updateMany({
            where: {
                id: task.id,
                status: 'PENDING'
            },
            data: {
                status: 'RUNNING',
                startedAt: new Date()
            }
        });

        // 4. Claim unsuccessful.
        if (result.count !== 1) {
            return null;
        }

        // 5. Retrieve the claimed task.
        return this.prisma.task.findUnique({
            where: {
                id: task.id
            }
        });
    }
}
