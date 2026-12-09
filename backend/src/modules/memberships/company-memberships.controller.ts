import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../roles-permissions/guards/permissions.guard';
import { RequirePermissions } from '../roles-permissions/decorators/permissions.decorator';

import { InviteMemberDto } from './dto/invite-member.dto';
import { MembershipsService } from './memberships.service';

interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
    email: string;
  };
}

@ApiTags('Company Memberships')
@ApiBearerAuth()
@Controller({
  path: 'companies/:companyId/memberships',
  version: '1',
})
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class CompanyMembershipsController {
  constructor(
    private readonly membershipsService: MembershipsService,
  ) {}

  @Get()
  @RequirePermissions('member.read')
  getCompanyMembers(
    @Param('companyId', ParseUUIDPipe) companyId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.membershipsService.getCompanyMembers(
      companyId,
      req.user.userId,
    );
  }

  @Post()
  @RequirePermissions('invitation.create')
  inviteMember(
    @Param('companyId', ParseUUIDPipe) companyId: string,
    @Body() dto: InviteMemberDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.membershipsService.inviteMember(
      companyId,
      req.user.userId,
      dto,
    );
  }

  @Delete(':membershipId')
  @RequirePermissions('member.remove')
  removeMember(
    @Param('companyId', ParseUUIDPipe) companyId: string,
    @Param('membershipId', ParseUUIDPipe) membershipId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.membershipsService.removeMember(
      companyId,
      membershipId,
      req.user.userId,
    );
  }
}
