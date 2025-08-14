import fp from 'fastify-plugin';
import { PrismaClient } from '../generated/prisma';

async function prismaPlugin(fastify, options) {
  const prisma = new PrismaClient();

  await prisma.$connect();

  fastify.decorate('prisma', prisma);

  fastify.addHook('onClose', async (instance) => {
    await instance.prisma.$disconnect();
  });
}

export default fp(prismaPlugin);
