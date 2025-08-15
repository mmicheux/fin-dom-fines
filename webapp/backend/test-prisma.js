import { PrismaClient } from '@prisma/client';

console.log('Attempting to import PrismaClient...');

try {
  const prisma = new PrismaClient();
  console.log('PrismaClient imported and instantiated successfully!');
} catch (error) {
  console.error('Error instantiating PrismaClient:', error);
}


