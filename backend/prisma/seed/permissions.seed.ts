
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
];

async function main() {
  for (const permission of permissions) {
    await prisma.permission.upsert({
      where: {
        key: permission.key,
      },
      update: {
        name: permission.name,
        description: permission.description,
      },
      create: permission,
    });
  }

  console.log('Project permissions seeded successfully.');
}

main()
  .catch((error) => {
    console.error('Permission seeding failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
