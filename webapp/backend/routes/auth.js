import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

async function authRoutes(fastify, options) {
  // DOM Registration
  fastify.post('/register', async (request, reply) => {
    const { email, password } = request.body;

    if (!email || !password) {
      return reply.code(400).send({ message: 'Email and password are required' });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return reply.code(409).send({ message: 'User with this email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10); // 10 is the salt rounds

    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role: 'DOM', // Default role for registration
      },
    });

    // Optionally generate a token upon registration for immediate login
    const token = fastify.jwt.sign({ id: newUser.id, role: newUser.role });

    return reply.code(201).send({ message: 'Registration successful', token });
  });

  fastify.post('/login', async (request, reply) => {
    const { email, password } = request.body;

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return reply.code(401).send({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return reply.code(401).send({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = fastify.jwt.sign({ id: user.id, role: user.role });

    return { token };
  });
}

export default authRoutes;
