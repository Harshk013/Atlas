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
        const task = await this.prisma.task.findFirst({
            where: {
                status: 'PENDING'
            },
            orderBy: [
                { createdAt: 'asc' },
                { id: 'asc' }
            ]
        });
        if (!task) {
            return null;
        }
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
        if (result.count !== 1) {
            return null;
        }
        return this.prisma.task.findUnique({
            where: {
                id: task.id
            }
        });
    }
};
TaskPoller = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], TaskPoller);
export { TaskPoller };
//# sourceMappingURL=task-poller.js.map