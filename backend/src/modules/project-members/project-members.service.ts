
import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../database/prisma.service';
import { AddProjectMemberDto } from './dto/add-project-member.dto';

@Injectable()
export class ProjectMembersService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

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

  async addProjectMember(
    companyId: string,
    projectId: string,
    userId: string,
    dto: AddProjectMemberDto,
  ) {
    await this.ensureActiveMember(companyId, userId);

    const project = await this.prisma.project.findFirst({
      where: {
        id: projectId,
        companyId,
      },
    });

    if (!project) {
      throw new NotFoundException('Project not found.');
    }

    const targetMembership =
      await this.prisma.membership.findFirst({
        where: {
          id: dto.membershipId,
          companyId,
          status: 'ACTIVE',
        },
      });

    if (!targetMembership) {
      throw new NotFoundException(
        'Active company membership not found.',
      );
    }

    const existingAssignment =
      await this.prisma.projectMember.findUnique({
        where: {
          projectId_membershipId: {
            projectId,
            membershipId: dto.membershipId,
          },
        },
      });

    if (existingAssignment) {
      throw new ConflictException(
        'This member is already assigned to the project.',
      );
    }

    return this.prisma.projectMember.create({
      data: {
        projectId,
        membershipId: dto.membershipId,
      },
      include: {
        membership: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });
  }

  async getProjectMembers(
    companyId: string,
    projectId: string,
    userId: string,
  ) {
    await this.ensureActiveMember(companyId, userId);

    const project = await this.prisma.project.findFirst({
      where: {
        id: projectId,
        companyId,
      },
    });

    if (!project) {
      throw new NotFoundException('Project not found.');
    }

    return this.prisma.projectMember.findMany({
      where: {
        projectId,
        membership: {
          companyId,
        },
      },
      include: {
        membership: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  async removeProjectMember(
    companyId: string,
    projectId: string,
    membershipId: string,
    userId: string,
  ) {
    await this.ensureActiveMember(companyId, userId);

    const project = await this.prisma.project.findFirst({
      where: {
        id: projectId,
        companyId,
      },
    });

    if (!project) {
      throw new NotFoundException('Project not found.');
    }

    const assignment =
      await this.prisma.projectMember.findUnique({
        where: {
          projectId_membershipId: {
            projectId,
            membershipId,
          },
        },
      });

    if (!assignment) {
      throw new NotFoundException(
        'Project member assignment not found.',
      );
    }

    return this.prisma.projectMember.delete({
      where: {
        id: assignment.id,
      },
    });
  }
}
