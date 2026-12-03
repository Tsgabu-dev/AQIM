
import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../database/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  private async ensureActiveMember(
    companyId: string,
    userId: string,
  ) {
    const membership = await this.prisma.membership.findFirst({
      where: {
        companyId,
        userId,
        status: 'ACTIVE',
      },
    });

    if (!membership) {
      throw new ForbiddenException(
        'You are not an active member of this company.',
      );
    }

    return membership;
  }

  private async ensureProject(
    companyId: string,
    projectId: string,
  ) {
    const project = await this.prisma.project.findFirst({
      where: {
        id: projectId,
        companyId,
      },
    });

    if (!project) {
      throw new NotFoundException(
        'Project not found in this company.',
      );
    }

    return project;
  }

  private async ensureProjectAssignee(
    projectId: string,
    assigneeProjectMemberId: string,
  ) {
    const projectMember =
      await this.prisma.projectMember.findFirst({
        where: {
          id: assigneeProjectMemberId,
          projectId,
          membership: {
            status: 'ACTIVE',
          },
        },
      });

    if (!projectMember) {
      throw new BadRequestException(
        'The selected assignee is not an active member of this project.',
      );
    }

    return projectMember;
  }

  private async ensureTask(
    projectId: string,
    taskId: string,
  ) {
    const task = await this.prisma.task.findFirst({
      where: {
        id: taskId,
        projectId,
      },
    });

    if (!task) {
      throw new NotFoundException(
        'Task not found in this project.',
      );
    }

    return task;
  }

  private validateTaskDates(
    startDate?: Date | null,
    dueDate?: Date | null,
  ) {
    if (
      startDate &&
      dueDate &&
      dueDate.getTime() < startDate.getTime()
    ) {
      throw new BadRequestException(
        'The due date cannot be earlier than the start date.',
      );
    }
  }

  async createTask(
    companyId: string,
    projectId: string,
    userId: string,
    dto: CreateTaskDto,
  ) {
    await this.ensureActiveMember(companyId, userId);
    await this.ensureProject(companyId, projectId);

    if (dto.assigneeProjectMemberId) {
      await this.ensureProjectAssignee(
        projectId,
        dto.assigneeProjectMemberId,
      );
    }

    const startDate = dto.startDate
      ? new Date(dto.startDate)
      : null;

    const dueDate = dto.dueDate
      ? new Date(dto.dueDate)
      : null;

    this.validateTaskDates(startDate, dueDate);

    const isCompleted = dto.status === 'COMPLETED';

    return this.prisma.task.create({
      data: {
        projectId,
        createdById: userId,
        assigneeProjectMemberId:
          dto.assigneeProjectMemberId ?? null,
        title: dto.title,
        description: dto.description,
        priority: (dto.priority ?? 'MEDIUM') as
          | 'LOW'
          | 'MEDIUM'
          | 'HIGH'
          | 'URGENT',
        status: (dto.status ?? 'TODO') as
          | 'TODO'
          | 'IN_PROGRESS'
          | 'IN_REVIEW'
          | 'COMPLETED'
          | 'CANCELLED',
        progress: isCompleted ? 100 : (dto.progress ?? 0),
        startDate,
        dueDate,
        completedAt: isCompleted ? new Date() : null,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            email: true,
          },
        },
        assignee: {
          include: {
            membership: {
              include: {
                user: {
                  select: {
                    id: true,
                    email: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  }

  async getProjectTasks(
    companyId: string,
    projectId: string,
    userId: string,
  ) {
    await this.ensureActiveMember(companyId, userId);
    await this.ensureProject(companyId, projectId);

    return this.prisma.task.findMany({
      where: {
        projectId,
      },
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        createdBy: {
          select: {
            id: true,
            email: true,
          },
        },
        assignee: {
          include: {
            membership: {
              include: {
                user: {
                  select: {
                    id: true,
                    email: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  }

  async getTask(
    companyId: string,
    projectId: string,
    taskId: string,
    userId: string,
  ) {
    await this.ensureActiveMember(companyId, userId);
    await this.ensureProject(companyId, projectId);
    await this.ensureTask(projectId, taskId);

    return this.prisma.task.findFirst({
      where: {
        id: taskId,
        projectId,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            email: true,
          },
        },
        assignee: {
          include: {
            membership: {
              include: {
                user: {
                  select: {
                    id: true,
                    email: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  }

  async updateTask(
    companyId: string,
    projectId: string,
    taskId: string,
    userId: string,
    dto: UpdateTaskDto,
  ) {
    await this.ensureActiveMember(companyId, userId);
    await this.ensureProject(companyId, projectId);

    const existingTask = await this.ensureTask(
      projectId,
      taskId,
    );

    if (dto.assigneeProjectMemberId) {
      await this.ensureProjectAssignee(
        projectId,
        dto.assigneeProjectMemberId,
      );
    }

    const startDate =
      dto.startDate !== undefined
        ? new Date(dto.startDate)
        : existingTask.startDate;

    const dueDate =
      dto.dueDate !== undefined
        ? new Date(dto.dueDate)
        : existingTask.dueDate;

    this.validateTaskDates(startDate, dueDate);

    const nextStatus = dto.status ?? existingTask.status;

    let completedAt = existingTask.completedAt;
    let progress = dto.progress ?? existingTask.progress;

    if (nextStatus === 'COMPLETED') {
      progress = 100;

      if (existingTask.status !== 'COMPLETED') {
        completedAt = new Date();
      }
    } else if (
      dto.status !== undefined &&
      nextStatus !== 'COMPLETED'
    ) {
      completedAt = null;
    }

    return this.prisma.task.update({
      where: {
        id: taskId,
      },
      data: {
        title: dto.title,
        description: dto.description,
        priority: dto.priority as
          | 'LOW'
          | 'MEDIUM'
          | 'HIGH'
          | 'URGENT'
          | undefined,
        status: dto.status as
          | 'TODO'
          | 'IN_PROGRESS'
          | 'IN_REVIEW'
          | 'COMPLETED'
          | 'CANCELLED'
          | undefined,
        progress,
        startDate,
        dueDate,
        completedAt,
        ...(dto.assigneeProjectMemberId !== undefined && {
          assigneeProjectMemberId:
            dto.assigneeProjectMemberId,
        }),
      },
      include: {
        createdBy: {
          select: {
            id: true,
            email: true,
          },
        },
        assignee: {
          include: {
            membership: {
              include: {
                user: {
                  select: {
                    id: true,
                    email: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  }

  async deleteTask(
    companyId: string,
    projectId: string,
    taskId: string,
    userId: string,
  ) {
    await this.ensureActiveMember(companyId, userId);
    await this.ensureProject(companyId, projectId);
    await this.ensureTask(projectId, taskId);

    return this.prisma.task.delete({
      where: {
        id: taskId,
      },
    });
  }
}
