
import { Module } from '@nestjs/common';

import { PrismaModule } from '../../database/prisma.module';
import { RolesPermissionsModule } from '../roles-permissions/roles-permissions.module';

import { MembershipsController } from './memberships.controller';
import { CompanyMembershipsController } from './company-memberships.controller';
import { MembershipsService } from './memberships.service';

@Module({
  imports: [
    PrismaModule,
    RolesPermissionsModule,
  ],
  controllers: [
    MembershipsController,
    CompanyMembershipsController,
  ],
  providers: [MembershipsService],
  exports: [MembershipsService],
})
export class MembershipsModule {}
