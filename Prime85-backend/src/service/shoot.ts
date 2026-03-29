// src/service/transaction.ts
import type { Shoot, ShootCreateInput, ShootUpdateInput } from '../types/shoot';
import { prisma } from '../data';
import handleDBError from './_handleDBError';
import { hoursWorkedShoot, calculateEarningShoot } from '../core/calculateEarnings';

export const getAll = async (): Promise<Shoot[]> => {
  const shoots = await prisma.shoot.findMany({
    include: {
      commission: { include: { client: true } },
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          phone_number: true,
          roles: true,
          rate: true,
        },
      },
    },
  });

  return shoots.map((shoot) => {
    const start = shoot.start instanceof Date ? shoot.start : new Date(shoot.start);
    const end = shoot.end instanceof Date ? shoot.end : new Date(shoot.end);
    const rate = Number(shoot.user?.rate ?? 0);

    const hrs = hoursWorkedShoot(start, end);
    const earn = calculateEarningShoot(start, end, rate);

    return {
      ...shoot,
      calc: {
        hoursWorked: hrs,
        earnings: earn,
      },
    } as Shoot;
  });
};

export const getById = async (id: number): Promise<Shoot> => {
  const shoot = await prisma.shoot.findUnique({
    where: { id },
    include: {
      commission: { include: { client: true } },
      user: {
        // don't leak password_hash
        select: {
          id: true,
          name: true,
          email: true,
          phone_number: true,
          roles: true,
          rate: true,
        },
      },
    },
  });

  if (!shoot) {
    throw new Error('there is no shoot with this id');
  }

  // Prisma DateTime maps to JS Date; wrap in Date(...) if your client returns strings.
  const start = shoot.start instanceof Date ? shoot.start : new Date(shoot.start);
  const end = shoot.end instanceof Date ? shoot.end : new Date(shoot.end);
  const rate = Number(shoot.user?.rate ?? 0);

  const hrs = hoursWorkedShoot(start, end);
  const earn = calculateEarningShoot(start, end, rate);

  // Return shape matching your Shoot interface (with calc)
  return {
    ...shoot,
    calc: {
      hoursWorked: hrs,
      earnings: earn,
    },
  } as Shoot;
};

export const create = async ({ start, end, details, status, commissionId, userId }: ShootCreateInput):
Promise<Shoot> => {
  try {
    return await prisma.shoot.create({
      data: {
        start,
        end,
        details,
        status,
        commission: { connect: { id: commissionId } },
        user: { connect: { id: userId } },
      },
      include: { commission: true, user: true },
    });
  } catch (error: any) {
    throw handleDBError(error);
  }
};

export const updateById = async(
  id: number,
  { start, end, details, status, commissionId, userId }: ShootUpdateInput,
): Promise<Shoot> => {
  try {
    return await prisma.shoot.update({
      where: { id },
      data: {
        start,
        end,
        details,
        status,
        commission: { connect: { id: commissionId } },
        user: { connect: { id: userId } },
      },
      include: { commission: {
        include: {
          client: true,
        }}, user: true },
    });
  } catch (error: any) {
    throw handleDBError(error);
  }
};

export const deleteById = async (id: number): Promise<void> => {
  try {
    await prisma.shoot.delete({
      where: { id },
    });
  } catch (error: any) {
    throw handleDBError(error);
  }
};
