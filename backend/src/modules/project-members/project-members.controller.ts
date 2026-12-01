
import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Request } from 'express';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../roles-permissions/guards/permissions.guard';
import { RequirePermissions } from '../roles-permissions/decorators/permissions.decorator';

import { AddProjectMemberDto } from './dto/add-project-member.dto';
import { ProjectMembersService } from './project-members.service';

interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
    email: string;
  };
}

@Controller({
  path: 'companies/:companyId/projects/:projectId/members',
  version: '1',
})
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class ProjectMembersController {
  constructor(
    private readonly projectMembersService: ProjectMembersService,
  ) {}

  @Post()
  @RequirePermissions('project.member.add')
  addProjectMember(
    @Param('companyId') companyId: string,
    @Param('projectId') projectId: string,
    @Body() dto: AddProjectMemberDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.projectMembersService.addProjectMember(
      companyId,
      projectId,
      req.user.userId,
      dto,
    );
  }

  @Get()
  @RequirePermissions('project.member.read')
  getProjectMembers(
    @Param('companyId') companyId: string,
    @Param('projectId') projectId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.projectMembersService.getProjectMembers(
      companyId,
      projectId,
      req.user.userId,
    );
  }

  @Delete(':membershipId')
  @RequirePermissions('project.member.remove')
  removeProjectMember(
    @Param('companyId') companyId: string,
    @Param('projectId') projectId: string,
    @Param('membershipId') membershipId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.projectMembersService.removeProjectMember(
      companyId,
      projectId,
      membershipId,
      req.user.userId,
    );
  }
}
