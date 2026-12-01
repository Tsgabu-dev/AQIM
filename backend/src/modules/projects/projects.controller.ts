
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
import { Request } from 'express';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../roles-permissions/guards/permissions.guard';
import { RequirePermissions } from '../roles-permissions/decorators/permissions.decorator';

import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectsService } from './projects.service';
import { ApiBearerAuth } from '@nestjs/swagger';
interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
    email: string;
  };
}

@Controller({
  path: 'companies/:companyId/projects',
  version: '1',
})
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class ProjectsController {
  constructor(
    private readonly projectsService: ProjectsService,
  ) {}

  @Post()
  @RequirePermissions('project.create')
  createProject(
    @Param('companyId') companyId: string,
    @Body() dto: CreateProjectDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.projectsService.createProject(
      companyId,
      req.user.userId,
      dto,
    );
  }

  @Get()
  @RequirePermissions('project.read')
  getCompanyProjects(
    @Param('companyId') companyId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.projectsService.getCompanyProjects(
      companyId,
      req.user.userId,
    );
  }

  @Get(':projectId')
  @RequirePermissions('project.read')
  getProject(
    @Param('companyId') companyId: string,
    @Param('projectId') projectId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.projectsService.getProject(
      companyId,
      projectId,
      req.user.userId,
    );
  }

  @Patch(':projectId')
  @RequirePermissions('project.update')
  updateProject(
    @Param('companyId') companyId: string,
    @Param('projectId') projectId: string,
    @Body() dto: UpdateProjectDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.projectsService.updateProject(
      companyId,
      projectId,
      req.user.userId,
      dto,
    );
  }

  @Delete(':projectId')
  @RequirePermissions('project.delete')
  deleteProject(
    @Param('companyId') companyId: string,
    @Param('projectId') projectId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.projectsService.deleteProject(
      companyId,
      projectId,
      req.user.userId,
    );
  }
}
