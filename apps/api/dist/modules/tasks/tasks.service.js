var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable, NotFoundException, } from '@nestjs/common';
import { PrismaService } from '@atlas/database';
import { parseTaskInput, TaskValidationError, } from '@atlas/task-contracts';
let TasksService = class TasksService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        let validatedInput;
        try {
            validatedInput = parseTaskInput(dto.type, dto.input);
        }
        catch (error) {
            if (error instanceof TaskValidationError) {
                throw new BadRequestException(error.message);
            }
            throw error;
        }
        const task = await this.prisma.task.create({
            data: {
                type: dto.type,
                input: validatedInput,
            },
            select: {
                id: true,
                type: true,
                status: true,
                createdAt: true,
            },
        });
        return task;
    }
    async findById(id) {
        const task = await this.prisma.task.findUnique({
            where: { id },
        });
        if (!task) {
            throw new NotFoundException('Task not found');
        }
        return task;
    }
};
TasksService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], TasksService);
export { TasksService };
//# sourceMappingURL=tasks.service.js.map