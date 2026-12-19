import { PrismaService, type Task } from '@atlas/database';
export declare class TaskPoller {
    private readonly prisma;
    constructor(prisma: PrismaService);
    claimNextTask(): Promise<Task | null>;
}
