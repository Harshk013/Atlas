import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../database/prisma.service.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { validateTaskInput } from './validation/task-input.validator.js';

@Injectable()
export class TasksService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(dto: CreateTaskDto) {
    validateTaskInput(dto.type, dto.input);

    const task = await this.prisma.task.create({
      data: {
        type: dto.type,
        input: dto.input as { numbers: number[] },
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

  async findById(id: string) {
    const task = await this.prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return task;
  }
}