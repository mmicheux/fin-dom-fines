import Fastify from 'fastify';
import prismaPlugin from './plugins/prisma.js';
import authRoutes from './routes/auth.js';
import sessionRoutes from './routes/sessions.js';

const fastify = Fastify({
  logger: true
});

fastify.register(prismaPlugin);
fastify.register(authRoutes, { prefix: '/api/auth' });
fastify.register(sessionRoutes, { prefix: '/api' });

// Declare a route
fastify.get('/', async (request, reply) => {
  return { hello: 'world' };
});

// Run the server!
const start = async () => {
  try {
    await fastify.listen({ port: 3000 });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();

