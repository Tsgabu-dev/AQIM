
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

import { CreateInvitationDto } from './dto/create-invitation.dto';
import { InvitationsService } from './invitations.service';

interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
    email: string;
  };
}

@ApiTags('Company Invitations')
@ApiBearerAuth()
@Controller({
  path: 'companies/:companyId/invitations',
  version: '1',
})
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class CompanyInvitationsController {
  constructor(
    private readonly invitationsService: InvitationsService,
  ) {}

  @Post()
  @RequirePermissions('invitation.create')
  createInvitation(
    @Param('companyId', ParseUUIDPipe) companyId: string,
    @Body() dto: CreateInvitationDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.invitationsService.createInvitation(
      companyId,
      req.user.userId,
      dto,
    );
  }

  @Get()
  @RequirePermissions('invitation.read')
  getCompanyInvitations(
    @Param('companyId', ParseUUIDPipe) companyId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.invitationsService.getCompanyInvitations(
      companyId,
      req.user.userId,
    );
  }

  @Post(':invitationId/resend')
  @RequirePermissions('invitation.resend')
  resendInvitation(
    @Param('companyId', ParseUUIDPipe) companyId: string,
    @Param('invitationId', ParseUUIDPipe) invitationId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.invitationsService.resendInvitation(
      companyId,
      invitationId,
      req.user.userId,
    );
  }

  @Delete(':invitationId')
  @RequirePermissions('invitation.revoke')
  revokeInvitation(
    @Param('companyId', ParseUUIDPipe) companyId: string,
    @Param('invitationId', ParseUUIDPipe) invitationId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.invitationsService.revokeInvitation(
      companyId,
      invitationId,
      req.user.userId,
    );
  }
}
