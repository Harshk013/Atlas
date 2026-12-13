import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';
import { ServiceUnavailableException } from '@nestjs/common';

@Controller('health')
export class HealthController {
    constructor(
        private readonly prisma: PrismaService,
    ) { }
    @Get()
    check() {
        return {
            status: "ok",
            service: "atlas-api",
        }
    }
    @Get('db')
    async checkDatabase() {
        try {
            await this.prisma.$queryRaw`SELECT 1`;

            return {
                status: 'ok',
                database: 'connected',
            };
        } catch {
            throw new ServiceUnavailableException(
                'Database unavailable',
            );
        }
    }
}
