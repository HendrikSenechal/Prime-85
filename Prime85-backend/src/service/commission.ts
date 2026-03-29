import type { Commission, CommissionCreateInput, CommissionUpdateInput, CommissionById } from '../types/commission';
import { hoursWorkedShoot, calculateEarningShoot } from '../core/calculateEarnings';
import { prisma } from '../data';
import ServiceError from '../core/serviceError';
import handleDBError from './_handleDBError';

export const getAll = async (): Promise<Commission[]> => {
  return prisma.commission.findMany({
    select: {
      id: true,
      name: true,
      type: true,
      location: true,
      description: true,
      client: true, // selects the whole client relation
      _count: {
        select: { shoots: true }, // counts the number of shoots
      },
    },
  });
};

export const getById = async (id: number): Promise<CommissionById> => {
  const commission = await prisma.commission.findUnique({
    where: { id },
    include: {
      client: true,
      shoots: {
        select: {
          id: true,
          start: true,
          end: true,
          details: true,
          status: true,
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
      },
    },
  });

  if (!commission) {
    throw ServiceError.notFound('No commission exists with this id');
  }

  const shootsWithCalc = commission.shoots.map((s) => {
    const start = s.start instanceof Date ? s.start : new Date(s.start);
    const end = s.end instanceof Date ? s.end : new Date(s.end);
    const rate = Number(s.user?.rate ?? 0);

    return {
      ...s,
      calc: {
        hoursWorked: hoursWorkedShoot(start, end),
        earnings: calculateEarningShoot(start, end, rate),
      },
    };
  });

  return {
    ...commission,
    shoots: shootsWithCalc,
  };
};

export const create = async ({ name, description, type, location, clientId }: CommissionCreateInput):
Promise<Commission> => {
  try {
    const commission = await prisma.commission.create({
      data: {
        name,
        description,
        type,
        location,
        client: { connect: { id: clientId } },
      },
      include: { client: true },
    });
    return commission;
  } catch (error: any) {
    throw handleDBError(error);
  }
};

export const updateById = async(
  id: number,
  { name, description, type, location, clientId }: CommissionUpdateInput,
): Promise<Commission> => {
  try {
    return await prisma.commission.update({
      where: { id },
      data: {
        name,
        description,
        type,
        location,
        client: { connect: { id: clientId } },
      },
      include: { client: true },
    });
  } catch (error: any) {
    throw handleDBError(error);
  }
};

export const deleteById = async (id: number): Promise<void> => {
  try {
    await prisma.commission.delete({
      where: { id },
    });
  } catch (error: any) {
    throw handleDBError(error);
  }
};

export const getCommissionsByClientId = async (client_id: number) => {
  const commissions = await prisma.commission.findMany({
    where: { client_id },
    include: {
      client: true,
      shoots: {
        select: {
          id: true,
          start: true,
          end: true,
          details: true,
          status: true,
        },
      },
    },
  });
  return commissions;
};
