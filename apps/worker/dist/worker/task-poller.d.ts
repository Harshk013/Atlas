import { PrismaService } from '@atlas/database';
export declare class TaskPoller {
    private readonly prisma;
    constructor(prisma: PrismaService);
    claimNextTask(): Promise<{
        error: string | null;
        id: string;
        type: string;
        status: import("@atlas/database").TaskStatus;
        input: import("@prisma/client/runtime/client").JsonValue;
        output: import("@prisma/client/runtime/client").JsonValue | null;
        createdAt: Date;
        startedAt: Date | null;
        finishedAt: Date | null;
    } | null>;
}
