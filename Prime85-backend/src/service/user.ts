// src/service/transaction.ts
import type { PublicUser, User, UserCreateInput, UserUpdateInput, UserEarnings } from '../types/user';
import { prisma } from '../data';
import { hashPassword/*, verifyPassword*/ } from '../core/password';
import { generateJWT, verifyJWT } from '../core/jwt';
import type { SessionInfo } from '../types/auth';
import { getLogger } from '../core/logging';
import { calculateEarningShoot } from '../core/calculateEarnings';
import jwt from 'jsonwebtoken';
import ServiceError from '../core/serviceError';
import Roles from '../core/roles';
import handleDBError from './_handleDBError';

const makeExposedUser = ({ id, name, email, phone_number, rate}: User): PublicUser => {
  return {
    id,
    name,
    email,
    phone_number,
    rate,
  };
};

export const checkAndParseSession = async (authHeader?: string): Promise<SessionInfo> => {
  if (!authHeader) {
    throw ServiceError.unauthorized('You need to be signed in');
  }

  if (!authHeader.startsWith('Bearer ')) {
    throw ServiceError.unauthorized('Invalid authentication token');
  }

  const authToken = authHeader.substring(7);

  try {
    const { roles, sub } = await verifyJWT(authToken);

    return {
      userId: Number(sub),
      roles,
    };
  } catch (error: any) {
    getLogger().error(error.message, { error });

    if (error instanceof jwt.TokenExpiredError) {
      throw ServiceError.unauthorized('The token has expired');
    } else if (error instanceof jwt.JsonWebTokenError) {
      throw ServiceError.unauthorized(
        `Invalid authentication token: ${error.message}`,
      );
    } else {
      throw ServiceError.unauthorized(error.message);
    }
  }
};

export const checkRole = (role: string, roles: string[]): void => {
  const hasPermission = roles.includes(role);

  if (!hasPermission){
    throw ServiceError.forbidden('You are not allowed to view this part of the application');
  }
};

/*export const login = async (email: string, password: string): Promise<string> => {
  const user = await prisma.user.findUnique({
    where: { email },
  });
  
  if (!user) {
    throw ServiceError.unauthorized('The given email and password do not match');
  }

  const passwordValid = await verifyPassword(password, user.password_hash);

  if (!passwordValid) {
    throw ServiceError.unauthorized('The given email and password do not match');
  }

  return await generateJWT(user);
};*/

export const getAll = async (): Promise<PublicUser[]> => {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      phone_number: true,
      rate: true,
    }},
  );
};

export const getById = async (id: number): Promise<User> => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      phone_number: true,
      rate: true,
      roles: true,
      shoots: {

        select: {
          id: true,
          start: true,
          end: true,
          details: true,
          status: true,
          commission: {
            select: {
              id: true,
              name: true,
              client: {
                select: {
                  id: true,
                  name: true,
                },
              },
            },
          },
        },
      },
    },
  });

  if (!user) {
    throw new Error('there is no user with this id');
  }

  return user;
};

export const getEarnings = async (): Promise<UserEarnings[]> => {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const endOfYear = new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999);

  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      rate: true,
      shoots: {
        where: {
          start: { gte: startOfYear },
          end: { lte: endOfYear },
        },
        select: {
          start: true,
          end: true,
          status: true,
        },
      },
    },
  });

  const isPaid = (s: any) => {
    const status = String(s?.status ?? '').trim().toLowerCase();
    return status === 'payed' || status === 'paid';
  };

  return users.map(({ id, name, rate, shoots }) => {
    const finished = shoots.filter((s) => s.end < now);
    const upcoming = shoots.filter((s) => s.end >= now);

    const pastEarnings = finished
      .reduce((sum, s) => sum + calculateEarningShoot(new Date(s.start), new Date(s.end), rate), 0);

    const futureEarnings = upcoming
      .reduce((sum, s) => sum + calculateEarningShoot(new Date(s.start), new Date(s.end), rate), 0);

    const paidIncome = finished
      .filter(isPaid)
      .reduce((sum, s) => sum + calculateEarningShoot(new Date(s.start), new Date(s.end), rate), 0);

    const unpaidIncome = finished
      .filter((s) => !isPaid(s))
      .reduce((sum, s) => sum + calculateEarningShoot(new Date(s.start), new Date(s.end), rate), 0);

    return { id, name, pastEarnings, futureEarnings, paidIncome, unpaidIncome };
  });
};

export const register = async ({ name, email, password, phone_number, rate }: UserCreateInput):
Promise<string> => {
  try {
    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password_hash: passwordHash,
        phone_number,
        roles: [Roles.USER],
        rate,
      },
    });
    return generateJWT(user);
  } catch (error: any) {
    throw handleDBError(error);
  }
};

export const updateById = async(
  id: number,
  { name, email, phone_number, rate }: UserUpdateInput,
): Promise<PublicUser> => {
  try {
    const user = await prisma.user.update({
      where: { id },
      data: {
        name,
        email,
        phone_number,
        rate,
      },
    });
    return makeExposedUser(user);
  } catch (error: any) {
    throw handleDBError(error);
  }
  
};

export const deleteById = async (id: number): Promise<void> => {
  try {
    await prisma.user.delete({
      where: { id },
    });
  } catch (error: any) {
    throw handleDBError(error);
  }
  
};
