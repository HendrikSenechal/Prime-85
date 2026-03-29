import type { Client, ClientCreateInput, ClientUpdateInput, ClientById } from '../types/client';
import { prisma } from '../data';
import handleDBError from './_handleDBError';

export const getAll = async (): Promise<Client[]> => {
  return prisma.client.findMany();
};

export const getById = async (id: number): Promise<ClientById> => {
  const client = await prisma.client.findUnique({
    where: { id },
    include: {
      commissions: {
        select: {
          id: true,
          name: true,
          type: true,
          location: true,
          description: true,
        },
      },
    },
  });

  if (!client) {
    throw new Error('there is no client with this id');
  }

  return client;
};

export const create = async ({ name, email, phone_number, address, vat_number }: ClientCreateInput):
Promise<Client> => {
  try {
    return await prisma.client.create({
      data: {
        name,
        email,
        phone_number,
        address,
        vat_number,
      },
    });
  } catch (error: any) {
    throw handleDBError(error);
  }
};

export const updateById = async(
  id: number,
  { name, email, phone_number, address, vat_number }: ClientUpdateInput,
): Promise<Client> => {
  try {
    return await prisma.client.update({
      where: { id },
      data: {
        name,
        email,
        phone_number,
        address,
        vat_number,
      },
    });
  } catch (error: any) {
    throw handleDBError(error);
  }
};

export const deleteById = async (id: number): Promise<void> => {
  try {
    await prisma.client.delete({
      where: { id },
    });
  } catch (error: any) {
    throw handleDBError(error);
  }
};
