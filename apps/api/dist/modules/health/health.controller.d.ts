import { PrismaService } from '@atlas/database';
export declare class HealthController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    check(): {
        status: string;
        service: string;
    };
    checkDatabase(): Promise<{
        status: string;
        database: string;
    }>;
}
