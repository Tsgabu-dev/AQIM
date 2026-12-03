
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../src/generated/prisma/client';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

const permissions = [
  {
    key: 'project.create',
    name: 'Create Projects',
    description: 'Create new projects within a company.',
  },
  {
    key: 'project.read',
    name: 'View Projects',
    description: 'View projects within a company.',
  },
  {
    key: 'project.update',
    name: 'Update Projects',
    description: 'Update existing projects within a company.',
  },
  {
    key: 'project.delete',
    name: 'Delete Projects',
    description: 'Delete projects within a company.',
  },
  {
    key: 'project.member.add',
    name: 'Add Project Members',
    description: 'Assign company members to projects.',
  },
  {
    key: 'project.member.read',
    name: 'View Project Members',
    description: 'View members assigned to a project.',
  },
  {
    key: 'project.member.remove',
    name: 'Remove Project Members',
    description: 'Remove members from a project.',
  },

    {
    key: 'task.create',
    name: 'Create Tasks',
    description: 'Create tasks within a project.',
  },
  {
    key: 'task.read',
    name: 'View Tasks',
    description: 'View tasks within a project.',
  },
  {
    key: 'task.update',
    name: 'Update Tasks',
    description: 'Update existing project tasks.',
  },
  {
    key: 'task.delete',
    name: 'Delete Tasks',
    description: 'Delete tasks within a project.',
  },
];

async function main() {
  // Create or update project and task permissions.
  for (const permission of permissions) {
    await prisma.permission.upsert({
      where: { key: permission.key },
      update: {
        name: permission.name,
        description: permission.description,
      },
      create: permission,
    });
  }

  // Find all existing system Owner roles.
  const ownerRoles = await prisma.role.findMany({
    where: {
      name: 'Owner',
      isSystem: true,
    },
    select: {
      id: true,
    },
  });

  // Retrieve all project and task permission records.
  const projectPermissions = await prisma.permission.findMany({
    where: {
      key: {
        in: permissions.map((permission) => permission.key),
      },
    },
    select: {
      id: true,
    },
  });

  // Assign permissions without creating duplicates.
  await prisma.rolePermission.createMany({
    data: ownerRoles.flatMap((role) =>
      projectPermissions.map((permission) => ({
        roleId: role.id,
        permissionId: permission.id,
      })),
    ),
    skipDuplicates: true,
  });

  console.log('Project and task permissions seeded successfully.');
  console.log(`Updated ${ownerRoles.length} existing Owner roles.`);
}

main()
  .catch((error) => {
    console.error('Permission seeding failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
