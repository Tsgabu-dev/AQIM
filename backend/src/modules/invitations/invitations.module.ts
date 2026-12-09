
import { Module } from '@nestjs/common';

import { PrismaModule } from '../../database/prisma.module';
import { RolesPermissionsModule } from '../roles-permissions/roles-permissions.module';

import { CompanyInvitationsController } from './company-invitations.controller';
import { InvitationsController } from './invitations.controller';
import { InvitationsService } from './invitations.service';

@Module({
  imports: [
    PrismaModule,
    RolesPermissionsModule,
  ],
  controllers: [
    CompanyInvitationsController,
    InvitationsController,
  ],
  providers: [InvitationsService],
  exports: [InvitationsService],
})
export class InvitationsModule {}
