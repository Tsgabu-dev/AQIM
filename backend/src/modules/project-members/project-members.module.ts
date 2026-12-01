
import { Module } from '@nestjs/common';

import { PrismaModule } from '../../database/prisma.module';
import { RolesPermissionsModule } from '../roles-permissions/roles-permissions.module';

import { ProjectMembersController } from './project-members.controller';
import { ProjectMembersService } from './project-members.service';

@Module({
  imports: [
    PrismaModule,
    RolesPermissionsModule,
  ],
  controllers: [
    ProjectMembersController,
  ],
  providers: [
    ProjectMembersService,
  ],
  exports: [
    ProjectMembersService,
  ],
})
export class ProjectMembersModule {}
