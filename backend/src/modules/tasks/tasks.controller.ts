
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../roles-permissions/guards/permissions.guard';
import { RequirePermissions } from '../roles-permissions/decorators/permissions.decorator';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

interface AuthenticatedRequest {
  user: {
    userId: string;
    email: string;
  };
}

@ApiTags('Project Tasks')
@Controller({
  path: 'companies/:companyId/projects/:projectId/tasks',
  version: '1',
})
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @RequirePermissions('task.create')
  @ApiOperation({ summary: 'Create a task in a project' })
  createTask(
    @Param('companyId') companyId: string,
    @Param('projectId') projectId: string,
    @Req() req: AuthenticatedRequest,
    @Body() dto: CreateTaskDto,
  ) {
    return this.tasksService.createTask(
      companyId,
      projectId,
      req.user.userId,
      dto,
    );
  }

  @Get()
  @RequirePermissions('task.read')
  @ApiOperation({ summary: 'Get all tasks in a project' })
  getProjectTasks(
    @Param('companyId') companyId: string,
    @Param('projectId') projectId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.tasksService.getProjectTasks(
      companyId,
      projectId,
      req.user.userId,
    );
  }

  @Get(':taskId')
  @RequirePermissions('task.read')
  @ApiOperation({ summary: 'Get a task by ID' })
  getTask(
    @Param('companyId') companyId: string,
    @Param('projectId') projectId: string,
    @Param('taskId') taskId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.tasksService.getTask(
      companyId,
      projectId,
      taskId,
      req.user.userId,
    );
  }

  @Patch(':taskId')
  @RequirePermissions('task.update')
  @ApiOperation({ summary: 'Update a project task' })
  updateTask(
    @Param('companyId') companyId: string,
    @Param('projectId') projectId: string,
    @Param('taskId') taskId: string,
    @Req() req: AuthenticatedRequest,
    @Body() dto: UpdateTaskDto,
  ) {
    return this.tasksService.updateTask(
      companyId,
      projectId,
      taskId,
      req.user.userId,
      dto,
    );
  }

  @Delete(':taskId')
  @RequirePermissions('task.delete')
  @ApiOperation({ summary: 'Delete a project task' })
  deleteTask(
    @Param('companyId') companyId: string,
    @Param('projectId') projectId: string,
    @Param('taskId') taskId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.tasksService.deleteTask(
      companyId,
      projectId,
      taskId,
      req.user.userId,
    );
  }
}
