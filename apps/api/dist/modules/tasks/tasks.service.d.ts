import { PrismaService } from '../../database/prisma.service.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
export declare class TasksService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateTaskDto): Promise<{
        type: string;
        id: string;
        status: import("../../generated/prisma/enums.js").TaskStatus;
        createdAt: Date;
    }>;
    findById(id: string): Promise<{
        error: string | null;
        type: string;
        input: import("@prisma/client/runtime/client").JsonValue;
        id: string;
        status: import("../../generated/prisma/enums.js").TaskStatus;
        output: import("@prisma/client/runtime/client").JsonValue | null;
        createdAt: Date;
        startedAt: Date | null;
        finishedAt: Date | null;
    }>;
}
