import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../database/prisma.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';

@Injectable()
export class CompaniesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateCompanyDto) {
    const name = dto.name.trim();

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const existingCompany = await this.prisma.company.findUnique({
      where: { slug },
    });

    if (existingCompany) {
      throw new ConflictException(
        'A company with this name already exists. Please choose another name.',
      );
    }

    return this.prisma.$transaction(async (tx) => {
      const company = await tx.company.create({
        data: {
          name,
          slug,
          description: dto.description,
        },
      });

      const membership = await tx.membership.create({
        data: {
          userId,
          companyId: company.id,
          status: 'ACTIVE',
          joinedAt: new Date(),
        },
      });

      const ownerRole = await tx.role.create({
        data: {
          companyId: company.id,
          name: 'Owner',
          description: 'Full ownership of the company.',
          isSystem: true,
        },
      });

      
      const ownerPermissions = await tx.permission.findMany({
        where: {
          key: {
            in: [
              'project.create',
              'project.read',
              'project.update',
              'project.delete',
              'project.member.add',
              'project.member.read',
              'project.member.remove',
              'task.create',
              'task.read',
              'task.update',
              'task.delete',
            ],
          },
        },
        select: {
          id: true,
        },
      });

      if (ownerPermissions.length !== 11) {
        throw new Error(
          'Project or task permissions are missing. Please run the permission seed script.',
        );
      }

      await tx.rolePermission.createMany({
        data: ownerPermissions.map((permission) => ({
          roleId: ownerRole.id,
          permissionId: permission.id,
        })),
        skipDuplicates: true,
      });

      await tx.membershipRole.create({
        data: {
          membershipId: membership.id,
          roleId: ownerRole.id,
        },
      });

      return company;
    });
  }

  async getCompany(userId: string, companyId: string) {
    const membership = await this.prisma.membership.findFirst({
      where: {
        userId,
        companyId,
        status: 'ACTIVE',
      },
      include: {
        company: true,
      },
    });

    if (!membership) {
      throw new NotFoundException(
        'Company not found or you do not have access to it.',
      );
    }

    return membership.company;
  }

  async getMyCompanies(userId: string) {
    const memberships = await this.prisma.membership.findMany({
      where: {
        userId,
        status: 'ACTIVE',
      },
      include: {
        company: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return memberships.map((membership) => membership.company);
  }

  async updateCompany(
    userId: string,
    companyId: string,
    dto: UpdateCompanyDto,
  ) {
    const membership = await this.prisma.membership.findFirst({
      where: {
        userId,
        companyId,
        status: 'ACTIVE',
        membershipRoles: {
          some: {
            role: {
              name: 'Owner',
              isSystem: true,
            },
          },
        },
      },
    });

    if (!membership) {
      throw new ForbiddenException(
        'Only the company Owner can update company details.',
      );
    }

    const data: {
      name?: string;
      slug?: string;
      description?: string | null;
    } = {};

    if (dto.name !== undefined) {
      const name = dto.name.trim();

      const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

      const existingCompany = await this.prisma.company.findFirst({
        where: {
          slug,
          NOT: {
            id: companyId,
          },
        },
      });

      if (existingCompany) {
        throw new ConflictException(
          'A company with this name already exists.',
        );
      }

      data.name = name;
      data.slug = slug;
    }

    if (dto.description !== undefined) {
      data.description = dto.description?.trim() || null;
    }

    return this.prisma.company.update({
      where: { id: companyId },
      data,
    });
  }

  async suspendCompany(userId: string, companyId: string) {
    const membership = await this.prisma.membership.findFirst({
      where: {
        userId,
        companyId,
        status: 'ACTIVE',
        membershipRoles: {
          some: {
            role: {
              name: 'Owner',
              isSystem: true,
            },
          },
        },
      },
    });

    if (!membership) {
      throw new ForbiddenException(
        'Only the company Owner can suspend this company.',
      );
    }

    const company = await this.prisma.company.findUnique({
      where: { id: companyId },
    });

    if (!company) {
      throw new NotFoundException('Company not found.');
    }

    if (company.status === 'SUSPENDED') {
      throw new ConflictException('Company is already suspended.');
    }

    return this.prisma.company.update({
      where: { id: companyId },
      data: {
        status: 'SUSPENDED',
      },
    });
  }

  async activateCompany(userId: string, companyId: string) {
    const membership = await this.prisma.membership.findFirst({
      where: {
        userId,
        companyId,
        status: 'ACTIVE',
        membershipRoles: {
          some: {
            role: {
              name: 'Owner',
              isSystem: true,
            },
          },
        },
      },
    });

    if (!membership) {
      throw new ForbiddenException(
        'Only the company Owner can activate this company.',
      );
    }

    const company = await this.prisma.company.findUnique({
      where: { id: companyId },
    });

    if (!company) {
      throw new NotFoundException('Company not found.');
    }

    if (company.status === 'ACTIVE') {
      throw new ConflictException('Company is already active.');
    }

    return this.prisma.company.update({
      where: { id: companyId },
      data: {
        status: 'ACTIVE',
      },
    });
  }
}
