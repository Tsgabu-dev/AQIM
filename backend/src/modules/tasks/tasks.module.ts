import { Module } from '@nestjs/common';

import { PrismaModule } from '../../database/prisma.module';
import { RolesPermissionsModule } from '../roles-permissions/roles-permissions.module';

import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';

@Module({
  imports: [
    PrismaModule,
    RolesPermissionsModule,
  ],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}