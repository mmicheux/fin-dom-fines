import { PrismaClient } from '../generated/prisma';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

async function authRoutes(fastify, options) {
  fastify.post('/login', async (request, reply) => {
    const { username, password } = request.body;

    // Placeholder for user verification (DOM only)
    const user = await prisma.user.findUnique({ where: { username } }); // Assuming username field in User model

    if (!user) {
      return reply.code(401).send({ message: 'Invalid credentials' });
    }

    // In a real app, hash and compare passwords securely
    // const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    const isPasswordValid = (password === 'dompassword'); // Placeholder

    if (!isPasswordValid) {
      return reply.code(401).send({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = fastify.jwt.sign({ id: user.id, role: user.role });

    return { token };
  });
}

export default authRoutes;
