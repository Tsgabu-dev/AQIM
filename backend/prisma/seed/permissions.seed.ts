
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../src/generated/prisma/client';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

const permissions = [
  // PROJECT PERMISSIONS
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

  // TASK PERMISSIONS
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

  // MEMBER PERMISSIONS
  {
    key: 'member.read',
    name: 'View Company Members',
    description: 'View members belonging to a company.',
  },
  {
    key: 'member.remove',
    name: 'Remove Company Members',
    description: 'Remove members from a company.',
  },

  // INVITATION PERMISSIONS
  {
    key: 'invitation.read',
    name: 'View Invitations',
    description: 'View company invitations.',
  },
  {
    key: 'invitation.create',
    name: 'Create Invitations',
    description: 'Invite users to join a company.',
  },
  {
    key: 'invitation.resend',
    name: 'Resend Invitations',
    description: 'Resend pending company invitations.',
  },
  {
    key: 'invitation.revoke',
    name: 'Revoke Invitations',
    description: 'Revoke company invitations.',
  },

  // ROLE PERMISSIONS
  {
    key: 'role.read',
    name: 'View Roles',
    description: 'View company roles and their permissions.',
  },
  {
    key: 'role.create',
    name: 'Create Roles',
    description: 'Create custom company roles.',
  },
  {
    key: 'role.update',
    name: 'Update Roles',
    description: 'Update custom company roles.',
  },
  {
    key: 'role.delete',
    name: 'Delete Roles',
    description: 'Delete custom company roles.',
  },
  {
    key: 'role.assign',
    name: 'Assign Roles',
    description: 'Assign roles to company members.',
  },
  {
    key: 'role.permission.manage',
    name: 'Manage Role Permissions',
    description: 'Assign or remove permissions from company roles.',
  },
];

async function main() {
  // Create or update all permissions.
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

  // Retrieve all permission records.
  const allPermissions = await prisma.permission.findMany({
    where: {
      key: {
        in: permissions.map((permission) => permission.key),
      },
    },
    select: {
      id: true,
    },
  });

  // Assign every permission to existing Owner roles.
  await prisma.rolePermission.createMany({
    data: ownerRoles.flatMap((role) =>
      allPermissions.map((permission) => ({
        roleId: role.id,
        permissionId: permission.id,
      })),
    ),
    skipDuplicates: true,
  });

  console.log('Permissions seeded successfully.');
  console.log(`Total permissions: ${allPermissions.length}`);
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
