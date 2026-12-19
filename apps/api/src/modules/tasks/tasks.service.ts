import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService, type Prisma } from '@atlas/database';
import {
  parseTaskInput,
  TaskValidationError,
} from '@atlas/task-contracts';
import { CreateTaskDto } from './dto/create-task.dto.js';

@Injectable()
export class TasksService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(dto: CreateTaskDto) {
    let validatedInput: unknown;

    try {
      validatedInput = parseTaskInput(dto.type, dto.input);
    } catch (error) {
      if (error instanceof TaskValidationError) {
        throw new BadRequestException(error.message);
      }

      throw error;
    }

    const task = await this.prisma.task.create({
      data: {
        type: dto.type,
        input: validatedInput as Prisma.InputJsonValue,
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